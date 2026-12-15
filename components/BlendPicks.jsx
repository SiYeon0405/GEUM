import { useEffect, useState, useRef } from 'react';
import { blendPicks, shortIngredient, recipe } from '../lib/blend';
import { plants } from '../lib/catalog';
import { requestTeaAI } from '../lib/tea-ai-client';
import { useShop } from './Shop';
import Icon from './Icon';

const defaults = { picks: blendPicks, message: '' };
export default function BlendPicks() {
  const { draft, setDraft } = useShop(),
    { ids, ratios } = draft;
  const [wish, edit] = useState(''),
    [busy, pending] = useState(false),
    [result, display] = useState(defaults);
  const [page, setPage] = useState(0),
    [last, remember] = useState(null);
  const inFlight = useRef(null);
  useEffect(() => () => inFlight.current?.abort(), []);
  const { picks, message } = result,
    personal = result !== defaults;
  function update(text) {
    edit(text);
    inFlight.current?.abort();
    pending(false);
    setPage(0);
    display(defaults);
  }
  function reset() {
    update('');
    document.getElementById('blend-wish').focus({ preventScroll: true });
  }
  async function request(text) {
    if (!text.trim()) return reset();
    inFlight.current?.abort();
    const request = new AbortController();
    inFlight.current = request;
    edit(text);
    pending(true);
    setPage(0);
    try {
      const response = await requestTeaAI({
        action: 'recommend',
        text: text.trim(),
        parts: ids.map((id) => [id, ratios[id]]),
      }, request.signal);
      if (request.signal.aborted) return;
      display(response);
      if (response.picks.length) {
        document.getElementById('blend-wish')?.blur();
        requestAnimationFrame(() => {
          if (document.getElementById('blend-list')?.getBoundingClientRect().bottom > innerHeight)
            document.getElementById('blend-request')?.scrollIntoView({ block: 'start' });
        });
      }
    } catch (error) {
      if (!request.signal.aborted)
        display({ picks: [], message: error.message || '추천을 불러오지 못했어요. 다시 시도해 주세요.' });
    } finally {
      if (inFlight.current === request && !request.signal.aborted) pending(false);
    }
  }
  const matched = (parts) => parts.length === ids.length && parts.every(([id, n]) => ratios[id] === n);
  function choose({ parts, name }) {
    if (matched(parts)) return;
    const next = recipe(
      parts.map(([i]) => i),
      Object.fromEntries(parts),
    );
    remember({ name, next, previous: ids.length ? draft : null });
    setDraft(next);
    requestAnimationFrame(() =>
      document
        .querySelector('.blend-work')
        ?.scrollIntoView({
          block: 'nearest',
          behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth',
        }),
    );
  }
  return (
    <section className="blend-picks" aria-labelledby="picks-title">
      <header className="picks-heading">
        <h2 id="picks-title">
          <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9.5 3C10.4 9 12 11 18 12c-6 1-7.6 3-8.5 9C8.5 15 7 13 1 12c6-1 7.5-3 8.5-9ZM19 1v7m-3.5-3.5h7" />
          </svg>
          AI 추천 블렌드
        </h2>
        {!personal && <small>기본 블렌드</small>}
        <button
          data-act="nextPicks"
          hidden={picks.length <= 3}
          onClick={() => setPage((page + 3) % picks.length)}
        >
          <svg viewBox="0 0 24 24" className="icon" aria-hidden="true">
            <path d="M4 9a8.5 8.5 0 0 1 15-3l1 2m0-5v5h-5m5 7a8.5 8.5 0 0 1-15 3l-1-2m0 5v-5h5" />
          </svg>
          다른 조합
        </button>
      </header>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          request(wish);
        }}
        aria-busy={busy}
        onReset={(e) => {
          e.preventDefault();
          reset();
        }}
        id="blend-request"
        aria-label="취향에 맞는 블렌드 추천"
      >
        <div className="request-line">
          <input
            id="blend-wish"
            type="text"
            value={wish}
            onChange={(e) => update(e.target.value)}
            autoComplete="off"
            maxLength="180"
            enterKeyHint="send"
            aria-label="원하는 맛과 향, 넣거나 뺄 재료"
            placeholder="예) 사과는 빼고 은은한 꽃향이 나는 차"
          />
          <button
            type="button"
            className="wish-clear"
            aria-label="요청 지우고 기본 추천 보기"
            hidden={!wish}
            onClick={reset}
          >
            <svg className="icon" aria-hidden="true">
              <use href="#x" />
            </svg>
          </button>
          <button type="submit" disabled={busy}>{busy ? '추천 중…' : '추천받기'}</button>
        </div>

        <div className="wish-examples" hidden={!!message && !!picks.length} aria-label="취향 예시">
          {['달지 않은 과일차', '구수하고 부드럽게', '배와 은은한 꽃향', '쑥 빼고 상큼하게'].map((text) => (
            <button key={text} type="button" disabled={busy} onClick={() => request(text)}>
              {text}
            </button>
          ))}
        </div>
        <div className="wish-reply" hidden={!message}>
          <p role="status" aria-atomic="true">
            {message}
          </p>
          <button type="reset">기본 추천 보기</button>
        </div>
      </form>
      <div id="blend-list" className={personal ? 'personal' : ''}>
        {picks.slice(page, page + 3).map((pick, i) => {
          const { parts, name } = pick,
            label = parts.map(([id, n]) => shortIngredient(id) + ' ' + n + '%').join(' · '),
            selected = matched(parts);
          return (
            <button
              className="blend-pick"
              type="button"
              key={i}
              aria-label={name + ' 적용, ' + label}
              title={label}
              aria-pressed={selected}
              onClick={() => choose(pick)}
            >
              <span className="pick-art">
                {parts.map(([id]) => (
                  <img
                    key={id}
                    alt=""
                    src={
                      '/assets/' +
                      (id < plants.length ? 'add' + id : 'pinch' + (id - plants.length)) +
                      '.webp'
                    }
                  />
                ))}
              </span>
              <span className="pick-copy">
                <strong>{name}</strong>
                <small>{personal ? label : parts.map(([id]) => shortIngredient(id)).join(' · ')}</small>
              </span>
              <Icon name={selected ? 'check' : 'plus'} />
            </button>
          );
        })}
      </div>
      <div className="pick-message" hidden={!picks.length}>
        <span id="pick-message" role="status">
          {last?.next === draft
            ? last.name + ' 조합을 담았어요. 비율을 조절해 보세요.'
            : '추천을 선택하면 해당 비율로 찻잔을 채웁니다.'}
        </span>
        {last?.previous && ids.length > 0 && (
          <button
            data-act="undoPick"
            onClick={() => {
              setDraft(last.previous);
              remember(null);
            }}
          >
            이전 조합으로
          </button>
        )}
      </div>
    </section>
  );
}
