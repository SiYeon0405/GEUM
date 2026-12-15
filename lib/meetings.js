import { teas } from './catalog.js';
// Tasting samples are independent of the retail catalogue and its numeric IDs.
export const tastingSamples = {
  'pear-perilla': { name: '배 깻잎', ids: [0, 9], note: '맑은 단맛과 풀 향' },
  'apple-flower': { name: '사과 구절초', ids: [7, 8], note: '산뜻한 꽃 향' },
  'pear-mugwort': { name: '배 쑥', ids: [5, 9], note: '구수한 단맛' },
  'grape-shiso': { name: '포도 차조기', ids: [6, 11], note: '짙은 과일 향' },
};
export const sampleName = (k) => tastingSamples[k]?.name ?? teas[k]?.[1];
export const meets = [
  {
    name: '처음 만나는 금산 약초차',
    day: '12월 19일 (토)',
    hour: '14:00 – 15:30',
    area: '금산읍 · 다원 사랑채',
    text: '깻잎차와 두충잎차를 먼저 마시고, 과일을 더한 사과 두충과 새로 만든 배 깻잎을 맛봅니다.',
    tea: [0, 1, 8, 'pear-perilla'],
    duration: '90분',
    program: [
      ['14:00', '마른 깻잎과 두충잎 향 맡기'],
      ['14:15', '두 가지 잎차를 우려 맛 비교하기'],
      ['14:50', '사과 두충과 새 차 배 깻잎 비교하기'],
    ],
    tip: '찻잔과 다구는 준비해 둡니다. 처음 오셔도 물 붓는 법부터 함께 배울 수 있어요.',
    cap: 8,
    count: 5,
    status: 1,
  },
  {
    name: '금산 새 차 시음회',
    day: '12월 26일 (토)',
    hour: '15:00 – 17:00',
    area: '군북면 · 산꽃 다실',
    text: '금산의 과일과 약초로 만든 미출시 블렌드 세 가지를 모두 맛봅니다. 가장 마음에 드는 한 잔을 골라 다음 차에 담고 싶은 향을 들려주세요.',
    tea: ['apple-flower', 'pear-mugwort', 'grape-shiso'],
    duration: '120분',
    program: [
      ['15:00', '과일과 약초의 향을 따로 맡아 보기'],
      ['15:20', '이름을 가린 새 차 세 잔 시음하기'],
      ['16:20', '원료를 확인하고 가장 좋은 한 잔 고르기'],
    ],
    tip: '시음 카드와 필기구를 준비해 둡니다. 첫 향과 마신 뒤의 여운을 내 말로 적어 보세요.',
    cap: 6,
    count: 4,
    status: 1,
  },
  {
    name: '창가의 찻자리',
    day: '12월 5일 – 26일',
    hour: '매주 토요일 10:00 – 11:00',
    area: '금산읍 · 다원 사랑채',
    text: '겨울 아침마다 같은 자리에 모여 계절차를 마십니다. 네 번의 만남 동안 차 한 잔과 짧은 글을 나눕니다.',
    tea: [18, 19],
    duration: '회당 60분 · 총 4회',
    program: [
      ['10:00', '그날의 계절차 함께 우리기'],
      ['10:15', '창가에서 짧은 글 읽기'],
      ['10:35', '한 잔 더 우리며 감상 나누기'],
    ],
    tip: '함께 읽고 싶은 문장 한 줄을 가져오세요. 다른 분의 글을 듣기만 해도 좋아요.',
    cap: 6,
    count: 6,
    status: 2,
  },
];
export const statusNames = ['전체', '모집 중', '진행 중'];
