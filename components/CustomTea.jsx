'use client';
import { useEffect, useState } from 'react';
import BlendPicks from './BlendPicks';
import BlendStudio from './BlendStudio';
import BlendRatios from './BlendRatios';
import { useShop } from './Shop';
import { recipe, recipeText, meterNames } from '../lib/blend';
import { requestTeaAI } from '../lib/tea-ai-client';
function focusWish() {
  const input = document.getElementById('blend-wish');
  input.focus({ preventScroll: true });
  input.closest('form').scrollIntoView({ block: 'center' });
}
function focusNote() {
  document.getElementById('ratio-label').focus({ preventScroll: true });
  document.querySelector('.blend-work').scrollIntoView();
}
// Wait until the guest stops picking or dragging, then reuse notes for blends already seen.
const SETTLE_DELAY = 800;
const noteCache = new Map();
function TastingNote({ parts }) {
  const key = JSON.stringify([...parts].sort(([a], [b]) => a - b));
  const [benefit, switchMode] = useState(false);
  const [result, setResult] = useState({});
  const [attempt, setAttempt] = useState(0);
  const { note, errorMessage } = result;
  const busy = result.key !== key;

  useEffect(() => {
    if (noteCache.has(key)) {
      setResult({ key, note: noteCache.get(key) });
      return;
    }
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const next = await requestTeaAI({ action: 'tasting', parts: JSON.parse(key) }, controller.signal);
        noteCache.set(key, next);
        if (!controller.signal.aborted) setResult({ key, note: next });
      } catch (error) {
        if (!controller.signal.aborted) setResult({ key, errorMessage: error.message });
      }
    }, SETTLE_DELAY);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [key, attempt]);

  function retry() {
    setResult({});
    setAttempt(attempt + 1);
  }

  return (
    <section id="blend-insight" aria-labelledby="notes-title" aria-busy={busy}>
      <div className="insight-top">
        <h2 id="notes-title" lang="en">AI Tasting Note</h2>
        {note && (
          <div className="insight-modes" role="group" aria-label="테이스팅 노트 정보 선택">
            <button type="button" aria-pressed={!benefit} onClick={() => switchMode(false)}>맛과 향</button>
            <button type="button" aria-pressed={benefit} onClick={() => switchMode(true)}>즐기기 좋은 때</button>
          </div>
        )}
      </div>
      <div className="note-body">
        <div className="note-status" role="status">
          {busy && (note ? '새 배합으로 노트를 바꾸고 있어요' : '현재 배합의 맛과 향을 예상하고 있어요')}
        </div>
        {!busy && errorMessage && (
          <>
            <p role="alert">{errorMessage}</p>
            <button type="button" className="btn outline tasting-request" onClick={retry}>
              다시 시도하기
            </button>
          </>
        )}
        {note && (
          <div className="note-content">
            <div id="sensory-note" hidden={benefit}>
              <h3>{note.title}</h3>
              <p>{note.copy}</p>
              <div className="taste-meters">
                {meterNames.map((name, i) => (
                  <div
                    key={name}
                    className="taste-meter"
                    role="meter"
                    aria-label={name + ' 예상 강도'}
                    aria-valuemin="0"
                    aria-valuemax="100"
                    aria-valuenow={note.levels[i]}
                    style={{ '--strength': note.levels[i] + '%' }}
                  >
                    <span>{name}</span>
                    <i />
                  </div>
                ))}
              </div>
            </div>
            <div id="benefit-note" hidden={!benefit}>
              <h3>{note.moment[0]}</h3>
              <p>{note.moment[1]}</p>
            </div>
            <small id="note-caption">현재 배합 비율을 바탕으로 AI가 예상한 풍미입니다.</small>
          </div>
        )}
      </div>
    </section>
  );
}

export default function CustomTea() {
  const { draft, setDraft } = useShop();
  const { ids, ratios } = draft;
  const parts = ids.map((id) => [id, ratios[id]]);
  const hasBlend = ids.length > 0;
  return (
    <article id="custom" className="page inner-page">
      <div className="intro">
        <h1 className="display">Custom Tea</h1>
        <p>
          직접 재료를 고르거나{' '}
          <button type="button" className="ask-shortcut" onClick={focusWish}>
            AI에게 취향을 알려주세요.
          </button>
        </p>
      </div>

      <BlendStudio />
      {hasBlend && (
        <div className="recipe">
          <span>현재 배합</span> <strong>{recipeText(ids, ratios)}</strong>
          <button className="textlink" data-act="jumpNote" onClick={focusNote}>
            비율과 노트 보기 ↓
          </button>
        </div>
      )}
      <BlendPicks />
      <div className="blend-work">
        {hasBlend && (
          <>
            <BlendRatios />
            <TastingNote parts={parts} />
          </>
        )}
      </div>
      <div className="button-row blend-actions">
        <button
          type="button"
          data-act="clear"
          onClick={() => setDraft(recipe())}
          className="textlink"
          disabled={!hasBlend}
        >
          비우기
        </button>
        <button type="button" data-act="save" className="btn outline" disabled={!hasBlend}>
          <svg className="icon" aria-hidden="true">
            <use href="#bookmark" />
          </svg>
          보관함에 저장
        </button>
        <button type="button" data-act="addBlend" className="btn" disabled={!hasBlend}>
          <svg className="icon" aria-hidden="true">
            <use href="#basket" />
          </svg>
          장바구니에 담기
        </button>
      </div>
    </article>
  );
}
