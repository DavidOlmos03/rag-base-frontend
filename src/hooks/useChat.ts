import { useState } from 'react';
import type { Message, QuerySettings } from '../types/types';
import * as api from '../services/api';

const DEFAULT_QUERY_SETTINGS: QuerySettings = {
  top_k: 5,
  score_threshold: 0.7,
  use_hybrid_search: false,
  temperature: 0.7,
  max_tokens: 2000,
};

export const useChat = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [querySettings, setQuerySettings] = useState<QuerySettings>(DEFAULT_QUERY_SETTINGS);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = { sender: 'user', text };
    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    const botMessage: Message = { sender: 'bot', text: '' };
    setMessages((prev) => [...prev, botMessage]);

    try {
      await api.query(text, querySettings, (chunk) => {
        setMessages((prev) => {
          const lastMessage = prev[prev.length - 1];
          if (lastMessage.sender === 'bot') {
            return [
              ...prev.slice(0, -1),
              { ...lastMessage, text: lastMessage.text + chunk },
            ];
          }
          return prev;
        });
      });
    } catch (error) {
      console.error('Failed to send message:', error);
      const errorMessage: Message = {
        sender: 'bot',
        text: 'Sorry, I am having trouble connecting. Please try again later.',
      };
      setMessages((prev) => [...prev.slice(0, -1), errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const uploadFile = async (file: File) => {
    setLoading(true);
    const uploadMessage: Message = { sender: 'bot', text: `Uploading "${file.name}"...` };
    setMessages((prev) => [...prev, uploadMessage]);
    try {
      await api.uploadFile(file);
      const successMessage: Message = { sender: 'bot', text: `"${file.name}" uploaded successfully. You can now ask questions about it.` };
      setMessages((prev) => [...prev, successMessage]);
    } catch (error) {
      console.error('Failed to upload file:', error);
      const errorMessage: Message = { sender: 'bot', text: `Failed to upload "${file.name}". Please try again.` };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return { messages, loading, sendMessage, uploadFile, querySettings, setQuerySettings };
};
