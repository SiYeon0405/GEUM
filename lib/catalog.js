export const plants = [
  [
    '추부 깻잎',
    'Perilla Leaf',
    '산뜻한 풀 향, 구수함',
    '추부 깻잎의 선명한 풀 향 뒤로 은근한 구수함이 남습니다. 첫봄과 푸른날에 서로 다른 과일을 곁들인 같은 잎을 만나 보세요.',
    '#899239',
  ],
  [
    '두충잎',
    'Eucommia Leaf',
    '쌉싸름하고 깊은 풍미',
    '두충나무의 잎은 쌉싸름한 맛이 길게 이어집니다. 사과와 배를 더해 맛을 부드럽게 하거나, 잎을 덖어 구수한 향을 살립니다.',
    '#a16e32',
  ],
  [
    '오가피잎',
    'Eleuthero Leaf',
    '묵직한 약초 향',
    '첫 모금에서 짙은 풀 향이 느껴집니다. 잔을 비운 뒤에도 묵직한 약초 향이 오래 남습니다.',
    '#97723e',
  ],
  [
    '당귀잎',
    'Angelica Leaf',
    '특유의 한방 향',
    '당귀잎의 또렷한 한방 향이 먼저 퍼지고 끝에는 가벼운 쌉싸름함이 남습니다. 신정배를 곁들인 조합은 Tea Lab에서 만날 수 있습니다.',
    '#b0813e',
  ],
  [
    '뽕잎',
    'Mulberry Leaf',
    '담백하고 부드러운 풍미',
    '부드럽게 시작해 담백하게 마무리되는 잎입니다. 추부포도와 함께 우리면 과일의 짙은 향이 한층 선명해집니다.',
    '#acaa45',
  ],
  [
    '쑥',
    'Mugwort',
    '구수하고 은은한 쑥 향',
    '구수한 향이 잔 안에 머뭅니다. 말린 감을 조금 더한 블렌딩에서는 쑥 향 사이로 포근한 단맛이 배어 나옵니다.',
    '#878846',
  ],
  [
    '차조기',
    'Red Shiso',
    '독특한 허브 향',
    '붉은 잎에서 나는 산뜻하고 개성 있는 향이 매력입니다. 새콤한 매실과 어우러지면 향이 더욱 또렷해집니다.',
    '#b24e67',
  ],
  [
    '구절초',
    'Siberian Chrysanthemum',
    '은은한 꽃 향',
    '작은 꽃송이에서 가벼운 꽃 향이 천천히 피어납니다. 담백한 배와 함께 우려도 그 여린 향이 남습니다.',
    '#dca63f',
  ],
  [
    '바리실 사과',
    'Apple',
    '산뜻한 과일 향',
    '제원면 바리실마을에서 자라는 사과입니다. 얇게 말린 사과의 새콤한 향이 찻물에 천천히 스밉니다.',
    '#c5752f',
  ],
  [
    '신정배',
    'Pear',
    '깨끗하고 부드러운 단맛',
    '금산 남일면 신정리에서 가을에 거두는 배입니다. 은근한 단맛이 두충잎의 쌉싸름한 끝맛과 어울립니다.',
    '#dcae57',
  ],
  [
    '딸기',
    'Strawberry',
    '새콤달콤한 봄 향기',
    '금산의 딸기를 말려 봄차에 담았습니다. 첫 향은 달콤하고 사과와 함께 우리면 맑은 산미가 남습니다.',
    '#c44a48',
  ],
  [
    '추부포도',
    'Grape',
    '잘 익은 포도의 짙은 향',
    '추부면에서 생산하는 포도입니다. 푸른날에서는 포도의 진한 과일 향에 매실의 새콤함을 더했습니다.',
    '#73374f',
  ],
  [
    '매실',
    'Green Plum',
    '입안에 남는 산미',
    '매실의 또렷한 산미가 추부 깻잎의 풋풋한 향과 어울립니다. 차조기를 더하면 또 다른 향을 느낄 수 있습니다.',
    '#95a24e',
  ],
  [
    '감',
    'Persimmon',
    '포근하고 진한 단맛',
    '가을에 익는 감은 말리면 단맛이 짙어집니다. 덖은 두충잎과 신정배를 곁들여 겨울차 온기에 담았습니다.',
    '#c66e22',
  ],
];
export const herbs = [0, 1, 2, 3, 4, 5, 6, 7],
  fruits = [8, 9, 10, 11, 12, 13];

// Six familiar tea bases remain available in the custom studio.
export const bases = [
  ['백차', 'White Tea', '은은한 단맛', '', '#d6b458'],
  ['녹차', 'Green Tea', '산뜻한 풀 향', '', '#8d9831'],
  ['황차', 'Yellow Tea', '고소한 여운', '', '#c3932c'],
  ['청차(우롱차)', 'Oolong Tea', '그윽한 구운 향', '', '#b6722c'],
  ['홍차', 'Black Tea', '깊은 향과 떫은맛', '', '#a23910'],
  ['흑차', 'Dark Tea', '묵직한 흙내음', '', '#64331c'],
];
export const ingredients = [...plants, ...bases];
export const blendNames = (arr) => arr.map((i) => ingredients[i][0]).join(' · ');
export const collections = [
  ['Single Origin', '저마다 다른 잎과 꽃의 향을 담은 단일 원료차'],
  ['Blending', '약초와 제철 과일이 어우러지는 블렌딩 티백'],
  ['Tea Lab', '다회 참가자의 시음 의견을 반영하는 티백 시리즈'],
  ['Seasonal Edition', '봄부터 겨울까지, 계절마다 만나는 한정 차'],
];
export const teas = [
  ...herbs.map((i) => [0, plants[i][0].replace('추부 ', '') + '차', [i], plants[i][1], plants[i][3]]),
  [
    1,
    '사과 두충',
    [8, 1],
    'Apple Leaf',
    '바리실 사과의 가벼운 산미가 두충잎의 쌉싸름한 맛을 부드럽게 감쌉니다.',
  ],
  [1, '배 구절초', [9, 7], 'Pear Blossom', '신정배의 맑은 단맛 뒤로 구절초의 은은한 꽃 향이 남습니다.'],
  [
    1,
    '매실 차조기',
    [12, 6],
    'Plum Shiso',
    '매실의 산뜻한 신맛이 먼저 퍼지고, 차조기의 독특한 허브 향이 또렷한 여운을 남깁니다.',
  ],
  [
    1,
    '포도 뽕잎',
    [11, 4],
    'Grape Leaf',
    '추부포도의 짙은 과일 향이 담백한 뽕잎과 만나 한층 부드러워집니다.',
  ],
  [1, '감 쑥', [13, 5], 'Sweet Mugwort', '말린 감의 포근한 단맛과 쑥의 구수한 향이 천천히 어우러집니다.'],
  [
    1,
    '딸기 깻잎',
    [10, 0],
    'Berry Perilla',
    '잘 익은 딸기의 새콤달콤한 향에 추부 깻잎의 선명한 풀 향이 더해집니다.',
  ],
  [
    2,
    '매실 깻잎',
    [12, 0],
    'Plum Leaf',
    '매실과 깻잎의 비율을 달리한 두 잔을 준비합니다. 매실의 산미와 깻잎 향이 어느 잔에서 잘 어울렸는지 들려주세요.',
  ],
  [
    2,
    '배 당귀',
    [9, 3],
    'Pear Angelica',
    '당귀잎에 신정배를 조금씩 더해 봅니다. 배의 단맛이 당귀잎의 향을 가장 부드럽게 감싼 조합을 골라 주세요.',
  ],
  [
    3,
    '첫봄',
    [10, 8, 0],
    'Spring',
    '딸기의 달콤한 첫 향에 바리실 사과의 산뜻함이 이어집니다. 끝에는 깻잎 향이 가볍게 남습니다.',
  ],
  [
    3,
    '푸른날',
    [11, 12, 0],
    'Summer',
    '추부포도의 짙은 단맛과 매실의 선명한 산미가 만납니다. 깻잎의 푸른 향과 함께 시원하게 즐겨 보세요.',
  ],
  [
    3,
    '깊은결',
    [8, 9, 1],
    'Autumn',
    '바리실 사과와 신정배를 얇게 말려 두충잎과 함께 담았습니다. 은근한 단맛 뒤에 쌉싸름한 여운이 남습니다.',
  ],
  [
    3,
    '온기',
    [13, 9, 1],
    'Winter',
    '덖은 두충잎의 구수한 향에 말린 감과 신정배의 단맛이 천천히 배어듭니다. 겨울 오후에 어울리는 차입니다.',
  ],
];
export const inBags = (i) => teas[i][0] === 1 || teas[i][0] === 2;
export const formatOf = (i) => (inBags(i) ? '티백' : '틴케이스');
export const teaIds = teas.map((_, i) => i);
export const brief = (i) => (teas[i][0] === 0 ? plants[teas[i][2][0]][2] : blendNames(teas[i][2]));
export const paths = ['single-origin', 'blending', 'tea-lab', 'seasonal-edition'];
export const wareGroups = ['Teapot', 'Tea Cup', 'Starter Set'];
export const warePaths = ['teapot', 'tea-cup', 'starter-set'];
export const wareGroup = (i) => (i < 6 ? 0 : i < 12 ? 1 : 2);
export const wares = [
  [
    '달백 주전자',
    'Moon Teapot',
    '백자',
    '300 ml',
    '달항아리처럼 둥근 몸통과 가늘게 올라간 물대가 특징입니다. 흰 찻잔에 차를 따라 맑은 찻물의 색을 즐겨 보세요.',
  ],
  [
    '먹빛 주전자',
    'Ink Teapot',
    '흑유 도자기 · 금속',
    '350 ml',
    '낮고 넓은 몸통 위로 가느다란 손잡이가 반원을 그립니다. 빛을 은은하게 머금는 검은 유약을 입혔습니다.',
  ],
  [
    '연잎 주전자',
    'Lotus Teapot',
    '청자',
    '280 ml',
    '연잎을 닮은 세로 주름을 따라 푸른 유약이 고입니다. 둥글게 말린 손잡이와 위로 뻗은 물대가 서로 균형을 이룹니다.',
  ],
  [
    '흙결 주전자',
    'Earth Teapot',
    '적토',
    '200 ml',
    '흙의 입자와 물레 자국을 살린 작은 주전자입니다. 혼자 차를 조금씩 여러 번 우려 마실 때 어울립니다.',
  ],
  [
    '물빛 주전자',
    'River Teapot',
    '청유 도자기',
    '320 ml',
    '각진 몸통의 면마다 짙고 옅은 푸른빛이 다르게 흐릅니다. 곧은 물대와 네모난 손잡이를 맞췄습니다.',
  ],
  [
    '모래 주전자',
    'Sand Teapot',
    '석기 · 등나무',
    '350 ml',
    '따뜻한 모래색 몸통에 등나무 손잡이를 더했습니다. 뚜껑의 작은 나무 꼭지와 손으로 감은 손잡이의 결이 이어집니다.',
  ],
  [
    '달백 찻잔',
    'Moon Cup',
    '백자',
    '70 ml',
    '안쪽까지 환한 흰빛이라 연한 노란색부터 깊은 호박색까지 찻물의 색이 또렷합니다. 입술이 닿는 가장자리를 얇게 마무리했습니다.',
  ],
  [
    '먹빛 찻잔',
    'Ink Cup',
    '흑유 도자기',
    '80 ml',
    '곧은 벽과 차분한 검은색이 돋보이는 잔입니다. 바깥쪽의 고운 흙결이 손끝에 닿습니다.',
  ],
  [
    '연잎 찻잔',
    'Lotus Cup',
    '청자',
    '60 ml',
    '가장자리가 꽃잎처럼 가볍게 벌어집니다. 청자 유약이 골을 따라 모이며 옅은 옥빛의 농담을 만듭니다.',
  ],
  [
    '흙결 찻잔',
    'Earth Cup',
    '적토',
    '65 ml',
    '낮고 넓어 손안에 포근하게 들어오는 잔입니다. 붉은 흙 위에 남은 물레의 둥근 선을 따라 손으로 감싸 보세요.',
  ],
  [
    '물빛 찻잔',
    'River Cup',
    '청유 도자기',
    '70 ml',
    '입구에서 굽까지 여러 면으로 깎아 만든 찻잔입니다. 잔을 돌릴 때마다 남빛 유약에 닿는 빛이 달라집니다.',
  ],
  [
    '모래 굽 찻잔',
    'Sand Cup',
    '석기',
    '75 ml',
    '넓은 잔 아래 굽을 높여 가볍게 집어 들 수 있는 모양입니다. 부드러운 유백색 바탕에 작은 모래색 점이 남아 있습니다.',
  ],
  [
    '1인 다도 입문 세트',
    'First Pour',
    '1인용',
    '8점',
    '백자 주전자와 찻잔 한 벌, 찻물을 거르고 따를 도구까지. 혼자서 천천히 첫 차를 내릴 수 있는 한 상입니다.',
  ],
];
// All detail pages share the same catalogue, including search and ingredient links.
export const items = [
  ...teas.map(([type, ko, ids, en, copy], i) => {
    const bag = inBags(i),
      unit = bag ? '티백 10개 · 2 g × 10' : type === 3 ? '잎차 · 40 g' : '잎차 · 30 g';
    return {
      i,
      ko,
      en,
      copy,
      ids,
      type,
      bag,
      unit,
      section: 'tea',
      group: collections[type][0],
      list: 'tea/' + paths[type],
      pictures: [(bag ? 'pack' : 'closed') + i, (bag ? 'bag' : 'open') + i],
    };
  }),
  ...wares.map(([ko, en, material, volume, copy], i) => ({
    i,
    ko,
    en,
    copy,
    material,
    volume,
    unit: material + ' · ' + volume,
    section: 'teaware',
    group: wareGroups[wareGroup(i)],
    list: 'teaware/' + warePaths[wareGroup(i)],
    pictures: ['ware' + i],
    kit: i === 12,
  })),
].map((p, key) => ({ ...p, key, path: p.list + '/' + p.i }));
export const packOptions = [
  ['기본 패키지', 'Basic Package'],
  ['보자기 포장', 'Bojagi Wrap'],
  ['쇼핑백 (소)', 'Shopping Bag S'],
  ['쇼핑백 (대)', 'Shopping Bag M'],
];
export const classics = bases.map((b, i) => plants.length + i);
