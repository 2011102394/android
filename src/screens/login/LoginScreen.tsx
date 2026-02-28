// 登录页面
import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import {
  TextInput,
  Button,
  Checkbox,
  Text,
  Surface,
  Dialog,
  Portal,
} from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CustomScaffold } from '../../components/CustomScaffold';
import { useAuthStore } from '../../stores/authStore';
import { useMessageStore } from '../../stores/messageStore';
import { authApi } from '../../api/auth';
import { storage } from '../../utils/storage';
import { Validator } from '../../utils/validator';
import { LoginMode } from '../../types/auth';
import { APP_CONFIG } from '../../constants/config';

export function LoginScreen() {
  const insets = useSafeAreaInsets();
  const { login, setLoginMode } = useAuthStore();
  const { showSuccess, showError } = useMessageStore();

  // 表单状态
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [captchaInput, setCaptchaInput] = useState('');
  const [captchaImage, setCaptchaImage] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberPassword, setRememberPassword] = useState(false);
  const [isOffline, setIsOffline] = useState(false);
  const [loading, setLoading] = useState(false);

  // 网络配置弹窗
  const [showServerDialog, setShowServerDialog] = useState(false);
  const [serverIp, setServerIp] = useState<string>(APP_CONFIG.DEFAULT_SERVER_IP);
  const [serverPort, setServerPort] = useState<string>(APP_CONFIG.DEFAULT_SERVER_PORT);
  const [ipError, setIpError] = useState('');
  const [portError, setPortError] = useState('');

  // 初始化
  useEffect(() => {
    init();
  }, []);

  const init = async () => {
    // 加载保存的密码和记住密码状态
    const savedRemember = await storage.getRememberPassword();
    setRememberPassword(savedRemember || false);

    // 加载保存的服务器配置
    const serverConfig = await storage.getServerConfig();
    setServerIp(serverConfig.ip as string);
    setServerPort(serverConfig.port as string);

    // 如果记住密码，加载保存的密码
    if (savedRemember) {
      const savedPassword = await storage.getSavedPassword(username);
      if (savedPassword) {
        setPassword(savedPassword);
      }
    }

    // 如果不是离线模式，加载验证码
    if (!isOffline) {
      loadCaptcha();
    }
  };

  // 加载验证码
  const loadCaptcha = async () => {
    try {
      const captcha = await authApi.getCaptcha();
      setCaptchaImage(captcha.img);
    } catch (error: any) {
      console.error('加载验证码失败:', error);
    }
  };

  // 处理登录
  const handleLogin = async () => {
    // 验证表单
    const usernameResult = Validator.username(username);
    if (!usernameResult.valid) {
      showError(usernameResult.error || '');
      return;
    }

    const passwordResult = Validator.password(password);
    if (!passwordResult.valid) {
      showError(passwordResult.error || '');
      return;
    }

    if (!isOffline) {
      const captchaResult = Validator.captcha(captchaInput);
      if (!captchaResult.valid) {
        showError(captchaResult.error || '');
        return;
      }
    }

    setLoading(true);
    try {
      if (isOffline) {
        // 离线登录 - 从本地数据库验证
        await handleOfflineLogin();
      } else {
        // 在线登录
        const loginData = {
          username,
          password,
          uuid: Date.now().toString(),
          code: captchaInput,
        };

        const response = await authApi.login(loginData);
        if (response.token && response.userInfo) {
          await login(response.token, response.userInfo);
          showSuccess('登录成功');
        } else {
          showError('登录失败，请重试');
        }
      }

      // 记住密码
      if (rememberPassword) {
        await storage.setRememberPassword(true);
        await storage.setSavedPassword(username, password);
      } else {
        await storage.setRememberPassword(false);
      }
    } catch (error: any) {
      console.error('登录失败:', error);
      showError(error.message || '登录失败，请检查网络和账号密码');
      // 重新加载验证码
      if (!isOffline) {
        loadCaptcha();
      }
    } finally {
      setLoading(false);
    }
  };

  // 离线登录处理
  const handleOfflineLogin = async () => {
    // TODO: 从本地数据库验证用户
    // 这里暂时使用离线模式直接登录
    await setLoginMode(LoginMode.OFFLINE);
    showSuccess('离线模式登录成功');
  };

  // 保存服务器配置
  const handleSaveServerConfig = async () => {
    const ipResult = Validator.ipAddress(serverIp);
    if (!ipResult.valid) {
      setIpError(ipResult.error || '');
      return;
    }

    const portResult = Validator.port(serverPort);
    if (!portResult.valid) {
      setPortError(portResult.error || '');
      return;
    }

    await storage.setServerConfig({ ip: serverIp, port: serverPort });
    setShowServerDialog(false);
    showSuccess('服务器配置已保存');
    // 重新加载验证码
    if (!isOffline) {
      loadCaptcha();
    }
  };

  // 移除未使用的 Icon 导入
  // import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

  return (
    <CustomScaffold>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <ScrollView
          contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom }]}
          keyboardShouldPersistTaps="handled"
        >
          {/* 背景渐变 */}
          <View style={styles.background} />

          {/* 网络配置按钮 */}
          <TouchableOpacity
            style={styles.networkConfigBtn}
            onPress={() => setShowServerDialog(true)}
          >
            <Text style={styles.networkConfigText}>网络配置</Text>
          </TouchableOpacity>

          {/* 标题 */}
          <Text variant="headlineLarge" style={styles.title}>
            登录
          </Text>

          {/* 登录表单 */}
          <Surface style={styles.formContainer} elevation={0}>
            <TextInput
              label="用户名"
              value={username}
              onChangeText={setUsername}
              mode="outlined"
              left={<TextInput.Icon icon="account" />}
              disabled={loading}
              style={styles.input}
            />

            {!isOffline && (
              <View style={styles.captchaRow}>
                <TextInput
                  label="验证码"
                  value={captchaInput}
                  onChangeText={setCaptchaInput}
                  mode="outlined"
                  left={<TextInput.Icon icon="shield" />}
                  disabled={loading}
                  style={styles.captchaInput}
                />
                <TouchableOpacity
                  onPress={loadCaptcha}
                  disabled={loading}
                  style={styles.captchaImageContainer}
                >
                  {captchaImage ? (
                    <Image
                      source={{ uri: captchaImage }}
                      style={styles.captchaImage}
                      resizeMode="contain"
                    />
                  ) : (
                    <View style={styles.captchaPlaceholder}>
                      <Text style={styles.captchaPlaceholderText}>加载中...</Text>
                    </View>
                  )}
                </TouchableOpacity>
              </View>
            )}

            <TextInput
              label="密码"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              mode="outlined"
              left={<TextInput.Icon icon="lock" />}
              right={
                <TextInput.Icon
                  icon={showPassword ? 'eye-off' : 'eye'}
                  onPress={() => setShowPassword(!showPassword)}
                />
              }
              disabled={loading}
              style={styles.input}
            />

            {/* 记住密码和离线使用 */}
            <View style={styles.checkboxRow}>
              <View style={styles.checkboxContainer}>
                <Checkbox.Android
                  status={rememberPassword ? 'checked' : 'unchecked'}
                  onPress={() => setRememberPassword(!rememberPassword)}
                  disabled={loading}
                />
                <Text onPress={() => setRememberPassword(!rememberPassword)}>
                  记住密码
                </Text>
              </View>

              <View style={styles.checkboxContainer}>
                <Checkbox.Android
                  status={isOffline ? 'checked' : 'unchecked'}
                  onPress={() => {
                    setIsOffline(!isOffline);
                    if (!isOffline) {
                      // 切换到离线模式
                      setLoginMode(LoginMode.OFFLINE);
                    } else {
                      setLoginMode(LoginMode.ONLINE);
                      loadCaptcha();
                    }
                  }}
                  disabled={loading}
                />
                <Text
                  onPress={() => {
                    setIsOffline(!isOffline);
                    if (!isOffline) {
                      setLoginMode(LoginMode.OFFLINE);
                    } else {
                      setLoginMode(LoginMode.ONLINE);
                      loadCaptcha();
                    }
                  }}
                >
                  离线使用
                </Text>
              </View>
            </View>

            {/* 登录按钮 */}
            <Button
              mode="contained"
              onPress={handleLogin}
              loading={loading}
              disabled={loading}
              style={styles.loginButton}
              contentStyle={styles.loginButtonContent}
            >
              登录
            </Button>
          </Surface>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* 网络配置弹窗 */}
      <Portal>
        <Dialog
          visible={showServerDialog}
          onDismiss={() => {
            setShowServerDialog(false);
            setIpError('');
            setPortError('');
          }}
          style={styles.dialog}
        >
          <Dialog.Title>网络配置</Dialog.Title>
          <Dialog.Content>
            <TextInput
              label="服务器IP"
              value={serverIp}
              onChangeText={(text) => {
                setServerIp(text);
                setIpError('');
              }}
              mode="outlined"
              error={!!ipError}
              style={styles.dialogInput}
            />
            {ipError ? <Text style={styles.errorText}>{ipError}</Text> : null}

            <TextInput
              label="服务端口"
              value={serverPort}
              onChangeText={(text) => {
                setServerPort(text);
                setPortError('');
              }}
              mode="outlined"
              error={!!portError}
              style={styles.dialogInput}
            />
            {portError ? <Text style={styles.errorText}>{portError}</Text> : null}
          </Dialog.Content>
          <Dialog.Actions>
            <Button
              onPress={() => {
                setShowServerDialog(false);
                setIpError('');
                setPortError('');
              }}
            >
              取消
            </Button>
            <Button onPress={handleSaveServerConfig}>确定</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </CustomScaffold>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  background: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
    backgroundColor: '#3562FE',
  },
  networkConfigBtn: {
    alignSelf: 'flex-end',
    padding: 12,
  },
  networkConfigText: {
    color: '#fff',
    fontSize: 14,
  },
  title: {
    color: '#fff',
    marginTop: 80,
    marginBottom: 40,
    paddingHorizontal: 24,
  },
  formContainer: {
    marginHorizontal: 24,
    padding: 24,
    borderRadius: 12,
    backgroundColor: 'transparent',
  },
  input: {
    marginBottom: 16,
    backgroundColor: '#fff',
  },
  captchaRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  captchaInput: {
    flex: 1,
    marginRight: 12,
    backgroundColor: '#fff',
  },
  captchaImageContainer: {
    width: 100,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 4,
  },
  captchaImage: {
    width: '100%',
    height: '100%',
  },
  captchaPlaceholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captchaPlaceholderText: {
    color: '#999',
    fontSize: 12,
  },
  checkboxRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  loginButton: {
    marginBottom: 8,
  },
  loginButtonContent: {
    paddingVertical: 8,
  },
  dialog: {
    borderRadius: 12,
  },
  dialogInput: {
    marginBottom: 16,
    backgroundColor: '#f5f5f5',
  },
  errorText: {
    color: '#F44336',
    fontSize: 12,
    marginTop: -8,
    marginBottom: 8,
  },
});
