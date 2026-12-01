// 서버 WritingSuggestionRequest
export interface AiRequest {
  title: string;
  content: string;
  question: string;
}

// 서버 WritingSuggestionResponse
export interface AiResponse {
  suggestions: string[];
}