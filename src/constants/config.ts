// 配置常量

export const APP_CONFIG = {
  // 默认服务器配置
  DEFAULT_SERVER_IP: '172.16.8.101' as const,
  DEFAULT_SERVER_PORT: '9005' as const,
  API_TIMEOUT: 20000,

  // 存储键名
  STORAGE_KEYS: {
    SERVER_IP: '@server_ip',
    SERVER_PORT: '@server_port',
    AUTH_TOKEN: '@auth_token',
    USER_INFO: '@user_info',
    REMEMBER_PASSWORD: '@remember_password',
    SAVED_PASSWORD: '@saved_password',
    LOGIN_MODE: '@login_mode',
  },

  // 任务状态
  TASK_STATUS: {
    PENDING: '0',
    ONGOING: '1',
    COMPLETED: '2',
  },

  // 任务类型
  TASK_TYPE: {
    FULL: '0',
    PARTIAL: '1',
    DEPARTMENT: '2',
  },
} as const;

export const API_ENDPOINTS = {
  // 认证相关
  CAPTCHA: '/captchaImage',
  LOGIN: '/login',
  GET_INFO: '/getInfo',
  LOGOUT: '/logout',

  // 盘点任务相关
  TASK_LIST: '/asset/task/list',
  TASK_DETAIL_LIST: '/asset/task/detail/list',
  TASK_UPLOAD: '/asset/task/upload/list',
} as const;
