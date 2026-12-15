export async function requestTeaAI(input, signal) {
  const response = await fetch('/api/tea-ai/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
    signal,
  });
  const data = await response.json().catch(() => null);
  if (!response.ok || !data) {
    throw new Error(data?.error || 'AI 답변을 불러오지 못했어요. 다시 시도해 주세요.');
  }
  return data;
}
