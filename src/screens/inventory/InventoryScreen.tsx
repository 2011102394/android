// 盘点页面
import React, { useEffect } from 'react';
import { View, StyleSheet, ScrollView, FlatList } from 'react-native';
import { Text, Card, FAB, SegmentedButtons, Searchbar } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { CustomScaffold } from '../../components/CustomScaffold';
import { TaskStatus, InventoryTask } from '../../types/inventory';
import { TaskStatusLabels } from '../../constants/enum';

export function InventoryScreen({ navigation }: any) {
  const insets = useSafeAreaInsets();
  const [selectedStatus, setSelectedStatus] = React.useState<string>('all');
  const [searchQuery, setSearchQuery] = React.useState('');

  // 示例数据
  const tasks: InventoryTask[] = [];

  const filteredTasks = tasks.filter((task: InventoryTask) => {
    const matchStatus = selectedStatus === 'all' || task.checkStatus === selectedStatus;
    const matchSearch = task.taskCode.toLowerCase().includes(searchQuery.toLowerCase());
    return matchStatus && matchSearch;
  });

  const renderTask = ({ item }: any) => (
    <Card style={styles.taskCard} mode="elevated">
      <Card.Content>
        <View style={styles.taskHeader}>
          <Text variant="titleMedium" style={styles.taskCode}>
            {item.taskCode}
          </Text>
          <Text
            variant="bodySmall"
            style={[
              styles.taskStatus,
              {
                backgroundColor:
                  item.checkStatus === '0'
                    ? '#FFF3E0'
                    : item.checkStatus === '1'
                    ? '#E3F2FD'
                    : '#E8F5E9',
                color:
                  item.checkStatus === '0'
                    ? '#FF9800'
                    : item.checkStatus === '1'
                    ? '#2196F3'
                    : '#4CAF50',
              },
            ]}
          >
            {TaskStatusLabels[item.checkStatus]}
          </Text>
        </View>
        <View style={styles.taskInfo}>
          <View style={styles.infoItem}>
            <Icon name="barcode" size={16} color="#666" />
            <Text variant="bodyMedium" style={styles.infoText}>
              总资产: {item.totalAsset}
            </Text>
          </View>
          <View style={styles.infoItem}>
            <Icon name="check-circle" size={16} color="#4CAF50" />
            <Text variant="bodyMedium" style={styles.infoText}>
              已盘点: {item.checkedAsset}
            </Text>
          </View>
          <View style={styles.infoItem}>
            <Icon name="alert-circle" size={16} color="#F44336" />
            <Text variant="bodyMedium" style={styles.infoText}>
              差异: {item.diffAsset || 0}
            </Text>
          </View>
        </View>
        <Text variant="bodySmall" style={styles.taskTime}>
          时间: {item.startTime?.substring(0, 10)} ~ {item.endTime?.substring(0, 10)}
        </Text>
      </Card.Content>
    </Card>
  );

  return (
    <CustomScaffold>
      <View style={styles.container}>
        {/* 状态筛选 */}
        <View style={styles.filterContainer}>
          <SegmentedButtons
            value={selectedStatus}
            onValueChange={setSelectedStatus}
            buttons={[
              { value: 'all', label: '全部' },
              { value: '0', label: '未开始' },
              { value: '1', label: '进行中' },
              { value: '2', label: '已结束' },
            ]}
            style={styles.segmentedButtons}
          />
        </View>

        {/* 搜索框 */}
        <View style={styles.searchContainer}>
          <Searchbar
            placeholder="搜索任务编号..."
            onChangeText={setSearchQuery}
            value={searchQuery}
            style={styles.searchbar}
          />
        </View>

        {/* 任务列表 */}
        {filteredTasks.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Icon name="inbox-outline" size={64} color="#ccc" />
            <Text variant="titleMedium" style={styles.emptyText}>
              暂无盘点任务
            </Text>
            <Text variant="bodyMedium" style={styles.emptyHint}>
              请先同步数据或联系管理员分配任务
            </Text>
          </View>
        ) : (
          <FlatList
            data={filteredTasks}
            renderItem={renderTask}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={[
              styles.listContent,
              { paddingBottom: insets.bottom + 80 },
            ]}
            showsVerticalScrollIndicator={false}
          />
        )}

        {/* 浮动按钮 - 同步数据 */}
        <FAB
          icon="sync"
          style={[styles.fab, { bottom: insets.bottom + 70 }]}
          onPress={() => {}}
          label="同步"
        />
      </View>
    </CustomScaffold>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  filterContainer: {
    padding: 16,
    paddingBottom: 8,
  },
  segmentedButtons: {
    backgroundColor: '#fff',
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  searchbar: {
    elevation: 2,
  },
  listContent: {
    padding: 16,
    paddingTop: 0,
  },
  taskCard: {
    marginBottom: 12,
  },
  taskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  taskCode: {
    fontWeight: 'bold',
  },
  taskStatus: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    overflow: 'hidden',
  },
  taskInfo: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  infoText: {
    marginLeft: 4,
    color: '#666',
  },
  taskTime: {
    color: '#999',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    marginTop: 16,
    color: '#999',
  },
  emptyHint: {
    marginTop: 8,
    color: '#ccc',
  },
  fab: {
    position: 'absolute',
    right: 16,
    backgroundColor: '#3562FE',
  },
});
