import { plants, teas, inBags, packOptions } from './catalog.js';
export const icon = (id) => '<svg class="icon" aria-hidden="true"><use href="#' + id + '"/></svg>';
// The catalogue photos contain two objects. Frame only the front sachet
// in the original 638 × 490 coordinate space, including its sealed edge.
export const sachetFrames = {
  pack8: [6, 87, 310, 396],
  pack9: [6, 88, 310, 395],
  pack10: [6, 89, 308, 395],
  pack11: [6, 90, 308, 394],
  pack12: [6, 95, 314, 373],
  pack13: [5, 95, 313, 373],
  pack14: [5, 96, 312, 375],
  pack15: [5, 96, 313, 374],
};
export const img = (id, alt = '', cls = '') => {
  const frame = sachetFrames[id];
  const photo = '<img class="' + (frame ? '' : cls) + '" src="/assets/' + id + '.webp" alt="' + alt + '">';
  if (!frame) return photo;
  const [x, y, w, h] = frame;
  const view =
    '--ratio:' +
    w +
    '/' +
    h +
    ';--w:' +
    63800 / w +
    '%;--h:' +
    49000 / h +
    '%;--x:' +
    (-100 * x) / w +
    '%;--y:' +
    (-100 * y) / h +
    '%';
  return (
    '<span class="pouch ' +
    cls +
    '" style="' +
    view +
    '"><span class="pouch-frame">' +
    photo +
    '</span></span>'
  );
};
export const clean = (str) =>
  String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
export const btn = (act, label, n = 0, cls = 'btn') =>
  '<button type="button" data-act="' +
  act +
  '" data-n="' +
  n +
  '" class="' +
  cls +
  '">' +
  label +
  '</button>';
export function productArt(i, view = 'catalog') {
  const small = view !== 'catalog';
  const bag = inBags(i),
    name = teas[i][1];
  const cls = 'pack' + (small ? ' mini-pack' : '') + (bag ? '' : ' tin-view');
  const cover = img(
    (bag ? 'pack' : 'closed') + i,
    small ? '' : name + (bag ? ' 개별 포장 티백' : ' 틴케이스'),
    'product-photo',
  );
  const reveal = bag ? img('bag' + i, '', 'bag-photo') : img('open' + i, '', 'open-photo');
  const motion =
    view === 'search' || bag
      ? ''
      : '<span class="tin-film" aria-hidden="true">' + img((small ? 'mini' : 'lift') + i) + '</span>';
  return '<span class="' + cls + '">' + cover + reveal + motion + '</span>';
}
// Only the detail gallery and packaging guide use the four-compartment carton.
export function wrapArt(p, n) {
  if (p.bag && n === 0) return img('carton' + p.i, p.ko + ' 기본 티백 상자', 'tea-carton');
  return img('wrap' + n, packOptions[n][0], n === 0 ? 'package-box' : '');
}
export function giftPair(p, n = 0) {
  return (
    '<span class="gift-pair ' +
    (p.bag ? 'boxed-bag' : '') +
    '">' +
    wrapArt(p, n) +
    img(p.pictures[0], p.ko) +
    '</span>'
  );
}
export function stepper(q, k) {
  return (
    '<div class="p-step"><button data-act="less" data-n="' +
    k +
    '" aria-label="수량 줄이기" ' +
    (q === 1 ? 'disabled' : '') +
    '>−</button><output>' +
    q +
    '</output><button data-act="more" data-n="' +
    k +
    '" aria-label="수량 늘리기" ' +
    (q === 99 ? 'disabled' : '') +
    '>+</button></div>'
  );
}
export function blendArt(ids) {
  return (
    '<span class="pick-art">' +
    ids.map((i) => img(i < plants.length ? 'add' + i : 'pinch' + (i - plants.length))).join('') +
    '</span>'
  );
}
