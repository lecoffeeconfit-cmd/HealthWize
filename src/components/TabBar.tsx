import { Pressable, ScrollView, Text } from 'react-native';

import { goalTabs } from '../data/healthData';
import { styles } from '../styles';
import type { GoalKey } from '../types/health';

type TabBarProps = {
  activeTab: GoalKey;
  onChangeTab: (tab: GoalKey) => void;
};

export function TabBar({ activeTab, onChangeTab }: TabBarProps) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabs}>
      {goalTabs.map((tab) => (
        <Pressable
          key={tab.key}
          onPress={() => onChangeTab(tab.key)}
          style={[styles.tab, activeTab === tab.key && styles.activeTab]}
        >
          <Text style={[styles.tabText, activeTab === tab.key && styles.activeTabText]}>{tab.label}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}
