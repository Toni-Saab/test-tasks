import useChatBotStore from '@/store/chatBotStore';
import { BsFillChatDotsFill } from 'react-icons/bs';

function FloatingButton() {
  const { toggleChat } = useChatBotStore();

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <button
        onClick={toggleChat}
        className="w-14 h-14 bg-[#5c4a93] text-white rounded-full shadow-lg flex items-center justify-center transition duration-200 active:scale-90 focus:outline-none focus:ring-4 focus:ring-[#5c4a93]/50"
      >
        <BsFillChatDotsFill size={24} />
      </button>
    </div>
  );
}

export default FloatingButton;
