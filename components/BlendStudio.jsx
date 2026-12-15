import { useRef, useLayoutEffect, useState } from 'react';
import { classics, herbs, fruits, ingredients, plants } from '../lib/catalog';
import { shortIngredient, recipeText, toggleIngredient } from '../lib/blend';
import Icon from './Icon';
import { useShop } from './Shop';

function FloatingLeaf({ id, position, count, ratio }) {
  const piece = useRef(null);
  const angle = position * 2.4 - 0.65,
    radius = count === 1 ? 0 : count === 2 ? 11 : count === 3 ? 14 : 18 * Math.sqrt((position + 0.4) / count);
  const x = 49 + radius * Math.cos(angle),
    y = 48 + radius * Math.sin(angle);
  const classic = id >= plants.length;
  useLayoutEffect(() => {
    const el = piece.current,
      cup = el.closest('.cup').getBoundingClientRect();
    let from = document.querySelector('.choice[data-n="' + id + '"] img').getBoundingClientRect();
    if (!from.width) from = document.querySelector('#leaf-filter').getBoundingClientRect();
    el.style.setProperty('--dx', from.left + from.width / 2 - cup.left - (cup.width * x) / 100 + 'px');
    el.style.setProperty('--dy', from.top + from.height / 2 - cup.top - (cup.height * y) / 100 + 'px');
  }, [id, x, y]);
  return (
    <div
      className={'piece' + (classic || id < 2 ? ' pinch' : '')}
      ref={piece}
      style={{
        left: x - 11.5 + '%',
        top: y - 11.5 + '%',
        '--r': id * 39 - 50 + 'deg',
        '--wait': -1.12 * id + 's',
        '--scale':
          Math.min(1, Math.sqrt(4 / count)) * Math.min(1.28, Math.sqrt((ratio * count) / 100) * 0.68 + 0.32),
      }}
    >
      <img alt="" src={'/assets/' + (classic ? 'pinch' + (id - plants.length) : 'add' + id) + '.webp'} />
    </div>
  );
}
export default function BlendStudio() {
  const { draft, setDraft } = useShop();
  const { ids, ratios } = draft;
  const [group, select] = useState(ids.some((k) => classics.includes(k)) ? 1 : 0);
  const color = [0, 1, 2].map((k) =>
    Math.round(
      ids.reduce(
        (sum, i) => sum + ratios[i] * parseInt(ingredients[i][4].slice(1 + 2 * k, 3 + 2 * k), 16),
        0,
      ) / 100,
    ),
  );
  function choice(id) {
    const [name, , note] = ingredients[id],
      classic = classics.includes(id);
    return (
      <button
        key={id}
        className="choice"
        data-act="add"
        data-n={id}
        aria-pressed={ids.includes(id)}
        title={name + ' · ' + note}
        onClick={() => setDraft(toggleIngredient(draft, id))}
      >
        <img
          alt=""
          className={classic ? 'sample-thumb' : 'extra'}
          src={'/assets/' + (classic ? 'pure' + (id - plants.length) : 'add' + id) + '.webp'}
        />
        <span>
          {name === '청차(우롱차)' ? (
            <>
              청차<span className="longname">(우롱차)</span>
            </>
          ) : (
            shortIngredient(id)
          )}
        </span>
        <Icon name="check" />
      </button>
    );
  }
  return (
    <section className="studio" aria-label="차 블렌딩">
      <div className="choices bases" aria-label="약초와 찻잎">
        <div className="tabs" id="leaf-filter" aria-label="찻잎 선택">
          {[herbs, classics].map((list, i) => {
            const n = list.filter((id) => ids.includes(id)).length;
            return (
              <button key={i} aria-pressed={i === group} onClick={() => select(i)}>
                {i ? '기본 찻잎' : '금산의 약초와 꽃'}
                {n ? ' (' + n + ')' : ''}
              </button>
            );
          })}
        </div>
        <div className="herb-choices" hidden={group !== 0}>
          {herbs.map(choice)}
        </div>
        <div className="base-choices" hidden={group !== 1}>
          {classics.map(choice)}
        </div>
      </div>
      <div className="cup" role="img" aria-label={'찻잔, ' + (recipeText(ids, ratios) || '비어 있음')}>
        <img className="bowl" src="/assets/bowl.webp" alt="" />
        <div
          className="water"
          style={{ background: ids.length ? 'rgb(' + color.join(',') + ')' : 'transparent' }}
        />
        <div className="floating">
          {ids.map((id, j) => (
            <FloatingLeaf key={id} id={id} position={j} count={ids.length} ratio={ratios[id]} />
          ))}
        </div>
      </div>
      <div className="choices fruits">
        <h2>금산의 과일</h2>
        {fruits.map(choice)}
      </div>
    </section>
  );
}
