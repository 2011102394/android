// 认证相关 API
import { getApiClient } from './client';
import { LoginRequest, LoginResponse, UserInfo, CaptchaResponse } from '../types/auth';
import { BaseResponse } from '../types/inventory';

export const authApi = {
  /**
   * 用户登录
   */
  login: async (data: LoginRequest): Promise<LoginResponse> => {
    const client = await getApiClient();
    const response = await client.post<BaseResponse<LoginResponse>>('/login', data);
    return response.data.data;
  },

  /**
   * 获取验证码
   */
  getCaptcha: async (): Promise<CaptchaResponse> => {
    const client = await getApiClient();
    const response = await client.get<BaseResponse<CaptchaResponse>>('/captchaImage');
    return response.data.data;
  },

  /**
   * 获取用户信息
   */
  getUserInfo: async (): Promise<UserInfo> => {
    const client = await getApiClient();
    const response = await client.get<BaseResponse<UserInfo>>('/getInfo');
    return response.data.data;
  },

  /**
   * 退出登录
   */
  logout: async (): Promise<void> => {
    const client = await getApiClient();
    await client.get<BaseResponse<void>>('/logout');
  },
};
