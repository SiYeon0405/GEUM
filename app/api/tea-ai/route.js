import { ingredients } from '../../../lib/catalog.js';
import { actions, createPrompt, parseResult } from '../../../lib/tea-ai.js';

const TIMEOUT = 22000;
const ATTEMPTS = 2;
const RETRY_DELAY = 700;

function jsonError(message, status) {
  return Response.json({ error: message }, { status });
}

function validParts(parts) {
  return (
    Array.isArray(parts) &&
    parts.length > 0 &&
    parts.length <= ingredients.length &&
    parts.every(
      (part) =>
        Array.isArray(part) &&
        part.length === 2 &&
        Number.isInteger(part[0]) &&
        Boolean(ingredients[part[0]]) &&
        Number.isInteger(part[1]) &&
        part[1] > 0 &&
        part[1] <= 100,
    ) &&
    new Set(parts.map(([id]) => id)).size === parts.length &&
    parts.reduce((sum, [, ratio]) => sum + ratio, 0) === 100
  );
}

function completionsUrl(baseUrl) {
  const endpoint = new URL(baseUrl);
  if (
    endpoint.protocol !== 'https:' ||
    endpoint.username ||
    endpoint.password ||
    endpoint.search ||
    endpoint.hash
  )
    throw new Error('Invalid API base URL');
  const path = endpoint.pathname.replace(/\/+$/, '');
  endpoint.pathname = path.endsWith('/chat/completions') ? path : path + '/chat/completions';
  return endpoint;
}

export async function POST(request) {
  if (
    ['cross-site', 'same-site'].includes(request.headers.get('sec-fetch-site')) ||
    !request.headers.get('content-type')?.startsWith('application/json')
  ) {
    return jsonError('지원하지 않는 요청이에요.', 415);
  }

  let input;
  try {
    const body = await request.text();
    if (body.length > 4096) return jsonError('입력이 너무 길어요.', 413);
    input = JSON.parse(body);
  } catch {
    return jsonError('요청 내용을 읽을 수 없어요.', 400);
  }

  const { action, parts, text } = input ?? {};
  const isRecommendation = action === 'recommend';
  if (
    !actions.includes(action) ||
    !(validParts(parts) || (isRecommendation && Array.isArray(parts) && parts.length === 0)) ||
    (isRecommendation && (typeof text !== 'string' || !text.trim() || text.length > 180))
  ) {
    return jsonError('재료와 배합 비율을 확인해 주세요.', 400);
  }

  const key = process.env.LLM_API_KEY?.trim();
  const baseUrl = process.env.LLM_BASE_URL?.trim();
  const model = process.env.LLM_MODEL?.trim();
  if (!key || !baseUrl || !model) {
    return jsonError('짓다 AI 연결 설정이 아직 완료되지 않았어요.', 503);
  }

  // Both attempts share one deadline, so a retry never extends the guest's wait.
  const signal = AbortSignal.any([request.signal, AbortSignal.timeout(TIMEOUT)]);
  try {
    const endpoint = completionsUrl(baseUrl);
    const body = JSON.stringify({
      model,
      max_completion_tokens: 1500,
      ...createPrompt(action, { text: text?.trim(), parts }),
    });
    for (let attempt = 1; ; attempt++) {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
        redirect: 'error',
        cache: 'no-store',
        signal,
        body,
      });
      if (!response.ok) {
        console.warn('Tea AI provider status:', response.status);
        if (response.status >= 500 && attempt < ATTEMPTS) {
          await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY));
          continue;
        }
        if (response.status === 401 || response.status === 403) {
          return jsonError('짓다 AI의 연결 권한을 확인해 주세요.', 502);
        }
        if (response.status === 429) return jsonError('AI 요청이 몰렸어요. 잠시 후 다시 시도해 주세요.', 429);
        return jsonError('AI 서비스에 연결하지 못했어요. 다시 시도해 주세요.', 502);
      }
      const result = await response.json();
      try {
        return Response.json(parseResult(action, result.choices?.[0]?.message?.content));
      } catch (error) {
        console.warn('Tea AI answer rejected:', error.message);
        if (attempt === ATTEMPTS) throw error;
      }
    }
  } catch (error) {
    if (error.name === 'TimeoutError') {
      return jsonError('AI 답변이 늦어지고 있어요. 다시 시도해 주세요.', 504);
    }
    return jsonError('AI 답변을 불러오지 못했어요. 다시 시도해 주세요.', 502);
  }
}
