import React, { useState, useEffect } from 'react';
import type { QuerySettings } from '../types/types';

interface QuerySettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (settings: QuerySettings) => void;
  currentSettings: QuerySettings;
}

const QuerySettingsModal: React.FC<QuerySettingsModalProps> = ({
  isOpen,
  onClose,
  onSave,
  currentSettings,
}) => {
  const [topK, setTopK] = useState(currentSettings.top_k);
  const [scoreThreshold, setScoreThreshold] = useState(currentSettings.score_threshold);
  const [useHybridSearch, setUseHybridSearch] = useState(currentSettings.use_hybrid_search);
  const [temperature, setTemperature] = useState(currentSettings.temperature);
  const [maxTokens, setMaxTokens] = useState(currentSettings.max_tokens);

  useEffect(() => {
    if (isOpen) {
      setTopK(currentSettings.top_k);
      setScoreThreshold(currentSettings.score_threshold);
      setUseHybridSearch(currentSettings.use_hybrid_search);
      setTemperature(currentSettings.temperature);
      setMaxTokens(currentSettings.max_tokens);
    }
  }, [isOpen, currentSettings]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      top_k: topK,
      score_threshold: scoreThreshold,
      use_hybrid_search: useHybridSearch,
      temperature,
      max_tokens: maxTokens,
    });
    onClose();
  };

  const handleReset = () => {
    setTopK(5);
    setScoreThreshold(0.7);
    setUseHybridSearch(false);
    setTemperature(0.7);
    setMaxTokens(2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="w-full max-w-md p-6 bg-white rounded-lg shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Query Settings</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Top K: {topK}
            </label>
            <input
              type="range"
              min="1"
              max="20"
              step="1"
              value={topK}
              onChange={(e) => setTopK(parseInt(e.target.value))}
              className="w-full"
            />
            <p className="mt-1 text-xs text-gray-500">
              Number of documents to retrieve
            </p>
          </div>

          <div className="mb-4">
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Score Threshold: {scoreThreshold.toFixed(2)}
            </label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={scoreThreshold}
              onChange={(e) => setScoreThreshold(parseFloat(e.target.value))}
              className="w-full"
            />
            <p className="mt-1 text-xs text-gray-500">
              Minimum similarity score for retrieved documents
            </p>
          </div>

          <div className="mb-4">
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Temperature: {temperature.toFixed(2)}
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
            <p className="mt-1 text-xs text-gray-500">
              Controls randomness in responses (lower = more focused)
            </p>
          </div>

          <div className="mb-4">
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Max Tokens: {maxTokens}
            </label>
            <input
              type="range"
              min="100"
              max="4000"
              step="100"
              value={maxTokens}
              onChange={(e) => setMaxTokens(parseInt(e.target.value))}
              className="w-full"
            />
            <p className="mt-1 text-xs text-gray-500">
              Maximum length of generated response
            </p>
          </div>

          <div className="mb-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={useHybridSearch}
                onChange={(e) => setUseHybridSearch(e.target.checked)}
                className="mr-2"
              />
              <span className="text-sm font-medium text-gray-700">
                Use Hybrid Search
              </span>
            </label>
            <p className="mt-1 ml-6 text-xs text-gray-500">
              Combine vector and keyword search
            </p>
          </div>

          <div className="flex justify-between gap-2">
            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
            >
              Reset to Defaults
            </button>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-white bg-blue-500 rounded-md hover:bg-blue-600"
              >
                Save Settings
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default QuerySettingsModal;
