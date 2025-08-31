import { create } from 'zustand';

const useChatBotStore = create((set) => ({
  isChatOpen: false,
  messages: [],
  hasInitialMessage: false,

  toggleChat: () =>
    set((state) => ({ isChatOpen: !state.isChatOpen })),

  addMessage: (text, sender) =>
    set((state) => ({
      messages: [
        ...state.messages,
        {
          id: Date.now(),
          text,
          sender,
          timestamp: Date.now(),
        },
      ],
    })),

  setHasInitialMessage: (value) =>
    set({ hasInitialMessage: value }),
}));

export default useChatBotStore;
