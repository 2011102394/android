// 首页
import React, { useEffect } from 'react';
import { View, StyleSheet, ScrollView, Image } from 'react-native';
import { Text, Card, Surface } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { useAuthStore } from '../../stores/authStore';
import { CustomScaffold } from '../../components/CustomScaffold';
import { Formatter } from '../../utils/formatter';

export function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { userInfo, loginMode } = useAuthStore();

  return (
    <CustomScaffold>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: insets.bottom + 70 }}
      >
        {/* 头部区域 */}
        <Surface style={styles.header} elevation={2}>
          <View style={styles.userInfo}>
            <Image
              source={{ uri: 'https://via.placeholder.com/60' }}
              style={styles.avatar}
            />
            <View style={styles.userText}>
              <Text variant="titleMedium" style={styles.welcomeText}>
                欢迎您, {userInfo?.nickName || '用户'}
              </Text>
              {userInfo?.loginDate && (
                <Text variant="bodySmall" style={styles.loginTime}>
                  登录时间: {Formatter.datetime(userInfo.loginDate)}
                </Text>
              )}
              <Text variant="bodySmall" style={styles.loginMode}>
                模式: {loginMode === 'online' ? '在线' : '离线'}
              </Text>
            </View>
          </View>
        </Surface>

        {/* 统计卡片 */}
        <View style={styles.statsContainer}>
          <Card style={styles.statCard}>
            <Card.Content>
              <Icon name="file-document-outline" size={32} color="#3562FE" />
              <Text variant="headlineMedium" style={styles.statNumber}>
                0
              </Text>
              <Text variant="bodyMedium" style={styles.statLabel}>
                待盘点任务
              </Text>
            </Card.Content>
          </Card>

          <Card style={styles.statCard}>
            <Card.Content>
              <Icon name="check-circle-outline" size={32} color="#4CAF50" />
              <Text variant="headlineMedium" style={styles.statNumber}>
                0
              </Text>
              <Text variant="bodyMedium" style={styles.statLabel}>
                已完成任务
              </Text>
            </Card.Content>
          </Card>

          <Card style={styles.statCard}>
            <Card.Content>
              <Icon name="clock-outline" size={32} color="#FF9800" />
              <Text variant="headlineMedium" style={styles.statNumber}>
                0
              </Text>
              <Text variant="bodyMedium" style={styles.statLabel}>
                进行中任务
              </Text>
            </Card.Content>
          </Card>
        </View>

        {/* 快捷操作 */}
        <View style={styles.quickActions}>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            快捷操作
          </Text>
          <View style={styles.actionButtons}>
            <Card style={styles.actionCard} mode="elevated">
              <Card.Content style={styles.actionContent}>
                <Icon name="barcode-scan" size={28} color="#3562FE" />
                <Text variant="bodyMedium">开始盘点</Text>
              </Card.Content>
            </Card>
            <Card style={styles.actionCard} mode="elevated">
              <Card.Content style={styles.actionContent}>
                <Icon name="sync" size={28} color="#4CAF50" />
                <Text variant="bodyMedium">同步数据</Text>
              </Card.Content>
            </Card>
            <Card style={styles.actionCard} mode="elevated">
              <Card.Content style={styles.actionContent}>
                <Icon name="cog" size={28} color="#FF9800" />
                <Text variant="bodyMedium">系统设置</Text>
              </Card.Content>
            </Card>
          </View>
        </View>
      </ScrollView>
    </CustomScaffold>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    margin: 16,
    borderRadius: 12,
    overflow: 'hidden',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 16,
  },
  userText: {
    flex: 1,
  },
  welcomeText: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  loginTime: {
    color: '#666',
    marginBottom: 2,
  },
  loginMode: {
    color: '#3562FE',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  statNumber: {
    fontWeight: 'bold',
    marginVertical: 8,
  },
  statLabel: {
    color: '#666',
  },
  quickActions: {
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 16,
  },
  actionButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -8,
  },
  actionCard: {
    width: '31%',
    margin: '1%',
  },
  actionContent: {
    alignItems: 'center',
    paddingVertical: 20,
  },
});
