import { plants, blendNames, wares, packOptions } from './catalog.js';
import { btn, img, icon, wrapArt } from './markup.js';
import { leafPhotos } from './credits.js';
const setParts = [
  ['백자 주전자', '1점'],
  ['숙우', '1점'],
  ['찻잔', '1점'],
  ['잔받침', '1점'],
  ['차 거름망', '1점'],
  ['나무 차시', '1점'],
  ['호두나무 차판', '1점'],
  ['리넨 차포', '1장'],
];
const firstPourSteps = [
  '차판에 차포와 다구를 놓고 따뜻한 물로 주전자와 잔을 데운 뒤 물을 비웁니다.',
  '차시로 찻잎을 덜어 주전자에 넣고, 고른 차의 안내에 맞춰 물을 붓고 우립니다.',
  '숙우 위에 거름망을 올려 찻물을 모두 걸러낸 뒤 찻잔에 조금씩 따릅니다.',
];
// Sensory concepts for the GEUM demo, on a five-point scale.
// Color, aroma and taste are bilingual. Taste axes run clockwise from sweetness.
const profiles = [
  [
    '연두빛 노랑',
    'Pale Gold',
    '#c7a833',
    '깻잎 · 풀잎',
    'Perilla, Grass',
    '산뜻함 · 구수함',
    'Fresh, Toasty',
    [2, 5, 1, 1, 2],
    [2, 1, 2, 1, 5, 3],
    '갓 따낸 깻잎을 손끝으로 비볐을 때의 향이 먼저 납니다. 한 모금 머금으면 덖은 잎의 고소한 맛이 천천히 올라옵니다.',
    'Bright perilla opens into a soft, toasted finish.',
  ],
  [
    '짙은 금빛',
    'Deep Gold',
    '#aa651a',
    '나무 · 마른 잎',
    'Wood, Dry Leaf',
    '쌉싸름함 · 깊은 맛',
    'Bittersweet, Full',
    [5, 2, 1, 1, 2],
    [2, 1, 5, 4, 2, 4],
    '짙게 우러난 첫 잔에는 나무 껍질을 닮은 향이 돕니다. 차가 조금 식으면 쌉싸름한 맛 사이로 은근한 단맛이 드러납니다.',
    'Dry wood and a firm bitterness give way to a gentle sweetness.',
  ],
  [
    '호박빛',
    'Amber',
    '#995116',
    '약초 · 숲',
    'Herbs, Woods',
    '묵직함 · 쌉싸름함',
    'Rich, Bitter',
    [5, 3, 1, 1, 1],
    [1, 1, 5, 4, 3, 4],
    '마른 약초와 숲을 닮은 향이 잔을 채웁니다. 혀에 닿는 질감이 묵직하고 삼킨 뒤에도 진한 잎 향이 오래 머뭅니다.',
    'A woodland aroma carries through a full, lingering cup.',
  ],
  [
    '꿀빛',
    'Honey',
    '#c97c23',
    '당귀 · 향신료',
    'Angelica, Spice',
    '알싸함 · 은은한 단맛',
    'Spiced, Sweet',
    [4, 3, 2, 1, 3],
    [3, 1, 4, 3, 3, 3],
    '당귀잎 특유의 알싸한 향이 따뜻한 김을 따라 올라옵니다. 입안에 남는 단맛이 강한 첫 향을 부드럽게 마무리합니다.',
    'A warm, spicy lift softens into a delicate sweet finish.',
  ],
  [
    '맑은 노랑',
    'Straw Gold',
    '#c7ac49',
    '어린잎 · 곡물',
    'Leaf, Grain',
    '담백함 · 부드러움',
    'Mellow, Smooth',
    [3, 4, 1, 1, 3],
    [3, 1, 2, 1, 4, 4],
    '맑은 찻물에서 어린잎과 곡물의 향이 가볍게 피어납니다. 식사 사이에 마시기 좋은 담백한 맛입니다.',
    'Tender leaves and grain lend a mellow, rounded texture.',
  ],
  [
    '황록빛',
    'Olive Gold',
    '#998426',
    '쑥 · 볶은 곡물',
    'Mugwort, Grain',
    '구수함 · 은근한 쓴맛',
    'Roasted, Earthy',
    [5, 3, 1, 1, 3],
    [3, 1, 4, 3, 3, 4],
    '따뜻한 쑥떡을 떠올리게 하는 향이 납니다. 첫 모금은 구수하고 끝에 남는 가벼운 쓴맛이 입안을 정돈합니다.',
    'A roasted grain aroma meets the gentle bitterness of mugwort.',
  ],
  [
    '붉은 자줏빛',
    'Garnet',
    '#9a3048',
    '차조기 · 허브',
    'Shiso, Herbs',
    '산뜻함 · 알싸함',
    'Lively, Crisp',
    [3, 5, 2, 2, 1],
    [1, 3, 3, 2, 5, 2],
    '차조기잎을 펼치면 허브 향이 선명하게 번집니다. 가벼운 산미와 알싸한 맛이 교차해 뒷맛이 산뜻합니다.',
    'Red shiso brings a vivid herbal lift and a lightly tart finish.',
  ],
  [
    '옅은 금빛',
    'Light Gold',
    '#deb94d',
    '들국화 · 꿀',
    'Wildflower, Honey',
    '맑은 단맛 · 부드러움',
    'Delicate, Sweet',
    [1, 3, 5, 1, 4],
    [4, 1, 2, 1, 4, 2],
    '따뜻한 물에서 꽃잎이 펴질수록 들국화 향이 짙어집니다. 마지막 모금에는 꿀을 닮은 단맛이 살짝 남습니다.',
    'Wild chrysanthemum slowly opens with a trace of honey.',
  ],
  [
    '붉은 금빛',
    'Red Gold',
    '#c57528',
    '사과 껍질 · 나무',
    'Apple, Wood',
    '산미 · 쌉싸름함',
    'Tangy, Bittersweet',
    [4, 2, 1, 5, 3],
    [3, 4, 4, 3, 4, 2],
    '바리실 사과 껍질의 향이 첫 모금을 이끕니다. 두충잎의 쌉싸름한 맛은 뒤로 갈수록 깊어집니다.',
    'Crisp apple peel leads into a woody eucommia finish.',
  ],
  [
    '샛노란 금빛',
    'Golden Yellow',
    '#ddb53a',
    '배 · 들꽃',
    'Pear, Blossom',
    '맑은 단맛 · 산뜻함',
    'Sweet, Clean',
    [1, 3, 5, 4, 4],
    [4, 2, 2, 1, 5, 2],
    '잘 익은 배를 한입 베어 문 듯 맑고 달콤합니다. 구절초의 잔잔한 꽃 향이 배의 단맛 위에 포개집니다.',
    'Ripe pear sweetness carries a soft wildflower perfume.',
  ],
  [
    '장밋빛',
    'Rose',
    '#ba4c58',
    '매실 · 차조기',
    'Plum, Shiso',
    '새콤함 · 청량함',
    'Tart, Bright',
    [2, 5, 2, 5, 2],
    [2, 5, 3, 1, 5, 2],
    '입에 닿자마자 매실의 신맛이 느껴지고 뒤이어 차조기 향이 올라옵니다. 살짝 식혀 마시면 두 향의 차이가 또렷해집니다.',
    'Tangy green plum and fragrant shiso leave the palate refreshed.',
  ],
  [
    '붉은 호박빛',
    'Red Amber',
    '#a64d32',
    '포도 · 어린잎',
    'Grape, Leaf',
    '달콤함 · 둥근 맛',
    'Sweet, Rounded',
    [2, 3, 2, 5, 4],
    [4, 3, 3, 1, 4, 3],
    '포도의 농익은 향이 부드러운 뽕잎 차에 스며듭니다. 끝에는 담백한 잎 맛이 남아 다음 모금이 가볍습니다.',
    'Ripe grapes soften against a smooth mulberry leaf base.',
  ],
  [
    '짙은 꿀빛',
    'Dark Honey',
    '#af5c18',
    '곶감 · 쑥',
    'Persimmon, Mugwort',
    '진한 단맛 · 구수함',
    'Sweet, Roasted',
    [4, 2, 1, 3, 5],
    [5, 1, 5, 2, 2, 4],
    '말린 감의 농밀한 단맛이 천천히 풀립니다. 뒤이어 덖은 쑥의 구수한 향이 긴 여운을 만듭니다.',
    'Dried persimmon gives a deep sweetness to toasted mugwort.',
  ],
  [
    '살구빛',
    'Apricot',
    '#d97946',
    '딸기 · 깻잎',
    'Berry, Perilla',
    '새콤달콤함 · 산뜻함',
    'Juicy, Fresh',
    [1, 5, 3, 5, 4],
    [4, 4, 2, 1, 5, 2],
    '딸기의 향긋한 단맛으로 시작해 깻잎의 푸른 향으로 끝납니다. 따뜻할 때와 식었을 때의 향을 비교해 보세요.',
    'Strawberry sweetness gives way to the green scent of perilla.',
  ],
  [
    '연둣빛',
    'Pale Green',
    '#a7a435',
    '풋매실 · 깻잎',
    'Plum, Perilla',
    '선명한 산미 · 개운함',
    'Tart, Clean',
    [2, 5, 1, 4, 2],
    [2, 5, 2, 2, 5, 2],
    '풋매실의 날렵한 산미와 갓 딴 잎의 향을 한 잔에 담았습니다. 어느 향이 더 오래 남는지 다회에서 들려주세요.',
    'Green plum and perilla meet in a bright experimental blend.',
  ],
  [
    '황금빛',
    'Golden',
    '#c18320',
    '신정배 · 당귀',
    'Pear, Angelica',
    '부드러운 단맛 · 알싸함',
    'Mellow, Spiced',
    [4, 2, 2, 4, 4],
    [4, 2, 3, 2, 3, 3],
    '첫 향은 당귀잎이 선명하고 첫맛은 신정배가 부드럽습니다. 차가 식을수록 달라지는 두 원료의 균형을 살펴보세요.',
    'Gentle pear balances angelica’s distinctive spicy aroma.',
  ],
  [
    '복숭앗빛',
    'Peach',
    '#e28a57',
    '딸기 · 사과',
    'Berry, Apple',
    '산뜻한 단맛 · 산미',
    'Sweet, Tangy',
    [1, 4, 3, 5, 4],
    [4, 4, 2, 1, 5, 2],
    '봄 딸기의 향을 따라 바리실 사과의 새콤한 맛이 번집니다. 마지막에는 깻잎이 가볍게 스쳐 갑니다.',
    'Spring berries, crisp apple and a fresh green finish.',
  ],
  [
    '맑은 호박빛',
    'Light Amber',
    '#c67b24',
    '포도 · 풋매실',
    'Grape, Green Plum',
    '새콤함 · 청량함',
    'Tart, Refreshing',
    [2, 5, 1, 5, 3],
    [3, 5, 3, 1, 5, 2],
    '포도의 달큰한 향에 매실의 산미가 더해져 첫맛이 또렷합니다. 잔을 내려놓은 뒤에도 깻잎의 싱그러운 향이 남습니다.',
    'Summer grapes and tart green plums meet a cool perilla finish.',
  ],
  [
    '구릿빛',
    'Copper',
    '#ac5621',
    '사과 · 배 · 나무',
    'Orchard, Wood',
    '은근한 단맛 · 깊은 맛',
    'Mellow, Full',
    [4, 2, 2, 5, 4],
    [4, 3, 4, 3, 3, 3],
    '가을 과수원의 향을 떠올리며 얇게 말린 사과와 배를 담았습니다. 천천히 우러나는 두충잎이 단맛에 깊이를 더합니다.',
    'Autumn orchard fruit settles into the depth of eucommia leaf.',
  ],
  [
    '짙은 호박빛',
    'Dark Amber',
    '#94401e',
    '곶감 · 구운 배',
    'Persimmon, Pear',
    '포근한 단맛 · 구수함',
    'Sweet, Toasty',
    [4, 1, 1, 4, 5],
    [5, 1, 5, 2, 2, 4],
    '말린 감과 신정배가 따뜻한 물에서 달콤한 향을 냅니다. 덖은 두충잎의 맛은 잔이 비어 갈수록 깊어집니다.',
    'Dried persimmon and pear round out the toasted winter blend.',
  ],
];
export function packagingSection(p) {
  return `<section class="pack-service"><h3>Package Service</h3><p>보자기와 쇼핑백은 상품 상단의 ‘추가 옵션’에서 선택할 수 있습니다.</p>
 <div class="wrap-grid">${packOptions.map(([ko, en], k) => `<figure class="pack-example"><span class="wrap-caption">${k ? 'Optional' : 'Basic'}</span>${wrapArt(p, k)}<figcaption>${ko}<small lang="en">${en}</small></figcaption></figure>`).join('')}</div>
 <div class="brand-end"><span class="wordmark">GEUM</span><small>GEUMSAN · KOREA</small></div>
 ${p.section === 'tea' ? `<div class="fine-print">기획 산지　충청남도 금산군 <br>소비기한　제품별 포장 표기 참고<br>보관 방법　직사광선과 습기를 피해 서늘한 곳에 밀봉 보관<br><br><span lang="en">Geumsan, Korea<br>Refer to the date on the package.<br>Store sealed in a cool, dry place away from sunlight.</span></div>` : ''}
 </section>`;
}

const aromas = [
  ['Orthodox', '마른 향'],
  ['Fresh', '풀 향'],
  ['Flowery', '꽃 향'],
  ['Fruity', '과일 향'],
  ['Sweet', '달콤한 향'],
];
const tastes = [
  ['Sweetness', '단맛'],
  ['Sourness', '신맛'],
  ['Density', '농도'],
  ['Bitter', '쓴맛'],
  ['Refresh', '개운한 맛'],
  ['Umami', '감칠맛'],
];
function radar(scores) {
  const point = (i, len) => {
    const a = ((i - 2) * Math.PI) / 3;
    return [210 + len * Math.cos(a), 159 + len * Math.sin(a)];
  };
  const poly = (vals) => vals.map((s, i) => point(i, 21 * s).join(',')).join(' ');
  const text = tastes.map(([, ko], i) => ko + ' ' + scores[i] + '점').join(', ');
  return `<svg class="taste-graph" viewBox="0 0 420 318" role="img" aria-label="맛의 강도, 5점 기준. ${text}">
 <g fill="none" stroke="currentColor" stroke-opacity=".24" stroke-width=".85">
 ${[1, 2, 3, 4, 5].map((s) => `<polygon points="${poly(scores.map(() => s))}"/>`).join('')}
 ${scores.map((_, i) => `<path d="M210 159 L${point(i, 105).join(' ')}"/>`).join('')}</g>
 <polygon class="flavor-area" points="${poly(scores)}"/>
 ${scores
   .map((s, i) => {
     const [x, y] = point(i, 148);
     return `<g text-anchor="middle" transform="translate(${x},${y})"><title>${tastes[i][1]} ${s}/5</title><text y="-3">${tastes[i][0]}</text><text y="16">${tastes[i][1]}</text></g>`;
   })
   .join('')}
 <circle cx="210" cy="159" r="2"/></svg>`;
}
function aromaGraph(scores) {
  return `<div class="aroma-graph">${aromas.map(([en, ko], i) => `<div class="scent" title="${ko} ${scores[i]}/5"><div>${en}<small>${ko}</small></div><div class="scent-axis" role="meter" aria-label="${ko}" aria-valuemin="0" aria-valuemax="5" aria-valuenow="${scores[i]}"><i style="width:${scores[i] * 20}%"></i></div></div>`).join('')}</div>`;
}
const sectionLabel = (en, ko) => `<h3>${en}<small>${ko}</small></h3>`;
const dualLabel = (en, ko) => `<strong>${en}</strong><small>${ko}</small>`;
const intros = [
  [
    'Single Origin',
    '싱글 오리진',
    '잎 한 장, 꽃 한 송이에도 서로 다른 향이 있습니다. 금산에서 만나는 여덟 가지 약초와 꽃을 한 가지씩 우려 각 원료의 첫 향부터 끝맛까지 느껴 보세요.',
    'Eight leaves and blossoms from Geumsan, each steeped on its own. Follow a single ingredient from the first breath of steam to the last sip.',
  ],
  [
    'Blending Tea',
    '블렌딩 티',
    '약초에 과일을 더하면 처음에 느껴지는 향과 입안에 남는 맛이 달라집니다. 사과의 산미, 배의 단맛, 깻잎의 풀 향을 한 잔씩 다르게 조합했습니다.',
    'Our blends bring together orchard fruit and local herbs. Each pairing balances the brightness of fruit with the lingering character of a leaf or flower.',
  ],
  [
    'Tea Lab',
    '티 랩',
    '티 랩에서는 금산 다회에 모인 사람들과 새 차를 만듭니다. 두 잔을 나란히 두고 첫 향과 뒷맛을 비교해 다음 차의 원료와 비율을 정합니다.',
    'A tea in progress, shaped at our gatherings. We taste two infusions side by side and use the notes to refine the next blend.',
  ],
  [
    'Seasonal Edition',
    '시즌 한정 차',
    '봄 딸기부터 겨울의 말린 감까지, 금산의 계절을 따라 네 가지 차를 선보입니다. 제철 과일의 향에 깻잎과 두충잎이 어떻게 어울리는지 만나 보세요.',
    'From spring strawberries to dried persimmons in winter, our four seasonal blends pair local fruit with perilla or eucommia leaves.',
  ],
];
export function teaStory(p) {
  const { i, ids, bag, type } = p;
  const [color, enColor, hue, aroma, enAroma, taste, enTaste, scentValues, tasteValues, korean, english] =
    profiles[i];
  const [series, koSeries, intro, enIntro] = intros[type];
  const minute = [3, 4, 4, 3, 3, 3, 3, 3, 4, 3, 3, 4, 4, 3, 3, 4, 3, 3, 4, 4][i];
  const degree = minute === 4 ? 95 : 90;
  const dose = bag ? '1 tea bag' : '2 g';
  const heroIds = [0, 1, 2, 5, 6, 7];
  const leaves = heroIds.map((j) => img('leaf' + j, leafPhotos[j].subject + ' 질감 참고 사진')).join('');
  const colors = [
    '#76929b',
    '#839244',
    '#9581a1',
    '#af5964',
    '#be9246',
    '#7e9562',
    '#a65b75',
    '#c4a13f',
    '#c18d44',
    '#bbab41',
    '#bb6277',
    '#93557a',
    '#b97738',
    '#c67464',
    '#7c963a',
    '#9d824a',
    '#cc7779',
    '#428880',
    '#bd8a37',
    '#a74657',
  ];
  const trio = [
    ['Color', '수색', enColor, color],
    ['Aroma', '향', enAroma, aroma],
    ['Taste', '맛', enTaste, taste],
  ];
  const ingredientCards = ids
    .map((k) =>
      btn(
        'ingredient',
        img('plant' + k, plants[k][0]) + '<span>' + plants[k][0] + ' ' + icon('next') + '</span>',
        k,
        'p-plant',
      ),
    )
    .join('');
  const guide = [
    ['teapot', dose + ' / 200 ml', '차와 물'],
    ['temperature', degree + '°C', '물 온도'],
    ['timer', minute + ' min', '우림 시간'],
  ];
  return `<div class="tea-editorial" style="--accent:${colors[i]};--liquor:${hue}">
 <section class="series-intro">${sectionLabel('GEUM’s ' + series, '금의 ' + koSeries)}<p>${intro}</p><p lang="en">${enIntro}</p>
 <div class="leaf-gallery">${leaves}</div><small>말린 찻잎과 꽃의 질감 예시</small></section>
 <section class="variety">${sectionLabel(p.en, p.ko)}
 <div class="story-emblem">${icon('botanical')}</div>
 ${img(p.pictures[0], p.ko + ' 포장', 'story-pack')}
 ${bag ? img(p.pictures[1], p.ko + ' 티백', 'loose-sample sachet-shot') : img('leaf' + i, leafPhotos[i].subject + ' 질감 예시', 'loose-sample')}
 <div class="ingredient-line">${dualLabel(ids.map((k) => plants[k][1]).join(' · '), '[ ' + blendNames(ids) + ' ]')}</div>
 <p>${korean}</p><p lang="en">${english}</p></section>
 <section class="tasting" id="tasting">${sectionLabel('Tasting Note', '테이스팅 노트')}
 <div class="note-box">${trio.map(([en, ko, e, k]) => `<div>${dualLabel(en, ko)}<i></i>${dualLabel(e, k)}</div>`).join('')}</div>
 <div class="infusion">${dualLabel('Color', '수색')}<div class="liquor" role="img" aria-label="${color} 찻물 예시"><img src="/assets/bowl.webp" alt=""><span></span></div></div>
 <div class="sensory"><div>${dualLabel('Aroma', '향')}${aromaGraph(scentValues)}</div><div>${dualLabel('Taste', '맛')}${radar(tasteValues)}</div></div>
 <small class="sensory-note">예상 향미를 5단계로 표현한 시안입니다. 실제 시음 결과와 다를 수 있습니다.</small></section>
 <section class="drink">${sectionLabel('Drinking Method', '마시는 방법')}
 <div class="brew-panel"><h4>${bag ? 'Tea Bag' : 'Tincase'}</h4><div class="brew-items">${guide.map(([ic, label, alt]) => `<div>${icon(ic)}<strong>${label}</strong><small>${alt}</small></div>`).join('')}</div></div>
 <p>따뜻한 물로 ${bag ? '컵을' : '다관과 찻잔을'} 데운 후 물을 비웁니다. <br>${bag ? '티백 1개를 컵에 넣고' : '찻잎 2g을 다관에 담고'} ${degree}°C의 물 200ml를 부어 ${minute}분간 우립니다. <br>${bag ? '티백을 가볍게 들어 올려 꺼낸 뒤' : '거름망을 받쳐 찻잎을 걸러낸 뒤'} 찻잔에 따라 향을 느껴 보세요.</p>
 <p lang="en">Warm the cup with hot water and empty it. Steep ${bag ? 'one tea bag' : '2 g of loose tea'} in 200 ml of water at ${degree}°C for ${minute} minutes. ${bag ? 'Remove the tea bag' : 'Strain the leaves'} and serve.</p>
 </section>
 <section class="tea-ingredients">${sectionLabel('Ingredients', '금산의 원료')}<div class="story-images">${ingredientCards}</div>
 ${btn('useTea', '이 구성으로 차 만들기 ↗', i, 'textlink')}${p.type === 2 ? btn('lab', '시음 다회 보기 ↗', 0, 'textlink') : ''}</section>
 </div>`;
}

export function wareStory(p) {
  if (p.kit)
    return (
      '<div class="p-story kit-story"><div><h3 class="display">For One</h3><p>1인용 다구 8점</p><ul class="inventory">' +
      setParts.map(([name, num]) => '<li><span>' + name + '</span><span>' + num + '</span></li>').join('') +
      '</ul></div><div><h3 class="display">First Pour</h3><p>첫 차를 우리는 순서</p><ol class="pour-steps">' +
      firstPourSteps.map((s) => '<li>' + s + '</li>').join('') +
      '</ol><small>물과 찻잎은 별도로 준비해 주세요.</small><br>' +
      btn('browseTea', '함께 마실 차 고르기 ↗', 0, 'textlink') +
      '</div></div>'
    );
  const other = (p.i + 6) % 12;
  return (
    '<div class="p-story"><div class="p-text"><h3 class="display">Care Guide</h3><p>' +
    p.ko +
    ' · ' +
    p.material +
    ' · ' +
    p.volume +
    '</p><p>사용 후에는 미지근한 물로 헹구고 부드러운 천으로 물기를 닦아 주세요. ' +
    (p.i < 6
      ? '뚜껑은 분리해 주전자 안쪽까지 충분히 말려 주세요.'
      : '잔끼리 부딪히지 않도록 간격을 두어 보관해 주세요.') +
    '</p></div>' +
    btn(
      'wareInfo',
      img('ware' + other) + '<span>함께 쓰는 다구　' + wares[other][0] + ' ↗</span>',
      other,
      'p-match',
    ) +
    '</div>'
  );
}
