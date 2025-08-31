'use client';

import { useEffect, useRef } from 'react';
import useChatBotStore from '@/store/chatBotStore';
import MessageBubble from '@/components/MessageBubble';

function ChatMessages() {
  const { messages } = useChatBotStore();
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (messagesEndRef && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto px-4 py-2 flex flex-col justify-end gap-4">
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} variant="chat" />
      ))}
      <div ref={messagesEndRef} />
    </div>
  );
}

export default ChatMessages;
