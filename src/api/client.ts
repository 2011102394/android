// API 客户端配置
import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';
import { storage } from '../utils/storage';
import { APP_CONFIG } from '../constants/config';

// 创建 axios 实例
const createApiClient = async (): Promise<AxiosInstance> => {
  // 获取服务器配置
  const serverConfig = await storage.getServerConfig();
  const baseUrl = `http://${serverConfig.ip}:${serverConfig.port}`;

  const client = axios.create({
    baseURL: baseUrl,
    timeout: APP_CONFIG.API_TIMEOUT,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  // 请求拦截器
  client.interceptors.request.use(
    async (config: InternalAxiosRequestConfig) => {
      // 添加 Token
      const token = await storage.getToken();
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  // 响应拦截器
  client.interceptors.response.use(
    (response) => {
      return response;
    },
    async (error: AxiosError) => {
      if (error.response?.status === 401) {
        // Token 过期，清除登录信息
        await storage.logout();
        // 可以在这里触发跳转到登录页
      }
      return Promise.reject(error);
    }
  );

  return client;
};

// 单例模式
let apiClientInstance: AxiosInstance | null = null;

export const getApiClient = async (): Promise<AxiosInstance> => {
  if (!apiClientInstance) {
    apiClientInstance = await createApiClient();
  }
  return apiClientInstance;
};

// 重置 API 客户端（服务器配置变更时调用）
export const resetApiClient = () => {
  apiClientInstance = null;
};
