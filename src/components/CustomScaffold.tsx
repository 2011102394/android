// 自定义页面容器组件
import React from 'react';
import { View, StyleSheet, StatusBar, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MessageManager } from './MessageManager';
import { FullScreenLoading } from './FullScreenLoading';

interface CustomScaffoldProps {
  children: React.ReactNode;
  loading?: boolean;
  loadingMessage?: string;
}

export function CustomScaffold({ children, loading, loadingMessage }: CustomScaffoldProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      {children}
      <MessageManager />
      <FullScreenLoading visible={loading || false} message={loadingMessage} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});
