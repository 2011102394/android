// AsyncStorage 封装
import AsyncStorage from '@react-native-async-storage/async-storage';
import { APP_CONFIG } from '../constants/config';

export class StorageService {
  // 保存数据
  static async set<T>(key: string, value: T): Promise<void> {
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem(key, jsonValue);
    } catch (error) {
      console.error('Storage set error:', error);
      throw error;
    }
  }

  // 获取数据
  static async get<T>(key: string): Promise<T | null> {
    try {
      const jsonValue = await AsyncStorage.getItem(key);
      return jsonValue != null ? (JSON.parse(jsonValue) as T) : null;
    } catch (error) {
      console.error('Storage get error:', error);
      return null;
    }
  }

  // 删除数据
  static async remove(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error('Storage remove error:', error);
      throw error;
    }
  }

  // 清空所有数据
  static async clear(): Promise<void> {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      console.error('Storage clear error:', error);
      throw error;
    }
  }

  // 获取所有键
  static async getAllKeys(): Promise<readonly string[]> {
    return AsyncStorage.getAllKeys();
  }

  // 批量删除
  static async removeMultiple(keys: readonly string[]): Promise<void> {
    try {
      // 使用 Promise.all 代替 multiRemove
      await Promise.all(keys.map(key => AsyncStorage.removeItem(key)));
    } catch (error) {
      console.error('Storage removeMultiple error:', error);
      throw error;
    }
  }
}

// 便捷方法
export const storage = {
  setToken: (token: string) => StorageService.set(APP_CONFIG.STORAGE_KEYS.AUTH_TOKEN, token),
  getToken: () => StorageService.get<string>(APP_CONFIG.STORAGE_KEYS.AUTH_TOKEN),
  removeToken: () => StorageService.remove(APP_CONFIG.STORAGE_KEYS.AUTH_TOKEN),

  setUserInfo: (userInfo: any) => StorageService.set(APP_CONFIG.STORAGE_KEYS.USER_INFO, userInfo),
  getUserInfo: () => StorageService.get<any>(APP_CONFIG.STORAGE_KEYS.USER_INFO),
  removeUserInfo: () => StorageService.remove(APP_CONFIG.STORAGE_KEYS.USER_INFO),

  setServerConfig: (config: { ip: string; port: string }) => {
    StorageService.set(APP_CONFIG.STORAGE_KEYS.SERVER_IP, config.ip);
    StorageService.set(APP_CONFIG.STORAGE_KEYS.SERVER_PORT, config.port);
  },
  getServerConfig: async () => {
    const ip = await StorageService.get<string>(APP_CONFIG.STORAGE_KEYS.SERVER_IP);
    const port = await StorageService.get<string>(APP_CONFIG.STORAGE_KEYS.SERVER_PORT);
    return {
      ip: ip || APP_CONFIG.DEFAULT_SERVER_IP,
      port: port || APP_CONFIG.DEFAULT_SERVER_PORT,
    };
  },

  setLoginMode: (mode: string) => StorageService.set(APP_CONFIG.STORAGE_KEYS.LOGIN_MODE, mode),
  getLoginMode: () => StorageService.get<string>(APP_CONFIG.STORAGE_KEYS.LOGIN_MODE),

  setRememberPassword: (remember: boolean) => StorageService.set(APP_CONFIG.STORAGE_KEYS.REMEMBER_PASSWORD, remember),
  getRememberPassword: () => StorageService.get<boolean>(APP_CONFIG.STORAGE_KEYS.REMEMBER_PASSWORD),

  setSavedPassword: (username: string, password: string) => {
    StorageService.set(`@password_${username}`, password);
  },
  getSavedPassword: (username: string) => StorageService.get<string>(`@password_${username}`),

  logout: () => StorageService.removeMultiple([
    APP_CONFIG.STORAGE_KEYS.AUTH_TOKEN,
    APP_CONFIG.STORAGE_KEYS.USER_INFO,
  ]),
};
