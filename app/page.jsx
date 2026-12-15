import Link from 'next/link';
import { plants, herbs, fruits, collections, paths } from '../lib/catalog';
import Icon from '../components/Icon';
import Hero from '../components/Hero';
import Featured from '../components/Featured';
function Plants({ ids }) {
  return ids.map((i) => {
    const [name, en, note] = plants[i];
    return (
      <button key={i} className="plant" data-act="ingredient" data-n={i}>
        <span className="photo">
          <img loading="lazy" src={'/assets/plant' + i + '.webp'} alt="" />
        </span>
        <span className="plant-info">
          <span className="plant-title">
            {name}
            <span className="english">{en}</span>
          </span>
          <Icon name="plus" />
        </span>
        <span className="note">{note}</span>
      </button>
    );
  });
}
export default function Home() {
  return (
    <article id="main" className="page">
      <Hero />
      <Featured />
      <section className="ingredients section-pad" id="ingredients">
        <div className="section-head">
          <h2 className="display">Local Ingredients</h2>
          <p>GEUM의 차에 담긴 여덟 가지 약초와 여섯 가지 과일</p>
        </div>
        <div className="ingredient-group">
          <h3 className="ingredient-heading">
            금산의 약초와 꽃 <span lang="en">Herbs &amp; Flowers</span>
          </h3>
          <div className="plant-grid" id="herbs">
            <Plants ids={herbs} />
          </div>
        </div>
        <div className="ingredient-group">
          <h3 className="ingredient-heading">
            금산의 제철과일 <span lang="en">Seasonal Fruit</span>
          </h3>
          <div className="plant-grid" id="fruit">
            <Plants ids={fruits} />
          </div>
        </div>
      </section>

      <section className="origin" aria-labelledby="origin-title">
        <img loading="lazy" src="/assets/river.webp" alt="금산군 부리면 적벽강과 강을 감싼 푸른 산줄기" />
        <div className="origin-text">
          <div className="overline">Geumsan, Korea</div>
          <h2 id="origin-title">산을 돌아 흐르는 적벽강</h2>
          <p>
            금강은 금산 부리면 수통리에 이르러 붉은 절벽을 따라 굽이칩니다.
            <br />
            이곳에서 사람들은 강을 적벽강이라 부릅니다.
          </p>
          <button className="textlink" data-act="place" data-n="0">
            금산의 풍경 둘러보기
          </button>
        </div>
      </section>

      <section className="quartet" aria-label="네 가지 차 컬렉션">
        {collections.map(([name, note], i) => (
          <Link className="collection" href={'/tea/' + paths[i] + '/'} key={name}>
            <img
              loading="lazy"
              src={'/assets/' + ['plant0', 'gather1', 'tea2', 'tea3'][i] + '.webp'}
              alt=""
            />
            <strong>{name}</strong>
            <span>{note}</span>
            <Icon name="plus" />
          </Link>
        ))}
      </section>
    </article>
  );
}
