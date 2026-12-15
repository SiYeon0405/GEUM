'use client';
import { useState } from 'react';
import BlendPicks from './BlendPicks';
import BlendStudio from './BlendStudio';
import BlendRatios from './BlendRatios';
import { useShop } from './Shop';
import { recipe, previewNote, shortIngredient, meterNames } from '../lib/blend';
function focusWish() {
  const input = document.getElementById('blend-wish');
  input.focus({ preventScroll: true });
  input.closest('form').scrollIntoView({ block: 'center' });
}
function focusNote() {
  document.getElementById('ratio-label').focus({ preventScroll: true });
  document.querySelector('.blend-work').scrollIntoView();
}
export default function CustomTea() {
  const { draft, setDraft } = useShop(),
    { ids, ratios } = draft;
  const [benefit, switchMode] = useState(false);
  const note = ids.length
    ? previewNote(ids.map((id) => ({ id, name: shortIngredient(id), ratio: ratios[id] })))
    : null;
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
      {note && (
        <div className="recipe">
          <span>예상 풍미</span> <strong>{note.title}</strong>
          <button className="textlink" data-act="jumpNote" onClick={focusNote}>
            비율과 노트 보기 ↓
          </button>
        </div>
      )}
      <BlendPicks onApply={() => switchMode(false)} />
      <div className="blend-work">
        {note && (
          <>
            <BlendRatios />{' '}
            <section id="blend-insight" aria-labelledby="notes-title">
              <div className="insight-top">
                <h2 id="notes-title" lang="en">
                  AI Tasting Note
                </h2>
                <div className="insight-modes" role="group" aria-label="예시 정보 선택">
                  {['맛과 향', '효능'].map((label, i) => (
                    <button
                      data-act="noteMode"
                      key={label}
                      aria-pressed={Boolean(i) === benefit}
                      onClick={() => switchMode(Boolean(i))}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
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
                <p>{note.moment[1]} 어울리는 조합이에요.</p>
                <div className="benefit-example">
                  주원료　{note.primary}　·　{note.title.split(' · ')[0]}
                </div>
              </div>
              <small id="note-caption">
                {benefit
                  ? '효능 화면 예시입니다. 건강 효과는 검증되지 않았습니다.'
                  : '배합 비율에 따른 시연용 예시입니다.'}
              </small>
            </section>
          </>
        )}
      </div>
      <div className="button-row blend-actions">
        <button
          type="button"
          data-act="clear"
          onClick={() => {
            setDraft(recipe());
            switchMode(false);
          }}
          className="textlink"
          disabled={!note}
        >
          비우기
        </button>
        <button type="button" data-act="save" className="btn outline" disabled={!note}>
          <svg className="icon" aria-hidden="true">
            <use href="#bookmark" />
          </svg>
          보관함에 저장
        </button>
        <button type="button" data-act="addBlend" className="btn" disabled={!note}>
          <svg className="icon" aria-hidden="true">
            <use href="#basket" />
          </svg>
          장바구니에 담기
        </button>
      </div>
    </article>
  );
}
