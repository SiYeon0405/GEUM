'use client';
import { useState, useRef } from 'react';
import { img, giftPair } from '../lib/markup';
import { blendNames, packOptions } from '../lib/catalog';
import Icon from './Icon';

export default function ProductControls({ item: p }) {
  const [quantity, setQuantity] = useState(1);
  const [wrap, setWrap] = useState(0),
    [index, show] = useState(0);
  const start = useRef(0),
    swiped = useRef(false);
  const tea = p.section === 'tea';
  const labels = [
    p.ko + ' ' + packOptions[wrap][0],
    p.ko + (p.bag ? ' 개별 포장' : ' 패키지'),
    p.bag ? '티백' : '열린 틴케이스',
    p.ko + ' · 금산 풍경을 새긴 뚜껑과 네 칸의 개별 포장',
  ];
  const shots = tea
    ? [giftPair(p, wrap), img(p.pictures[0], p.ko), img(p.pictures[1], labels[2])]
    : [img(p.pictures[0], p.ko)];
  if (p.bag) shots.push(img('unbox' + p.i, labels[3], 'carton-interior'));
  const flip = (step) => show((index + step + shots.length) % shots.length);
  return (
    <div className="p-top">
      <div
        className={'p-gallery ' + (p.kit ? 'solo' : tea ? '' : p.i >= 6 ? 'cup-shot' : 'pot-shot')}
        onKeyDown={(e) => {
          if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
            e.preventDefault();
            flip(e.key === 'ArrowRight' ? 1 : -1);
          }
        }}
      >
        <div className="p-frame">
          <button
            className="p-view"
            data-act="zoom"
            aria-label="상품 사진 확대"
            onTouchStart={(e) => {
              start.current = e.touches[0].clientX;
              swiped.current = false;
            }}
            onTouchEnd={(e) => {
              const delta = e.changedTouches[0].clientX - start.current;
              if (Math.abs(delta) > 45) {
                swiped.current = true;
                flip(delta < 0 ? 1 : -1);
              }
            }}
            onPointerDown={(e) => {
              if (e.pointerType === 'mouse') swiped.current = false;
            }}
            onClick={(e) => {
              if (swiped.current) {
                swiped.current = false;
                e.stopPropagation();
              }
            }}
          >
            {shots.map((shot, i) => (
              <span
                key={i}
                className="photo-slide"
                aria-hidden={i !== index}
                dangerouslySetInnerHTML={{ __html: shot }}
              />
            ))}
            <span className="magnify">
              <Icon name="plus" />
            </span>
          </button>
          {tea && (
            <>
              <button className="p-prev iconbtn" aria-label="이전 사진" onClick={() => flip(-1)}>
                <Icon name="prev" />
              </button>
              <button className="p-next iconbtn" aria-label="다음 사진" onClick={() => flip(1)}>
                <Icon name="next" />
              </button>
            </>
          )}
        </div>
        {tea && (
          <div className="photo-choices">
            {shots.map((shot, i) => (
              <button
                key={i}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') show(i);
                }}
                onClick={() => show(i)}
                aria-pressed={index === i}
                aria-label={labels[i] + ' 보기'}
                dangerouslySetInnerHTML={{ __html: shot }}
              />
            ))}
          </div>
        )}
      </div>
      <div className="p-info">
        <div className="p-mast">
          <h1 tabIndex="-1">
            <span lang="en">{p.en}</span> {p.ko}
            {tea ? (p.bag ? ' (티백)' : ' (잎차)') : ''}
          </h1>
          <div className="p-tools">
            <button data-act="shareInfo" aria-label="상품 공유">
              <Icon name="share" />
            </button>
            <button id="favorite" data-act="favorite" aria-label="찜하기" aria-pressed="false">
              <Icon name="heart" />
            </button>
          </div>
        </div>
        <p className="p-copy">{p.copy}</p>
        <dl className="p-spec">
          <div>
            <dt>구성</dt>
            <dd>{p.unit}</dd>
          </div>
          {tea && (
            <div>
              <dt>원료</dt>
              <dd>{blendNames(p.ids)}</dd>
            </div>
          )}
          <div>
            <dt>배송</dt>
            <dd>택배</dd>
          </div>
        </dl>
        <label className="p-option">
          추가 옵션
          <select
            id="package-select"
            value={wrap}
            onChange={(e) => {
              setWrap(+e.target.value);
              show(0);
            }}
          >
            {packOptions.map(([name], i) => (
              <option key={name} value={i}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <div className="qty-line">
          <span>수량</span>
          <div className="p-step">
            <button
              onClick={() => setQuantity(quantity - 1)}
              aria-label="수량 줄이기"
              disabled={quantity === 1}
            >
              −
            </button>
            <output>{quantity}</output>
            <button
              onClick={() => setQuantity(quantity + 1)}
              aria-label="수량 늘리기"
              disabled={quantity === 99}
            >
              +
            </button>
          </div>
        </div>
        <div className="p-actions">
          <button data-act="buy" className="btn">
            구매하기
          </button>
          <button data-act="gift" className="btn outline">
            <Icon name="present" />
            선물하기
          </button>
          <button data-act="bagAdd" className="btn outline">
            장바구니
          </button>
        </div>
      </div>
    </div>
  );
}
