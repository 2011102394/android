// 认证状态管理
import { create } from 'zustand';
import { UserInfo, LoginMode } from '../types/auth';
import { storage } from '../utils/storage';

interface AuthState {
  // 状态
  token: string | null;
  userInfo: UserInfo | null;
  loginMode: LoginMode;
  isAuthenticated: boolean;
  isLoading: boolean;

  // Actions
  setToken: (token: string) => void;
  setUserInfo: (userInfo: UserInfo) => void;
  setLoginMode: (mode: LoginMode) => void;
  login: (token: string, userInfo: UserInfo) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  // 初始状态
  token: null,
  userInfo: null,
  loginMode: LoginMode.ONLINE,
  isAuthenticated: false,
  isLoading: false,

  // 设置 Token
  setToken: (token: string) => {
    set({ token });
    storage.setToken(token);
  },

  // 设置用户信息
  setUserInfo: (userInfo: UserInfo) => {
    set({ userInfo, isAuthenticated: true });
    storage.setUserInfo(userInfo);
  },

  // 设置登录模式
  setLoginMode: async (mode: LoginMode) => {
    set({ loginMode: mode });
    await storage.setLoginMode(mode);
  },

  // 登录
  login: async (token: string, userInfo: UserInfo) => {
    set({ isLoading: true });
    try {
      await storage.setToken(token);
      await storage.setUserInfo(userInfo);
      set({ token, userInfo, isAuthenticated: true, loginMode: LoginMode.ONLINE });
    } finally {
      set({ isLoading: false });
    }
  },

  // 退出登录
  logout: async () => {
    set({ isLoading: true });
    try {
      await storage.logout();
      set({
        token: null,
        userInfo: null,
        isAuthenticated: false,
        loginMode: LoginMode.ONLINE,
      });
    } finally {
      set({ isLoading: false });
    }
  },

  // 检查登录状态
  checkAuth: async () => {
    set({ isLoading: true });
    try {
      const [token, userInfo, loginMode] = await Promise.all([
        storage.getToken(),
        storage.getUserInfo(),
        storage.getLoginMode(),
      ]);

      set({
        token: token || null,
        userInfo: userInfo || null,
        isAuthenticated: !!(token && userInfo),
        loginMode: (loginMode as LoginMode) || LoginMode.ONLINE,
      });
    } finally {
      set({ isLoading: false });
    }
  },
}));
