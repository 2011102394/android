// 个人中心页面
import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { List, Avatar, Divider, useTheme } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CustomScaffold } from '../../components/CustomScaffold';
import { useAuthStore } from '../../stores/authStore';
import { storage } from '../../utils/storage';

export function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { userInfo, logout } = useAuthStore();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <CustomScaffold>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: insets.bottom + 70 }}
      >
        {/* 用户信息卡片 */}
        <View style={styles.userCard}>
          <Avatar.Text
            size={80}
            label={userInfo?.nickName?.substring(0, 1) || 'U'}
            style={styles.avatar}
          />
          <List.Item
            title={userInfo?.nickName || '未知用户'}
            description={userInfo?.userName || ''}
            style={styles.userInfo}
          />
        </View>

        <Divider />

        {/* 菜单列表 */}
        <List.Item
          title="个人信息"
          description="查看和编辑个人信息"
          left={(props) => <List.Icon {...props} icon="account" />}
          right={(props) => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => {}}
        />
        <Divider />

        <List.Item
          title="网络配置"
          description="设置服务器地址和端口"
          left={(props) => <List.Icon {...props} icon="server-network" />}
          right={(props) => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => {}}
        />
        <List.Item
          title="数据同步"
          description="同步盘点任务和数据"
          left={(props) => <List.Icon {...props} icon="sync" />}
          right={(props) => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => {}}
        />
        <Divider />

        <List.Item
          title="关于"
          description="版本信息和使用说明"
          left={(props) => <List.Icon {...props} icon="information" />}
          right={(props) => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => {}}
        />
        <Divider />

        <List.Item
          title="退出登录"
          titleStyle={{ color: theme.colors.error }}
          left={(props) => (
            <List.Icon {...props} icon="logout" color={theme.colors.error} />
          )}
          onPress={handleLogout}
        />
      </ScrollView>
    </CustomScaffold>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
  },
  avatar: {
    marginRight: 16,
  },
  userInfo: {
    flex: 1,
  },
});
