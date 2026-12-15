import test from 'node:test';
import assert from 'node:assert/strict';
import {
  changeRatio,
  recipe,
  toggleIngredient,
  previewNote,
  shortIngredient,
  recommendBlends,
} from '../lib/blend.js';
import { items, ingredients } from '../lib/catalog.js';
test('Products have unique detail paths', () => {
  assert.equal(new Set(items.map((p) => p.path)).size, 33);
});
test('Ingredient changes keep a positive integer blend totaling 100%', () => {
  let r = recipe();
  for (const k of ingredients.keys()) {
    r = toggleIngredient(r, k);
    r = changeRatio(r, k, 98);
    assert.equal(
      Object.values(r.ratios).reduce((s, v) => s + v, 0),
      100,
    );
    assert(Object.values(r.ratios).every((v) => Number.isInteger(v) && v > 0));
  }
  for (const k of ingredients.keys()) r = toggleIngredient(r, k);
  assert.deepEqual(r.ids, []);
  assert.deepEqual(r.ratios, {});
});
test('Recommendations respect inclusions and exclusions', async () => {
  const { picks } = await recommendBlends({ text: '사과는 빼고 배가 들어간 은은한 꽃향의 차' });
  assert.ok(picks.length >= 3);
  for (const pick of picks) {
    const ids = pick.parts.map(([id]) => id);
    assert.ok(ids.includes(9));
    assert.ok(!ids.includes(8));
    assert.equal(
      pick.parts.reduce((sum, [, ratio]) => sum + ratio, 0),
      100,
    );
  }
});
test('Changing percentages changes tasting notes without editing previous ratios', () => {
  const pair = recipe([7, 9], { 7: 35, 9: 65 });
  const next = changeRatio(pair, 7, 75);
  const note = (r) =>
    previewNote(r.ids.map((id) => ({ id, name: shortIngredient(id), ratio: r.ratios[id] })));
  assert.equal(pair.ratios[7], 35);
  assert.equal(next.ratios[9], 25);
  assert.notDeepEqual(note(next).levels, note(pair).levels);
});
