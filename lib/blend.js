import { ingredients, herbs, fruits, classics } from './catalog.js';
// Local fixtures for the recommendation and tasting views. No network or model.
export const blendPicks = [
  {
    name: '배꽃 여운',
    parts: [
      [14, 45],
      [9, 35],
      [7, 20],
    ],
  },
  {
    name: '붉은 정원',
    parts: [
      [10, 40],
      [6, 35],
      [8, 25],
    ],
  },
  {
    name: '쑥빛 노을',
    parts: [
      [5, 45],
      [13, 35],
      [4, 20],
    ],
  },
  {
    name: '매실 이슬',
    parts: [
      [15, 50],
      [12, 30],
      [0, 20],
    ],
  },
  {
    name: '포도 그늘',
    parts: [
      [11, 45],
      [17, 35],
      [4, 20],
    ],
  },
  {
    name: '사과 온기',
    parts: [
      [8, 40],
      [18, 35],
      [1, 25],
    ],
  },
];
// Aroma, finish, then four illustrative sensory intensities in ingredient order.
export const blendPalette = [
  ['풋풋한 깻잎 향', '구수한 풀 향', 15, 12, 72, 29],
  ['덖은 잎 향', '깊은 쌉싸름함', 10, 8, 55, 89],
  ['묵직한 약초 향', '진한 쓴맛', 8, 8, 35, 91],
  ['선명한 당귀 향', '알싸한 여운', 14, 12, 29, 72],
  ['부드러운 잎 향', '담백한 고소함', 27, 7, 68, 16],
  ['포근한 쑥 향', '구수한 여운', 16, 8, 96, 36],
  ['산뜻한 차조기 향', '개운한 허브 향', 11, 32, 17, 25],
  ['은은한 꽃 향', '가벼운 꽃 향', 34, 10, 14, 18],
  ['싱그러운 사과 향', '맑은 산미', 69, 68, 5, 3],
  ['은은한 배 향', '깨끗한 단맛', 84, 19, 8, 2],
  ['달콤한 딸기 향', '새콤한 끝맛', 82, 61, 4, 2],
  ['짙은 포도 향', '과일의 단맛', 80, 47, 5, 7],
  ['상큼한 매실 향', '또렷한 산미', 22, 98, 8, 15],
  ['잘 익은 감 향', '포근한 단맛', 94, 8, 23, 13],
  ['여린 흰 꽃 향', '은은한 단맛', 43, 9, 24, 13],
  ['풋풋한 녹차 향', '맑은 쌉싸름함', 19, 8, 43, 54],
  ['볶은 곡물 향', '구수한 여운', 27, 11, 74, 24],
  ['그윽한 구운 향', '부드러운 고소함', 32, 13, 85, 24],
  ['깊은 홍차 향', '기분 좋은 떫은맛', 23, 23, 41, 65],
  ['묵직한 흙내음', '깊은 여운', 11, 7, 75, 61],
];
export const meterNames = ['단맛', '산미', '구수함', '쌉싸름함'];
export const shortIngredient = (i) =>
  ingredients[i][0]
    .replace(/^(추부 |바리실 |신정)/, '')
    .replace('추부포도', '포도')
    .replace('청차(우롱차)', '우롱차');
// Demo adapter. Replace this function with a call to the recommendation service.
export function recommendBlends({ text }) {
  const q = text.normalize('NFC').replace(/\s+/g, '');
  const wants = [],
    avoid = new Set(),
    tags = [],
    preferences = [],
    boost = ingredients.map(() => 0);
  function denied(match) {
    const after = q.slice(match.index + match[0].length);
    return /^(?:(?:와|과|랑|하고|,)(?:사과|배|쑥|구절초|매실|포도|딸기|감|녹차|홍차|당귀잎?|깻잎|오가피잎?|뽕잎|두충잎?))*(?:은|는|이|가|을|를|도|만)?(?:빼|뺀|제외|말고|싫|없이|없는|넣지|안넣|피하|피해|알레르기)/.test(
      after,
    );
  }
  const names = [
    /깻잎|들깻잎/,
    /두충잎?/,
    /오가피잎?/,
    /당귀잎?/,
    /뽕잎/,
    /쑥/,
    /차조기/,
    /구절초/,
    /사과/,
    /배(?!합|분|율|고|가아|탈|부|려)/,
    /딸기/,
    /포도/,
    /매실/,
    /(?<![부식질색향촉계영효안])감(?!기|사|미|소|귤|각|정|칠|성)/,
    /백차/,
    /녹차/,
    /황차/,
    /우롱(?:차)?|청차/,
    /홍차/,
    /흑차/,
  ];
  names.forEach((pattern, id) => {
    const hit = q.match(pattern);
    if (!hit) return;
    if (denied(hit)) avoid.add(id);
    else wants.push(id);
  });
  wants.sort((a, b) => q.search(names[a]) - q.search(names[b]));
  function group(re, ids, tag, weight) {
    const hit = q.match(re);
    if (!hit) return;
    if (denied(hit)) ids.forEach((id) => avoid.add(id));
    else {
      tags.push(tag);
      preferences.push(ids);
      ids.forEach((id) => (boost[id] += weight));
    }
  }
  group(/과일|과실/, fruits, '과일 향', 2.8);
  group(/꽃향|꽃차|플로럴|꽃/, [7, 14], '꽃 향', 6);
  group(/약초|허브/, herbs, '허브 향', 4);
  group(/찻잎|기본차/, classics, '찻잎', 5);
  if (
    /디카페|무카페|노카페|잠들|자기전|잠자기|저녁|밤에|카페인(?:이|은|을)?(?:없|빼|제외|싫|안|부담|못|피|적|낮|줄)/.test(
      q,
    )
  ) {
    classics.forEach((id) => avoid.add(id));
  }
  function flavor(pattern, yes, no, score) {
    const hit = q.match(pattern);
    if (!hit) return;
    const suffix = q.slice(hit.index + hit[0].length);
    const low =
      denied(hit) ||
      /^(?:은|는|이|가)?(?:안|좋아하지않|별로)/.test(suffix) ||
      /^(?:은|는|이|가|을|를|게|지|한|맛|한맛|운맛|맛이|함|고)?(?:않|적|낮|약|덜|줄|없|싫|강하지않)/.test(
        suffix,
      ) ||
      /(?:안|덜)$/.test(q.slice(0, hit.index));
    tags.push(low ? no : yes);
    blendPalette.forEach(([, , s, a, r, b], id) => (boost[id] += ((low ? -1 : 1) * score(s, a, r, b)) / 20));
  }
  flavor(
    /달콤한?맛?|달달한?맛?|단맛|달지|달게|달았|달큰|달다|달고|단차|달진|달면|달짝|달아요/,
    '달콤하게',
    '단맛은 가볍게',
    (s) => s,
  );
  flavor(
    /산미|새콤|상큼|상쾌|상콤|신맛|시지|시큼|새로운기분|산뜻|시원|청량|개운|기분전환|아이스/,
    '산뜻하게',
    '산미는 가볍게',
    (_, a) => a,
  );
  flavor(/구수|고소|볶은|따뜻|포근|따듯|온기/, '구수하게', '구수함은 가볍게', (_, a, r) => r);
  flavor(
    /쌉싸름한?맛?|쌉쌀한?맛?|쓴맛|쓰지|쓰다|떫은맛|진한|묵직|씁쓸|진하/,
    '깊고 쌉싸름하게',
    '쓴맛은 가볍게',
    (_, a, r, b) => b,
  );
  flavor(
    /부드|은은|편안|담백|가벼|가볍|순한|릴랙스|휴식|차분|잔잔|편하게/,
    '부드럽게',
    '또렷하게',
    (s, a, r, b) => 70 - b - a * 0.65,
  );
  const excluded = [...avoid]
    .filter((i) => !classics.includes(i) || !classics.every((k) => avoid.has(k)))
    .map(shortIngredient);
  if (classics.every((k) => avoid.has(k))) excluded.push('기본 찻잎');
  if (!wants.length && !tags.length && !avoid.size)
    return {
      message: '아직 알아보지 못한 취향이에요. ‘딸기와 녹차’처럼 재료를 적거나 아래 예시를 골라보세요.',
      picks: [],
    };
  if (wants.some((i) => avoid.has(i)) || wants.length > 3)
    return { message: '같이 넣을 재료를 세 가지까지 적고, 뺄 재료와 겹치지 않게 알려주세요.', picks: [] };
  // Choose complementary combinations, keeping named ingredients in every option.
  const available = ingredients.map((_, i) => i).filter((i) => !avoid.has(i) && !wants.includes(i));
  const score = (i) => boost[i] + ([7, 4, 9, 8, 14, 0].includes(i) ? 0.35 : 0);
  available.sort((a, b) => score(b) - score(a));
  const picks = [],
    seen = new Set();
  const variants =
    wants.length === 3
      ? [
          [0, 1, 2],
          [1, 2, 0],
          [2, 0, 1],
          [0, 2, 1],
          [2, 1, 0],
          [1, 0, 2],
        ]
      : [
          [0, 1, 2],
          [1, 3, 0],
          [2, 0, 4],
          [3, 2, 1],
          [4, 1, 3],
          [5, 2, 0],
          [6, 3, 1],
          [7, 1, 0],
          [8, 0, 3],
          [9, 1, 2],
          [10, 3, 0],
        ];
  for (const order of variants) {
    if (picks.length === 6) break;
    const ids = wants.length === 3 ? order.map((i) => wants[i]) : [...wants];
    // Prioritize the requested families even when cycling through alternatives.
    const ranked = [...new Set([...order.map((n) => available[n]), ...available])].filter(Number.isInteger);
    for (const group of preferences) {
      if (ids.some((id) => group.includes(id)) || ids.length === 3) continue;
      const member = ranked.find((id) => group.includes(id));
      if (member !== undefined) ids.push(member);
    }
    for (const id of ranked) {
      if (ids.length === 3) break;
      if (!ids.includes(id)) ids.push(id);
    }
    if (ids.length !== 3) continue;
    const key = (wants.length === 3 ? ids : ids.slice().sort()).join(',');
    if (seen.has(key)) continue;
    seen.add(key);
    const accent = ids.find((id) => !picks.some((p) => p.name === blendPalette[id][0]));
    const ratios = [
      [50, 30, 20],
      [45, 35, 20],
      [40, 35, 25],
    ][picks.length % 3];
    picks.push({
      name: accent === undefined ? blendPalette[ids[0]][1] : blendPalette[accent][0],
      parts: ids.map((i, j) => [i, ratios[j]]),
    });
  }
  if (picks.length > 3 && picks.length < 6) picks.length = 3;
  const recap = [
    wants.length ? wants.map(shortIngredient).join('·') + ' 포함' : '',
    ...tags,
    excluded.length ? excluded.join('·') + ' 제외' : '',
  ].filter(Boolean);
  return {
    message: picks.length
      ? '반영한 취향　' + recap.join('  /  ')
      : '남은 재료가 부족해요. 제외할 재료를 줄여보세요.',
    picks,
  };
}
export function previewNote(parts) {
  const sorted = [...parts].sort((a, b) => b.ratio - a.ratio);
  const lead = sorted[0],
    second = sorted[1],
    top = blendPalette[lead.id],
    next = second && blendPalette[second.id];
  const levels = meterNames.map((_, j) =>
    Math.round(parts.reduce((sum, p) => sum + p.ratio * blendPalette[p.id][j + 2], 0) / 100),
  );
  const intro = lead.name + ' ' + lead.ratio + '%';
  let copy;
  const subject = (word) => word + ((word.charCodeAt(word.length - 1) - 44032) % 28 ? '이' : '가');
  if (second) {
    const third = sorted[2];
    const base =
      lead.ratio === second.ratio
        ? lead.name + ' · ' + second.name + ' 비율이 각각 ' + lead.ratio + '%예요. '
        : subject(lead.name) + ' ' + lead.ratio + '%로 가장 많아요. ';
    copy =
      base +
      (third && third.ratio >= 10
        ? second.name +
          '의 ' +
          next[1] +
          ' 뒤로 ' +
          third.name +
          '의 ' +
          subject(blendPalette[third.id][0]) +
          ' 남아요.'
        : subject(top[0]) +
          ' 먼저 퍼지고 ' +
          second.name +
          '의 ' +
          subject(next[1]) +
          (second.ratio < 15 ? ' 살짝' : ' 부드럽게') +
          ' 이어져요.');
  } else copy = subject(top[0]) + ' 먼저 느껴지고, ' + subject(top[1]) + ' 입안에 남아요.';
  const moment =
    levels[1] >= 40
      ? ['기분 전환', '산뜻한 한 모금으로 오후의 분위기를 바꾸고 싶을 때']
      : levels[2] >= 42
        ? ['편안한 휴식', '구수한 향을 천천히 즐기며 잠시 쉬고 싶을 때']
        : levels[3] >= 45
          ? ['차분한 집중', '책을 읽으며 깊은 맛에 집중하고 싶을 때']
          : ['여유로운 차 한 잔', '은은한 향을 음미하며 나만의 시간을 보내고 싶을 때'];
  return { title: top[0] + ' · ' + (second ? next[1] : top[1]), copy, levels, moment, primary: intro };
}
export function divide(ids, total, weights = {}) {
  if (!ids.length) return {};
  const sum = ids.reduce((a, k) => a + (weights[k] || 1), 0);
  const free = total - ids.length;
  const shares = ids.map((k) => ({ k, v: (free * (weights[k] || 1)) / sum }));
  const result = Object.fromEntries(shares.map(({ k, v }) => [k, Math.floor(v) + 1]));
  let rest = total - Object.values(result).reduce((a, b) => a + b, 0);
  shares
    .sort((a, b) => (b.v % 1) - (a.v % 1))
    .slice(0, rest)
    .forEach(({ k }) => result[k]++);
  return result;
}
export function recipeText(ids, percent) {
  const values = percent || divide(ids, 100);
  return ids.map((k) => ingredients[k][0] + ' ' + values[k] + '%').join(' · ');
}

export function recipe(ids = [], ratios) {
  return { ids, ratios: ratios || divide(ids, 100), adjusted: ratios ? [...ids] : [] };
}
export function toggleIngredient({ ids: selection, ratios, adjusted }, i) {
  const mix = ratios;
  const had = selection.includes(i);
  const ids = had ? selection.filter((k) => k !== i) : selection.concat(i);

  let values;
  if (!adjusted.length) values = divide(ids, 100);
  else if (had) values = divide(ids, 100, mix);
  else {
    const part = Math.round(100 / ids.length);
    values = { ...divide(selection, 100 - part, mix), [i]: part };
  }
  return { ids, ratios: values, adjusted: adjusted.filter((k) => ids.includes(k)) };
}
export function changeRatio({ ids: selection, ratios, adjusted }, k, amount) {
  if (!selection.includes(k) || selection.length === 1 || !Number.isFinite(amount))
    return { ids: selection, ratios, adjusted };
  const value = Math.min(101 - selection.length, Math.max(1, Math.round(amount)));
  const fixed = adjusted
    .filter((j) => j !== k && selection.includes(j))
    .slice(0, Math.max(0, selection.length - 2));
  const rest = selection.filter((j) => j !== k && !fixed.includes(j));
  const result = { [k]: value };
  let left = 100 - value;
  fixed.forEach((j, n) => {
    result[j] = Math.min(ratios[j], left - rest.length - fixed.length + n + 1);
    left -= result[j];
  });
  const pool = rest.reduce((s, j) => s + ratios[j], 0);
  Object.assign(
    result,
    pool === left ? Object.fromEntries(rest.map((j) => [j, ratios[j]])) : divide(rest, left, ratios),
  );

  return { ids: selection, ratios: result, adjusted: [k, ...adjusted.filter((id) => id !== k)] };
}
