import type { LoginResponse, QueryResponse, LLMConfig, LLMConfigResponse, QuerySettings } from '../types/types';

const API_URL = 'http://localhost:8000/api/v1';

const getToken = () => {
  const token = localStorage.getItem('token');
  if (!token) {
    throw new Error('No token found');
  }
  return token;
};

export const login = async (email: string, password: string): Promise<LoginResponse> => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    throw new Error('Login failed');
  }

  return response.json() as Promise<LoginResponse>;
};

export const query = async (
  queryText: string,
  settings: QuerySettings,
  onChunk: (chunk: string) => void
): Promise<void> => {
  const token = getToken();
  const response = await fetch(`${API_URL}/query/stream`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify({
      query: queryText,
      top_k: settings.top_k,
      score_threshold: settings.score_threshold,
      use_hybrid_search: settings.use_hybrid_search,
      temperature: settings.temperature,
      max_tokens: settings.max_tokens,
      stream: true,
    }),
  });

  if (!response.ok) {
    throw new Error('Query failed');
  }

  const reader = response.body?.getReader();
  if (!reader) {
    throw new Error('Failed to get reader from response body');
  }

  const decoder = new TextDecoder();
  while (true) {
    const { done, value } = await reader.read();
    if (done) {
      break;
    }
    const chunk = decoder.decode(value, { stream: true });
    onChunk(chunk);
  }
};

export const uploadFile = async (file: File): Promise<any> => {
  const token = getToken();
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch(`${API_URL}/documents/upload`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
    body: formData,
  });

  if (!response.ok) {
    throw new Error('File upload failed');
  }

  return response.json();
};

export const createLLMConfig = async (config: LLMConfig): Promise<LLMConfigResponse> => {
  const token = getToken();
  const response = await fetch(`${API_URL}/llm/config`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(config),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || 'Failed to create LLM configuration');
  }

  return response.json() as Promise<LLMConfigResponse>;
};

export const getActiveLLMConfig = async (): Promise<LLMConfigResponse | null> => {
  const token = getToken();
  const response = await fetch(`${API_URL}/llm/config`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error('Failed to get LLM configuration');
  }

  return response.json() as Promise<LLMConfigResponse>;
};
