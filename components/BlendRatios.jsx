import { useState, useRef } from 'react';
import { ingredients } from '../lib/catalog';
import { recipe, toggleIngredient, changeRatio } from '../lib/blend';
import { useShop } from './Shop';
import Icon from './Icon';

function RatioRow({ id }) {
  const { draft, setDraft } = useShop();
  const [editing, edit] = useState(null),
    base = useRef(null);
  const [label, , , , tone] = ingredients[id],
    max = 101 - draft.ids.length,
    value = draft.ratios[id];
  const props = { min: 1, max, step: 1, disabled: max === 100, 'data-ratio': id };
  function adjust(raw) {
    base.current ??= draft;
    if (raw !== '' && Number.isFinite(Number(raw))) setDraft(changeRatio(base.current, id, Number(raw)));
  }
  function done() {
    base.current = null;
    edit(null);
  }
  return (
    <div className="ratio-line" style={{ '--tone': tone }}>
      <label htmlFor={'slide' + id}>{label}</label>
      <input
        type="range"
        id={'slide' + id}
        {...props}
        value={value}
        aria-valuetext={value + '%'}
        style={{ '--fill': (max === 1 ? 100 : ((value - 1) * 100) / (max - 1)) + '%' }}
        onChange={(e) => adjust(e.target.value)}
        onPointerUp={done}
        onBlur={done}
        onKeyUp={done}
      />
      <span>
        <input
          type="number"
          inputMode="numeric"
          aria-label={label + ' 비율'}
          {...props}
          value={editing ?? value}
          onChange={(e) => {
            edit(e.target.value);
            adjust(e.target.value);
          }}
          onBlur={done}
          onKeyDown={(e) => {
            if (e.key === 'Enter') e.target.blur();
          }}
        />
        %
      </span>
      <button aria-label={label + ' 빼기'} onClick={() => setDraft(toggleIngredient(draft, id))}>
        <Icon name="x" />
      </button>
    </div>
  );
}
export default function BlendRatios() {
  const { draft, setDraft } = useShop(),
    { ids, ratios } = draft;
  return (
    <section id="ratios" aria-labelledby="ratio-label">
      <div className="ratio-head">
        <div>
          <h2 id="ratio-label" tabIndex="-1">
            블렌딩 비율{' '}
            <output id="ratio-total">{Object.values(ratios).reduce((sum, v) => sum + v, 0)}%</output>
          </h2>
          <small>
            {ids.length === 1
              ? '재료를 더 담으면 비율을 조절할 수 있어요.'
              : '합계가 100%가 되도록 나머지 재료의 비율이 조정됩니다.'}
          </small>
        </div>
        <button className="textlink" onClick={() => setDraft(recipe(ids))}>
          균등하게
        </button>
      </div>
      <div id="ratio-bar" aria-hidden="true">
        {ids.map((id) => (
          <i key={id} style={{ width: ratios[id] + '%', background: ingredients[id][4] }} />
        ))}
      </div>
      <div id="ratio-fields">
        {ids.map((id) => (
          <RatioRow key={id} id={id} />
        ))}
      </div>
    </section>
  );
}
