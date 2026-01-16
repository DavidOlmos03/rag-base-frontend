import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useChat } from '../hooks/useChat';
import MessageList from '../components/MessageList';
import MessageInput from '../components/MessageInput';
import LLMConfigModal from '../components/LLMConfigModal';
import QuerySettingsModal from '../components/QuerySettingsModal';

const ChatPage: React.FC = () => {
  const auth = useAuth();
  const navigate = useNavigate();
  const { messages, loading, sendMessage, uploadFile, querySettings, setQuerySettings } = useChat();
  const [isConfigModalOpen, setIsConfigModalOpen] = useState(false);
  const [isQuerySettingsOpen, setIsQuerySettingsOpen] = useState(false);

  const handleLogout = () => {
    auth.logout();
    navigate('/login');
  };

  const handleConfigSuccess = () => {
    // Optionally show a success message
    console.log('LLM configuration saved successfully');
  };

  return (
    <div className="flex flex-col h-screen">
      <header className="flex items-center justify-between p-4 text-white bg-gray-800">
        <h1 className="text-xl">Chatbot</h1>
        <div className="flex gap-2">
          <button
            onClick={() => setIsConfigModalOpen(true)}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Configure LLM
          </button>
          <button
            onClick={handleLogout}
            className="px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-md shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
          >
            Logout
          </button>
        </div>
      </header>
      <main className="flex flex-col flex-1 overflow-y-hidden">
        <MessageList messages={messages} loading={loading} />
        <MessageInput
          onSendMessage={sendMessage}
          onUploadFile={uploadFile}
          onOpenSettings={() => setIsQuerySettingsOpen(true)}
        />
      </main>

      <LLMConfigModal
        isOpen={isConfigModalOpen}
        onClose={() => setIsConfigModalOpen(false)}
        onSuccess={handleConfigSuccess}
      />

      <QuerySettingsModal
        isOpen={isQuerySettingsOpen}
        onClose={() => setIsQuerySettingsOpen(false)}
        onSave={setQuerySettings}
        currentSettings={querySettings}
      />
    </div>
  );
};

export default ChatPage;
