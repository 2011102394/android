// 盘点任务相关 API
import { getApiClient } from './client';
import { InventoryTask, TaskStatus, BaseResponse, TableResponse } from '../types/inventory';
import { PaginationParams } from '../types/common';

export const inventoryApi = {
  /**
   * 获取盘点任务列表
   */
  getTaskList: async (params?: PaginationParams & { checkStatus?: TaskStatus }): Promise<InventoryTask[]> => {
    const client = await getApiClient();
    const response = await client.get<BaseResponse<TableResponse<InventoryTask>>>(
      '/asset/task/list',
      { params: { pageNum: 1, pageSize: 10000, ...params } }
    );
    return response.data.data?.rows || [];
  },

  /**
   * 获取盘点任务列表（包含详情）
   */
  getTaskWithDetailList: async (checkStatus?: TaskStatus): Promise<InventoryTask[]> => {
    const client = await getApiClient();
    const response = await client.get<BaseResponse<InventoryTask[]>>(
      '/asset/task/detail/list',
      { params: checkStatus ? { checkStatus } : {} }
    );
    return response.data.data || [];
  },

  /**
   * 上传本地盘点任务数据
   */
  uploadTasks: async (taskList: InventoryTask[]): Promise<void> => {
    const client = await getApiClient();
    await client.post<BaseResponse<void>>('/asset/task/upload/list', taskList);
  },

  /**
   * 根据任务ID获取任务详情
   */
  getTaskById: async (taskId: number): Promise<InventoryTask | null> => {
    const tasks = await inventoryApi.getTaskWithDetailList();
    return tasks.find(t => t.id === taskId) || null;
  },
};
