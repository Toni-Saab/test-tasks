'use client';

import useChatBotStore from '@/store/chatBotStore';
import { IoCloseSharp } from 'react-icons/io5';
import MessageBubble from '@/components/MessageBubble';

function HistoryModal({ onClose }) {
  const { messages } = useChatBotStore();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75">
      <div className="flex h-[80%] w-[90%] flex-col bg-[#1c1c1c] p-6 shadow-2xl md:w-[60%] lg:w-[50%]">
        <div className="mb-4 flex items-center justify-between border-b border-[#3a3a3a] pb-4">
          <h2 className="text-lg text-white">History</h2>
          <button
            onClick={onClose}
            className="p-2 text-2xl text-white transition hover:text-yellow-400"
          >
            <IoCloseSharp />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto text-white">
          {messages.length === 0 ? (
            <div className="flex h-full items-center justify-center text-sm text-gray-400">
              <p>No messages yet.</p>
            </div>
          ) : (
            messages.map((message) => (
              <MessageBubble key={message.id} message={message} variant="history" />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default HistoryModal;
