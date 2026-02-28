// 任务详情页面（占位）
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CustomScaffold } from '../../components/CustomScaffold';

export function TaskDetailScreen({ route }: any) {
  const insets = useSafeAreaInsets();
  const { taskId } = route.params || {};

  return (
    <CustomScaffold>
      <View style={styles.container}>
        <Text variant="titleMedium">任务详情</Text>
        <Text>任务 ID: {taskId}</Text>
        <Text style={styles.placeholder}>
          此页面正在开发中...
        </Text>
      </View>
    </CustomScaffold>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholder: {
    marginTop: 16,
    color: '#999',
  },
});
