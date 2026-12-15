import Link from 'next/link';
import {
  brief,
  items,
  paths,
  warePaths,
  collections,
  wareGroups,
  wares,
  wareGroup,
  teas,
} from '../lib/catalog';
import { productArt } from '../lib/markup';
export function TeaGrid({ type }) {
  return items
    .filter((p) => p.section === 'tea' && p.type === type)
    .map(({ i, bag, path, ko, en }) => (
      <Link
        prefetch={false}
        className={'tea-item ' + (bag ? 'sachet' : 'tin')}
        href={'/' + path + '/'}
        key={path}
      >
        <span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: productArt(i) }} />
        <span className={'tea-name' + (en.length > 20 ? ' long-name' : '')} lang="en">
          {en}
        </span>
        <span className="tea-ko">
          {ko}
          {bag && <span className="form-name"> (티백)</span>}
        </span>
        <span className="tea-notes">{brief(i)}</span>
      </Link>
    ));
}
function Categories({ section, type }) {
  const tea = section === 'tea';
  return (
    <div className="tabs" id={tea ? 'tea-filter' : 'ware-filter'} aria-label={tea ? '차 분류' : '다구 분류'}>
      {(tea ? paths : warePaths).map((slug, i) => (
        <Link
          replace
          scroll={false}
          href={'/' + section + '/' + slug + '/'}
          key={slug}
          aria-current={i === type ? 'page' : undefined}
        >
          {tea ? collections[i][0] : wareGroups[i]}
        </Link>
      ))}
    </div>
  );
}
export function Tea({ type = 0 }) {
  return (
    <article id="tea" className="page">
      <section id="tea-list" className="section-pad">
        <div className="section-head">
          <h1 className="display">Tea</h1>
          <Categories section="tea" type={type} />
          <p id="type-desc" hidden>
            {collections[type][1]}
          </p>
        </div>
        <div className="tea-grid" id="catalog" data-type={paths[type]}>
          <TeaGrid type={type} />
        </div>
      </section>
    </article>
  );
}
export function Teaware({ type = 0 }) {
  return (
    <article id="teaware" className="page section-pad">
      <header className="section-head">
        <h1 className="display">Teaware</h1>
        <Categories type={type} section="teaware" />
      </header>
      <section className="ware-grid" id="ware-list" hidden={type === 2} aria-label={type ? '찻잔' : '주전자'}>
        {wares.map(([ko, en, material, volume], i) =>
          type !== 2 && wareGroup(i) === type ? (
            <Link
              key={i}
              className={'ware-card ' + (type ? 'teacup' : 'pot')}
              href={'/' + items[teas.length + i].path + '/'}
            >
              <span className="ware-photo">
                <img src={'/assets/ware' + i + '.webp'} alt="" />
              </span>
              <span className="tea-name" lang="en">
                {en}
              </span>
              <span className="tea-ko">{ko}</span>
              <span className="tea-notes">
                {material} · {volume}
              </span>
            </Link>
          ) : null,
        )}
      </section>
      <section className="starter" id="starter" aria-labelledby="starter-title">
        <button data-act="wareInfo" data-n="12" className="photo" aria-label="다도 입문 세트 자세히 보기">
          <img
            src="/assets/ware12.webp"
            alt="백자 주전자와 숙우, 찻잔 하나와 잔받침 하나가 포함된 다도 입문 세트"
          />
        </button>
        <div className="starter-text">
          <div className="overline">For One</div>
          <h2 className="display" id="starter-title">
            First Pour
          </h2>
          <h3>혼자 즐기는 다도 입문 세트</h3>
          <p>
            백자 주전자에 잎을 우리고, 숙우에 옮겨 담아 찻잔에 따릅니다. 혼자서 첫 차를 내릴 수 있도록 찻잔
            하나와 잔받침 하나를 포함한 다구 8점을 모았습니다.
          </p>
          <button className="textlink" data-act="wareInfo" data-n="12">
            구성품과 사용법 보기 <span aria-hidden="true">↗</span>
          </button>
        </div>
      </section>
    </article>
  );
}
