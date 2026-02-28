// 枚举定义

export enum TaskStatusEnum {
  PENDING = '0',
  ONGOING = '1',
  COMPLETED = '2',
}

export const TaskStatusLabels: Record<string, string> = {
  '0': '未开始',
  '1': '进行中',
  '2': '已结束',
};

export const TaskTypeLabels: Record<string, string> = {
  '0': '全盘',
  '1': '抽盘',
  '2': '部门盘点',
};

export const LoginModeLabels: Record<string, string> = {
  online: '在线模式',
  offline: '离线模式',
};
