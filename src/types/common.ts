// 通用类型定义

export interface ServerConfig {
  ip: string;
  port: string;
}

export enum MessageType {
  SUCCESS = 'success',
  ERROR = 'error',
  WARNING = 'warning',
  INFO = 'info',
}

export interface OperationResult<T = any> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface PaginationParams {
  pageNum?: number;
  pageSize?: number;
}

export interface AssetListItem {
  id: number;
  taskId: number;
  assetCode: string;
  assetName: string;
  assetType: string;
  assetTypeName: string;
  location: string;
  isScanned: boolean;
  scanTime?: string;
  scanCount: number;
}
