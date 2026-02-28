// 盘点任务相关类型定义

export enum TaskStatus {
  Pending = '0',      // 未开始
  Ongoing = '1',      // 进行中
  Completed = '2',    // 已结束
}

export enum TaskType {
  Full = '0',         // 全盘
  Partial = '1',      // 抽盘
  Department = '2',   // 部门盘点
}

export interface InventoryTask {
  id: number;
  taskCode: string;
  taskType: string;
  startTime: string;
  endTime: string;
  checkStatus: TaskStatus;
  checkUser: string;
  checkDepartment?: string;
  totalAsset: number;
  checkedAsset: number;
  diffAsset?: number;
  diffType?: string;
  remark?: string;
  createBy: string;
  createTime: string;
  updateBy?: string;
  updateTime: string;
  isUpload: number;
  assetList?: InventoryTaskDetail[];
}

export interface InventoryTaskDetail {
  id: number;
  taskId: number;
  assetCode: string;
  assetName: string;
  assetType?: string;
  assetTypeName?: string;
  location?: string;
  isScanned: boolean;
  scanTime?: string;
  scanCount?: number;
  remark?: string;
}

export interface TaskStatusCount {
  status: string;
  count: number;
}

// API 响应类型
export interface BaseResponse<T = any> {
  code: number;
  msg: string;
  data: T;
}

export interface TableResponse<T = any> {
  total: number;
  rows: T[];
}
