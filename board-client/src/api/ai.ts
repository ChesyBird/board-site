import api from './api';
import type { AiRequest, AiResponse } from '../types/ai';

// AI 제안 — POST /api/ai-suggestions (토큰 필요)
export async function getSuggestions(request: AiRequest): Promise<string[]> {
  const response = await api.post<AiResponse>('/ai-suggestions', request, {
    timeout: 60000,          // AI 답은 오래 걸릴 수 있다 — 60초까지 기다림
  });
  return response.data.suggestions;
}