import './globals.css';
import Script from 'next/script';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Symbols from '../components/Symbols';
import Shop from '../components/Shop';
export const metadata = {
  title: { default: 'GEUM — Main', template: 'GEUM — %s' },
  description:
    '금산의 들과 산에서 시작해 한 잔의 차로 이어지는 이야기. GEUM의 차를 둘러보고 나만의 차와 다회를 만나세요.',
};
export const viewport = { themeColor: '#f8f7f1', viewportFit: 'cover' };
export default function Layout({ children }) {
  return (
    <html lang="ko">
      <body>
        <Script src="/__preview-bridge.js" strategy="beforeInteractive" data-preview-bridge />
        <Symbols />
        <Shop>
          <Header />
          <main>{children}</main>
          <Footer />
          <dialog id="popup" aria-labelledby="dialog-title">
            <div className="modal-inner"></div>
          </dialog>
          <div className="toast" role="status"></div>
        </Shop>
      </body>
    </html>
  );
}
