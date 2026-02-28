// 表单验证工具

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export const Validator = {
  // 验证用户名
  username: (value: string): ValidationResult => {
    if (!value || value.trim() === '') {
      return { valid: false, error: '用户名不能为空' };
    }
    if (value.length < 2) {
      return { valid: false, error: '用户名至少2个字符' };
    }
    return { valid: true };
  },

  // 验证密码
  password: (value: string): ValidationResult => {
    if (!value || value.trim() === '') {
      return { valid: false, error: '密码不能为空' };
    }
    if (value.length < 4) {
      return { valid: false, error: '密码至少4个字符' };
    }
    return { valid: true };
  },

  // 验证 IP 地址
  ipAddress: (value: string): ValidationResult => {
    if (!value || value.trim() === '') {
      return { valid: false, error: 'IP地址不能为空' };
    }
    const ipPattern = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/;
    if (!ipPattern.test(value)) {
      return { valid: false, error: 'IP地址格式不正确' };
    }
    const parts = value.split('.');
    for (const part of parts) {
      const num = parseInt(part, 10);
      if (num < 0 || num > 255) {
        return { valid: false, error: 'IP地址范围不正确' };
      }
    }
    return { valid: true };
  },

  // 验证端口
  port: (value: string): ValidationResult => {
    if (!value || value.trim() === '') {
      return { valid: false, error: '端口不能为空' };
    }
    const portNum = parseInt(value, 10);
    if (isNaN(portNum)) {
      return { valid: false, error: '端口必须是数字' };
    }
    if (portNum < 1 || portNum > 65535) {
      return { valid: false, error: '端口范围1-65535' };
    }
    return { valid: true };
  },

  // 验证验证码
  captcha: (value: string): ValidationResult => {
    if (!value || value.trim() === '') {
      return { valid: false, error: '验证码不能为空' };
    }
    if (value.length < 4) {
      return { valid: false, error: '验证码格式不正确' };
    }
    return { valid: true };
  },
};
