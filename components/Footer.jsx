import Link from 'next/link';
export default function Footer() {
  return (
    <footer className="site-footer" aria-label="GEUM 사이트 정보">
      <div className="footer-inner">
        <div className="footer-body">
          <div className="footer-brand">
            <Link className="brand" href="/" aria-label="GEUM 홈">
              <span className="wordmark">GEUM</span>
            </Link>
            <button
              className="footer-origin"
              type="button"
              data-act="place"
              data-n="0"
              aria-label="Geumsan, Korea · 금산의 풍경 둘러보기"
            >
              <span lang="en">Geumsan, Korea</span>
              <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 19 19 5M6 5h13v13" />
              </svg>
            </button>
          </div>
          <nav className="footer-group footer-menu" aria-label="사이트 둘러보기">
            <h2 lang="en">Explore</h2>
            <Link href="/tea/">Tea</Link>
            <Link href="/custom/">Custom Tea</Link>
            <Link href="/teaware/">Teaware</Link>
            <Link href="/ceremony/">Tea Ceremony</Link>
          </nav>
          <div className="footer-group footer-personal">
            <h2 lang="en">My GEUM</h2>
            <button type="button" data-act="shelf">
              나의 보관함
            </button>
            <button type="button" data-act="basket">
              장바구니
            </button>
            <button type="button" data-act="search">
              상품 검색
            </button>
          </div>
          <div className="footer-group footer-contact">
            <h2 lang="en">Contact</h2>
            <address>
              <span>리버스 성환캠퍼스</span>
              <a href="mailto:james506202@gmail.com">james506202@gmail.com</a>
            </address>
          </div>
          <button type="button" className="to-top" data-act="backTop" aria-label="맨 위로" title="맨 위로">
            <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 21V3m-7 7 7-7 7 7" />
            </svg>
          </button>
        </div>
        <div className="footer-base">
          <small lang="en">© 2026 GEUM</small>
          <span>금산 해커톤 시안</span>
          <button type="button" data-act="credits">
            영상과 사진 출처
          </button>
        </div>
      </div>
    </footer>
  );
}
