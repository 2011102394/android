// 盘点任务状态管理
import { create } from 'zustand';
import { InventoryTask, TaskStatus } from '../types/inventory';

interface InventoryState {
  // 状态
  tasks: InventoryTask[];
  currentTask: InventoryTask | null;
  isLoading: boolean;
  selectedStatus: TaskStatus | 'all';

  // Actions
  setTasks: (tasks: InventoryTask[]) => void;
  setCurrentTask: (task: InventoryTask | null) => void;
  setLoading: (loading: boolean) => void;
  setSelectedStatus: (status: TaskStatus | 'all') => void;
  updateTask: (taskId: number, updates: Partial<InventoryTask>) => void;
  clearTasks: () => void;

  // Getters
  getTasksByStatus: (status: TaskStatus | 'all') => InventoryTask[];
  getTaskById: (taskId: number) => InventoryTask | null;
}

export const useInventoryStore = create<InventoryState>((set, get) => ({
  // 初始状态
  tasks: [],
  currentTask: null,
  isLoading: false,
  selectedStatus: 'all',

  // 设置任务列表
  setTasks: (tasks: InventoryTask[]) => {
    set({ tasks });
  },

  // 设置当前任务
  setCurrentTask: (task: InventoryTask | null) => {
    set({ currentTask: task });
  },

  // 设置加载状态
  setLoading: (loading: boolean) => {
    set({ isLoading: loading });
  },

  // 设置选中的状态
  setSelectedStatus: (status: TaskStatus | 'all') => {
    set({ selectedStatus: status });
  },

  // 更新任务
  updateTask: (taskId: number, updates: Partial<InventoryTask>) => {
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === taskId ? { ...task, ...updates } : task
      ),
      currentTask:
        state.currentTask?.id === taskId
          ? { ...state.currentTask, ...updates }
          : state.currentTask,
    }));
  },

  // 清空任务列表
  clearTasks: () => {
    set({ tasks: [], currentTask: null });
  },

  // 根据状态获取任务
  getTasksByStatus: (status: TaskStatus | 'all') => {
    const { tasks } = get();
    if (status === 'all') return tasks;
    return tasks.filter((task) => task.checkStatus === status);
  },

  // 根据 ID 获取任务
  getTaskById: (taskId: number) => {
    const { tasks } = get();
    return tasks.find((task) => task.id === taskId) || null;
  },
}));
