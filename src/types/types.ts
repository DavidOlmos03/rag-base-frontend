export interface LoginResponse {
  access_token: string;
  refresh_token: string;
}

export interface Message {
  sender: 'user' | 'bot';
  text: string;
}

export interface QueryResponse {
  response: string;
  context: string[];
  query_id: string;
}

export interface LLMConfig {
  id?: number;
  provider: 'openai' | 'ollama' | 'deepseek';
  model: string;
  temperature?: number;
  max_tokens?: number;
  api_key?: string;
  base_url?: string;
  is_active?: boolean;
}

export interface LLMConfigResponse {
  id: number;
  provider: string;
  model: string;
  temperature: number;
  max_tokens: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface QuerySettings {
  top_k: number;
  score_threshold: number;
  use_hybrid_search: boolean;
  temperature: number;
  max_tokens: number;
}

export interface QueryRequest extends QuerySettings {
  query: string;
  stream?: boolean;
  filters?: Record<string, any>;
}
