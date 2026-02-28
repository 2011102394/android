// RFID 扫描 Hook
import { NativeModules, NativeEventEmitter } from 'react-native';

interface ScanResult {
  code: string;
  timestamp: number;
}

interface DeviceInfo {
  model: string;
  firmware: string;
  battery: number;
}

interface ContinuousScanResult {
  status: string;
  count: number;
}

const { RFIDModule } = NativeModules;

// 检查 Module 是否可用
if (!RFIDModule) {
  console.warn('RFIDModule not found. Make sure the native module is properly registered.');
}

export const useRfidScanner = () => {
  /**
   * 初始化 RFID 模块
   */
  const init = async (): Promise<void> => {
    if (!RFIDModule) {
      throw new Error('RFIDModule is not available');
    }
    return RFIDModule.init();
  };

  /**
   * 单次扫描
   * @param mode 扫描模式 ("single" | "continuous")
   */
  const scan = async (mode: 'single' | 'continuous' = 'single'): Promise<ScanResult> => {
    if (!RFIDModule) {
      throw new Error('RFIDModule is not available');
    }
    return RFIDModule.scan(mode);
  };

  /**
   * 开始连续扫描
   * @param duration 持续时间（毫秒）
   * @param maxCount 最大扫描数量
   */
  const startContinuousScan = async (
    duration: number = 5000,
    maxCount: number = 100
  ): Promise<ContinuousScanResult> => {
    if (!RFIDModule) {
      throw new Error('RFIDModule is not available');
    }
    return RFIDModule.startContinuousScan(duration, maxCount);
  };

  /**
   * 停止扫描
   */
  const stopScan = async (): Promise<void> => {
    if (!RFIDModule) {
      throw new Error('RFIDModule is not available');
    }
    return RFIDModule.stopScan();
  };

  /**
   * 获取设备信息
   */
  const getDeviceInfo = async (): Promise<DeviceInfo> => {
    if (!RFIDModule) {
      throw new Error('RFIDModule is not available');
    }
    return RFIDModule.getDeviceInfo();
  };

  return {
    init,
    scan,
    startContinuousScan,
    stopScan,
    getDeviceInfo,
    isAvailable: !!RFIDModule,
  };
};
