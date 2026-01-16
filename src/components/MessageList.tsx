import React from 'react';
import type { Message } from '../types/types';

interface MessageListProps {
  messages: Message[];
  loading: boolean;
}

const MessageList: React.FC<MessageListProps> = ({ messages, loading }) => {
  return (
    <div className="flex-1 p-4 overflow-y-auto">
      {messages.map((msg, index) => (
        <div
          key={index}
          className={`flex mb-4 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
        >
          <div
            className={`max-w-lg p-3 rounded-lg shadow-md ${
              msg.sender === 'user'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-300 text-gray-900'
            }`}
          >
            {msg.text}
          </div>
        </div>
      ))}
      {loading && (
        <div className="flex justify-start mb-4">
          <div className="p-3 bg-gray-300 rounded-lg shadow-md">
            <div className="flex items-center">
              <div className="w-2 h-2 mr-1 bg-gray-500 rounded-full animate-pulse"></div>
              <div className="w-2 h-2 mr-1 bg-gray-500 rounded-full animate-pulse delay-75"></div>
              <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse delay-150"></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MessageList;
