// 消息提示状态管理
import { create } from 'zustand';
import { MessageType } from '../types/common';

interface Message {
  id: string;
  type: MessageType;
  message: string;
  duration?: number;
}

interface MessageState {
  messages: Message[];

  // Actions
  showMessage: (message: string, type?: MessageType, duration?: number) => void;
  showSuccess: (message: string, duration?: number) => void;
  showError: (message: string, duration?: number) => void;
  showWarning: (message: string, duration?: number) => void;
  showInfo: (message: string, duration?: number) => void;
  removeMessage: (id: string) => void;
  clearMessages: () => void;
}

export const useMessageStore = create<MessageState>((set, get) => ({
  messages: [],

  showMessage: (message: string, type: MessageType = MessageType.INFO, duration = 3000) => {
    const id = Date.now().toString();
    const newMessage: Message = { id, type, message, duration };
    set((state) => ({ messages: [...state.messages, newMessage] }));

    // 自动移除消息
    setTimeout(() => {
      get().removeMessage(id);
    }, duration);
  },

  showSuccess: (message: string, duration = 3000) => {
    get().showMessage(message, MessageType.SUCCESS, duration);
  },

  showError: (message: string, duration = 3000) => {
    get().showMessage(message, MessageType.ERROR, duration);
  },

  showWarning: (message: string, duration = 3000) => {
    get().showMessage(message, MessageType.WARNING, duration);
  },

  showInfo: (message: string, duration = 3000) => {
    get().showMessage(message, MessageType.INFO, duration);
  },

  removeMessage: (id: string) => {
    set((state) => ({
      messages: state.messages.filter((msg) => msg.id !== id),
    }));
  },

  clearMessages: () => {
    set({ messages: [] });
  },
}));
