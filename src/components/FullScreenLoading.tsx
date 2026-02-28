// 全屏加载组件
import React from 'react';
import { View, StyleSheet, Modal } from 'react-native';
import { ActivityIndicator, Text } from 'react-native-paper';

interface FullScreenLoadingProps {
  visible: boolean;
  message?: string;
}

export function FullScreenLoading({ visible, message }: FullScreenLoadingProps) {
  return (
    <Modal visible={visible} transparent animationType="none">
      <View style={styles.container}>
        <View style={styles.content}>
          <ActivityIndicator size="large" color="#3562FE" />
          {message && <Text style={styles.message}>{message}</Text>}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 12,
    alignItems: 'center',
    minWidth: 120,
  },
  message: {
    marginTop: 16,
    fontSize: 14,
    color: '#666',
  },
});
