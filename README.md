# GEUM

금산의 약초와 과일로 차를 만드는 웹사이트입니다. Next.js App Router와 React를 사용합니다.

## 실행

Node.js 24와 npm에서 확인했습니다.

```sh
npm ci
npm run dev
```

개발 서버에서 [메인](http://localhost:3000/)과 [Custom Tea](http://localhost:3000/custom/)를 열 수 있습니다.

## 짓다 AI 연결

루트의 `.env`에 `LLM_API_KEY`, `LLM_BASE_URL`, `LLM_MODEL`을 설정하세요. [설정 예시](.env.example)

Custom Tea에서 취향을 입력하면 AI가 블렌드를 제안합니다. 재료를 고르거나 비율을 바꾸면 잠시 뒤 현재 배합의 테이스팅 노트가 자동으로 작성됩니다. 두 기능은 서버의 `POST /api/tea-ai/`를 통해 짓다 API를 호출합니다.

## 테스트 및 배포

```sh
npm test
npm run build
npm start
```

`npm run build`가 끝나면 `npm start`로 Next.js 서버를 실행합니다. 배포 환경에도 위 환경변수를 설정하고 Next.js 서버를 지원하는 호스팅을 사용하세요.

## 구성

- `app/`에는 메인과 차, 다구, 커스텀 티, 다회 페이지가 있습니다. 상품 상세 주소는 `lib/catalog.js`의 데이터에서 생성합니다.
- `components/Shop.jsx`는 공통 레이아웃에서 배합을 유지하고 이전 형식의 링크를 연결합니다. 기존 /#custom 주소는 /custom/으로 이동합니다.
- `components/BlendPicks.jsx`와 `components/CustomTea.jsx`에서 취향과 배합 정보를 전달합니다. `app/api/tea-ai/route.js`가 AI 응답을 검사한 뒤 추천 조합과 테이스팅 노트를 반환합니다. 프롬프트, 응답 형식과 검사 규칙은 `lib/tea-ai.js`에 있습니다.
- `lib/shop.js`는 장바구니, 보관함, 다회 신청과 공통 대화상자를 관리합니다. 원래 사이트와 같은 도메인, 같은 브라우저에서 기존 저장 데이터를 읽습니다. 주문과 신청은 브라우저에만 저장하는 시연용이며 결제나 예약을 전송하지 않습니다.
- `public/assets/`에는 이미지, 동영상과 서체가 있습니다. 이미지 출처는 PHOTO-CREDITS.txt와 사이트 푸터에서 확인할 수 있습니다.
