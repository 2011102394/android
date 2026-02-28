// 消息提示组件
import React, { useEffect } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { Snackbar, Text } from 'react-native-paper';
import { useMessageStore } from '../stores/messageStore';
import { MessageType } from '../types/common';

export function MessageManager() {
  const { messages, removeMessage } = useMessageStore();
  const visible = messages.length > 0;
  const currentMessage = messages[messages.length - 1];

  const onDismiss = () => {
    if (currentMessage) {
      removeMessage(currentMessage.id);
    }
  };

  // 根据消息类型设置颜色
  const getMessageStyle = (type: MessageType) => {
    switch (type) {
      case MessageType.SUCCESS:
        return { backgroundColor: '#4CAF50' };
      case MessageType.ERROR:
        return { backgroundColor: '#F44336' };
      case MessageType.WARNING:
        return { backgroundColor: '#FF9800' };
      default:
        return { backgroundColor: '#2196F3' };
    }
  };

  if (!currentMessage) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Snackbar
        visible={visible}
        onDismiss={onDismiss}
        duration={currentMessage.duration || 3000}
        style={[styles.snackbar, getMessageStyle(currentMessage.type)]}
        action={{
          label: '关闭',
          onPress: onDismiss,
        }}
      >
        <Text style={styles.message}>{currentMessage.message}</Text>
      </Snackbar>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 80,
    left: 0,
    right: 0,
    zIndex: 9999,
  },
  snackbar: {
    marginHorizontal: 16,
    borderRadius: 8,
  },
  message: {
    color: '#fff',
  },
});
