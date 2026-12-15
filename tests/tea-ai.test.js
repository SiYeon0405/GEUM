import test from 'node:test';
import assert from 'node:assert/strict';
import { blendLevels, createPrompt, parseResult } from '../lib/tea-ai.js';
import { POST } from '../app/api/tea-ai/route.js';

const pick = (name, ...parts) => ({
  name,
  parts: parts.map(([ingredient, ratio]) => ({ ingredient, ratio })),
});
const answer = (picks, conditions = {}) =>
  JSON.stringify({ required: [], excluded: [], message: '골라 봤어요.', picks, ...conditions });
const good = answer([pick('배꽃 여운', ['배', 60], ['구절초', 40])]);
const note = JSON.stringify({
  title: '맑은 여운',
  copy: '배 향이 먼저 퍼질 거예요.',
  levels: { 단맛: 67, 산미: 16, 구수함: 10, 쌉싸름함: 8 },
  moment: { title: '손님을 맞을 때', reason: '맑은 단맛이 잘 어울려요.' },
});

test('Recommendations drop blends that break the guest’s conditions', () => {
  const { picks } = parseResult(
    'recommend',
    answer(
      [
        pick('사과 배', ['배', 50], ['사과', 50]),
        pick('배 없는 차', ['쑥', 50], ['구절초', 50]),
        pick('배꽃', ['배', 60], ['구절초', 40]),
        pick('배꽃 둘', ['구절초', 50], ['배', 50]),
      ],
      { required: ['배'], excluded: ['사과'] },
    ),
  );
  assert.deepEqual(picks, [
    {
      name: '배꽃',
      parts: [
        [9, 60],
        [7, 40],
      ],
    },
  ]);
});

test('Recommendation ratios always total 100 and at most three blends remain', () => {
  const { picks } = parseResult(
    'recommend',
    answer([
      pick('하나', ['배', 50], ['쑥', 30], ['감', 10]),
      pick('둘', ['배', 50], ['쑥', 50]),
      pick('셋', ['감', 50], ['쑥', 50]),
      pick('넷', ['감', 50], ['배', 50]),
    ]),
  );
  assert.equal(picks.length, 3);
  for (const { parts } of picks)
    assert.equal(
      parts.reduce((sum, [, n]) => sum + n, 0),
      100,
    );
});

test('Answers with no usable blend, long or empty text are rejected', () => {
  assert.throws(() => parseResult('recommend', answer([pick('같은 재료', ['배', 50], ['배', 50])])));
  assert.throws(() => parseResult('recommend', answer([], { message: ' ' })));
  assert.throws(() => parseResult('recommend', answer([], { message: '가'.repeat(221) })));
  assert.throws(() => parseResult('tasting', note.replace('67', '167')));
  assert.deepEqual(parseResult('recommend', answer([], { message: '다시 적어 주세요.}' })), {
    message: '다시 적어 주세요.',
    picks: [],
  });
});

test('Tasting prompt carries only the current blend and its weighted levels', () => {
  const parts = [
    [7, 35],
    [9, 65],
  ];
  const data = JSON.parse(createPrompt('tasting', { parts }).messages[1].content);
  assert.deepEqual(
    data.blend.map(({ ingredient }) => ingredient),
    ['배', '구절초'],
  );
  assert.deepEqual(Object.values(data.baseline), blendLevels(parts));
});

async function call(t, body, replies) {
  Object.assign(process.env, { LLM_API_KEY: 'test', LLM_BASE_URL: 'https://llm.test/v1', LLM_MODEL: 'm' });
  t.mock.method(console, 'warn', () => {});
  const fetch = t.mock.method(globalThis, 'fetch', async () => {
    const reply = replies.shift();
    return typeof reply === 'number'
      ? new Response('{}', { status: reply })
      : Response.json({ choices: [{ message: { content: reply } }] });
  });
  const response = await POST(
    new Request('http://localhost/api/tea-ai/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    }),
  );
  return { status: response.status, data: await response.json(), calls: fetch.mock.callCount() };
}
const wish = { action: 'recommend', text: '배와 꽃향', parts: [] };

test('API retries a broken answer or server error once', async (t) => {
  for (const first of ['{"picks":[]}]}', 503]) {
    const result = await call(t, wish, [first, good]);
    assert.equal(result.status, 200);
    assert.equal(result.calls, 2);
    t.mock.restoreAll();
  }
  const failed = await call(t, wish, [503, 503]);
  assert.equal(failed.status, 502);
  assert.equal(failed.calls, 2);
});

test('API does not retry limits or call the model for invalid input', async (t) => {
  const limited = await call(t, wish, [429]);
  assert.equal(limited.status, 429);
  assert.equal(limited.calls, 1);
  t.mock.restoreAll();
  for (const body of [
    null,
    { ...wish, text: ' ' },
    { ...wish, text: '가'.repeat(181) },
    { action: 'tasting', parts: [] },
    { action: 'tasting', parts: [[9, 60]] },
    { action: 'other', parts: [[9, 100]] },
  ]) {
    const result = await call(t, body, []);
    assert.equal(result.status, 400);
    assert.equal(result.calls, 0);
    t.mock.restoreAll();
  }
});

test('API returns the tasting note in the shape the page uses', async (t) => {
  const { data } = await call(
    t,
    {
      action: 'tasting',
      parts: [
        [9, 65],
        [7, 35],
      ],
    },
    [note],
  );
  assert.deepEqual(data.levels, [67, 16, 10, 8]);
  assert.deepEqual(data.moment, ['손님을 맞을 때', '맑은 단맛이 잘 어울려요.']);
});
