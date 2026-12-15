'use client';
import { useState } from 'react';
import { TeaGrid } from './Catalog';
import Link from 'next/link';
import { collections, paths } from '../lib/catalog';
export default function Featured() {
  const [active, setActive] = useState(3);
  return (
    <section className="feature section-pad" id="collection">
      <h2 className="display">Tea Collection</h2>

      <div className="tabs" id="featured-filter" aria-label="메인 차 컬렉션">
        {[3, 0].map((i) => (
          <button key={i} aria-pressed={i === active} onClick={() => setActive(i)}>
            {collections[i][0]}
          </button>
        ))}
      </div>
      <div id="featured">
        <TeaGrid type={active} />
      </div>
      <Link className="textlink" href={'/tea/' + paths[active] + '/'}>
        차 종류별로 보기
      </Link>
    </section>
  );
}
