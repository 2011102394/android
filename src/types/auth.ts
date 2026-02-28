// 认证相关类型定义

export interface LoginRequest {
  username: string;
  password: string;
  uuid: string;
  code?: string;
}

export interface LoginResponse {
  token?: string;
  userInfo?: UserInfo;
}

export interface UserInfo {
  nickName: string;
  userId: number;
  userName: string;
  loginDate: string;
  deptId?: number;
  phonenumber?: string;
  email?: string;
  sex?: string;
  avatar?: string;
}

export interface CaptchaResponse {
  img: string;
  uuid: string;
}

export enum LoginMode {
  ONLINE = 'online',
  OFFLINE = 'offline',
}
