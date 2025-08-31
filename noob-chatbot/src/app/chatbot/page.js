'use client';

import { useEffect, useState } from 'react';
import useChatBotStore from '@/store/chatBotStore';
import ChatBotModal from '@/components/ChatBotModal';
import HistoryModal from '@/components/HistoryModal';

function ChatBotPage() {
  const {
    isChatOpen,
    toggleChat,
    addMessage,
    hasInitialMessage,
    setHasInitialMessage,
  } = useChatBotStore();

  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  useEffect(() => {
    if (isChatOpen && !hasInitialMessage) {
      const timer = setTimeout(() => {
        addMessage('Hello! How can I assist you today?', 'bot');
        setHasInitialMessage(true);
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [isChatOpen, hasInitialMessage, addMessage, setHasInitialMessage]);

  const handleSendMessage = (text) => {
    if (text.trim() === '') return;

    addMessage(text, 'user');

    setTimeout(() => {
      addMessage('How can I assist you today?', 'bot');
    }, 500);
  };

  if (!isChatOpen) return null;

  return (
    <>
      <ChatBotModal
        onClose={toggleChat}
        onSendMessage={handleSendMessage}
        onHistoryClick={() => setIsHistoryOpen(true)}
      />
      {isHistoryOpen && (
        <HistoryModal onClose={() => setIsHistoryOpen(false)} />
      )}
    </>
  );
}

export default ChatBotPage;
