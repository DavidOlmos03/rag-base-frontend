import React, { useState, useEffect } from 'react';
import type { LLMConfig } from '../types/types';
import * as api from '../services/api';

interface LLMConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const LLMConfigModal: React.FC<LLMConfigModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [provider, setProvider] = useState<'openai' | 'ollama' | 'deepseek'>('ollama');
  const [model, setModel] = useState('');
  const [temperature, setTemperature] = useState(0.7);
  const [maxTokens, setMaxTokens] = useState(2000);
  const [apiKey, setApiKey] = useState('');
  const [baseUrl, setBaseUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeConfig, setActiveConfig] = useState<any>(null);

  useEffect(() => {
    if (isOpen) {
      loadActiveConfig();
    }
  }, [isOpen]);

  const loadActiveConfig = async () => {
    try {
      const config = await api.getActiveLLMConfig();
      if (config) {
        setActiveConfig(config);
        setProvider(config.provider as any);
        setModel(config.model);
        setTemperature(config.temperature);
        setMaxTokens(config.max_tokens);
      }
    } catch (err) {
      // No active configuration found
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const config: LLMConfig = {
      provider,
      model,
      temperature,
      max_tokens: maxTokens,
    };

    if (provider === 'openai' || provider === 'deepseek') {
      if (!apiKey) {
        setError('API Key is required for this provider');
        setLoading(false);
        return;
      }
      config.api_key = apiKey;
    }

    if (baseUrl) {
      config.base_url = baseUrl;
    }

    try {
      await api.createLLMConfig(config);
      onSuccess();
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to configure LLM');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="w-full max-w-md p-6 bg-white rounded-lg shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Configure LLM</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {activeConfig && (
          <div className="p-3 mb-4 bg-blue-100 border border-blue-300 rounded">
            <p className="text-sm text-blue-800">
              Current: {activeConfig.provider} - {activeConfig.model}
            </p>
          </div>
        )}

        {error && (
          <div className="p-3 mb-4 bg-red-100 border border-red-300 rounded">
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Provider
            </label>
            <select
              value={provider}
              onChange={(e) => setProvider(e.target.value as any)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="ollama">Ollama (Local)</option>
              <option value="openai">OpenAI</option>
              <option value="deepseek">DeepSeek</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Model
            </label>
            <input
              type="text"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              placeholder={provider === 'ollama' ? 'llama3' : 'gpt-4'}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <p className="mt-1 text-xs text-gray-500">
              {provider === 'ollama' && 'e.g., llama3, mistral, codellama'}
              {provider === 'openai' && 'e.g., gpt-4, gpt-3.5-turbo'}
              {provider === 'deepseek' && 'e.g., deepseek-chat'}
            </p>
          </div>

          <div className="mb-4">
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Temperature: {temperature}
            </label>
            <input
              type="range"
              min="0"
              max="2"
              step="0.1"
              value={temperature}
              onChange={(e) => setTemperature(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Max Tokens
            </label>
            <input
              type="number"
              value={maxTokens}
              onChange={(e) => setMaxTokens(parseInt(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {(provider === 'openai' || provider === 'deepseek') && (
            <div className="mb-4">
              <label className="block mb-2 text-sm font-medium text-gray-700">
                API Key *
              </label>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="sk-..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}

          <div className="mb-4">
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Base URL (Optional)
            </label>
            <input
              type="text"
              value={baseUrl}
              onChange={(e) => setBaseUrl(e.target.value)}
              placeholder={provider === 'ollama' ? 'http://localhost:11434' : ''}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-white bg-blue-500 rounded-md hover:bg-blue-600 disabled:bg-gray-400"
              disabled={loading}
            >
              {loading ? 'Saving...' : 'Save Configuration'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LLMConfigModal;
