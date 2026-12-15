# GEUM

금산의 약초와 과일로 차를 만드는 웹사이트입니다. Next.js App Router와 React를 사용합니다.

## 실행

Node.js 24와 npm에서 확인했습니다.

```sh
npm ci
npm run dev
```

개발 서버에서 [메인](http://localhost:3000/)과 [Custom Tea](http://localhost:3000/custom/)를 열 수 있습니다.

## 테스트 및 배포

```sh
npm test
npm run build
npm start
```

빌드하면 정적 배포 파일이 `out/`에 생성됩니다. `npm start`는 빌드된 사이트를 로컬에서 확인하는 명령입니다. 호스팅할 때는 `out/` 전체를 사이트 루트에 배치합니다. 각 디렉터리의 index.html을 제공하고 _next 및 하위 경로의 txt 파일도 함께 배포하세요.

## 구성

- `app/`에는 메인과 차, 다구, 커스텀 티, 다회 페이지가 있습니다. 상품 상세 주소는 `lib/catalog.js`의 데이터에서 생성합니다.
- `components/Shop.jsx`는 공통 레이아웃에서 배합을 유지하고 이전 형식의 링크를 연결합니다. 기존 /#custom 주소는 /custom/으로 이동합니다.
- `components/BlendPicks.jsx`에서 사용자의 문장과 현재 배합을 전달합니다. `lib/blend.js`의 recommendBlends와 previewNote가 시연용 추천과 예상 풍미를 계산합니다. 실제 AI를 연결할 때는 별도의 서버에서 키를 관리하고 호출 결과를 검증하세요. 현재 정적 빌드에는 서버 API가 포함되지 않습니다.
- `lib/shop.js`는 장바구니, 보관함, 다회 신청과 공통 대화상자를 관리합니다. 원래 사이트와 같은 도메인, 같은 브라우저에서 기존 저장 데이터를 읽습니다. 주문과 신청은 브라우저에만 저장하는 시연용이며 결제나 예약을 전송하지 않습니다.
- `public/assets/`에는 이미지, 동영상과 서체가 있습니다. 이미지 출처는 PHOTO-CREDITS.txt와 사이트 푸터에서 확인할 수 있습니다.
