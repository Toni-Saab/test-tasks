'use client';

import { useState } from 'react';
import ChatMessages from '@/components/ChatMessages';
import { AiOutlineHistory } from 'react-icons/ai';
import { IoCloseSharp, IoSend } from 'react-icons/io5';

function ChatBotModal({ onClose, onSendMessage, onHistoryClick }) {
  const [inputText, setInputText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSendMessage(inputText);
    setInputText('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80">
      <div className="flex h-[70%] w-[90%] flex-col overflow-hidden bg-[#1c1c1c] shadow-2xl md:w-[70%] lg:w-[60%]">
        <div className="flex items-center justify-between bg-[#252525] px-6 py-4">
          <button onClick={onHistoryClick} className="p-3 text-white transition hover:text-yellow-400">
            <AiOutlineHistory size={24} />
          </button>
          <button onClick={onClose} className="p-3 text-white transition hover:text-yellow-400">
            <IoCloseSharp size={24} />
          </button>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto px-4 py-2 [scrollbar-width:none] [ms-overflow-style:none] [&::-webkit-scrollbar]:w-0 [&::-webkit-scrollbar]:h-0 [&::-webkit-scrollbar-thumb]:bg-transparent [&::-webkit-scrollbar-track]:bg-transparent">
          <div className="flex min-h-full flex-col justify-end">
            <ChatMessages />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex items-center space-x-4 bg-[#252525] px-4 py-4">
          <input
            type="text"
            placeholder="Type a message..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="flex-1 border-2 border-[#3a3a3a] bg-[#1c1c1c] text-white placeholder-gray-400 outline-none focus:border-[#5c4a93] rounded-none"
            style={{ height: '3rem', paddingLeft: '1rem', paddingRight: '1rem' }}
          />
          <button
            type="submit"
            className="flex h-12 w-12 items-center justify-center bg-[#5c4a93] text-white transition hover:bg-[#6c5a9b] rounded-none shadow-[inset_-2px_-2px_0_0_#3a3a3a]"
          >
            <IoSend size={24} />
          </button>
        </form>
      </div>
    </div>
  );
}

export default ChatBotModal;
