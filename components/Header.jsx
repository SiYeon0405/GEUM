'use client';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
const menu = [
  ['', 'Main'],
  ['tea', 'Tea'],
  ['custom', 'Custom'],
  ['teaware', 'Teaware'],
  ['ceremony', 'Tea Ceremony'],
];
export default function Header() {
  const section = usePathname().split('/')[1];
  return (
    <header id="top">
      <aside id="announcement">
        <Link href="/ceremony/">12월 금산 다회 신청 안내</Link>
        <button className="iconbtn" aria-label="안내 닫기" data-act="dismiss">
          <svg className="icon">
            <use href="#x" />
          </svg>
        </button>
      </aside>
      <div className="masthead">
        <Link href="/" className="brand" aria-label="GEUM 홈">
          <span className="wordmark">GEUM</span>
        </Link>
        <nav aria-label="주 메뉴">
          {menu.map(([id, label]) => (
            <Link
              key={id}
              href={id ? '/' + id + '/' : '/'}
              aria-current={section === id ? 'page' : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="actions">
        <button data-act="search" className="iconbtn" aria-label="차와 다구 검색" title="차와 다구 검색">
          <svg className="icon">
            <use href="#search" />
          </svg>
        </button>
        <button data-act="shelf" className="iconbtn shelf" aria-label="나의 보관함" title="나의 보관함">
          <svg className="icon">
            <use href="#bookmark" />
          </svg>
        </button>
        <button className="iconbtn bag-link" data-act="basket" aria-label="장바구니">
          <svg className="icon">
            <use href="#basket" />
          </svg>
          <span id="bag-count" hidden></span>
        </button>
      </div>
    </header>
  );
}
