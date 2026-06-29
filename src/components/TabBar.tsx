import { Pressable, ScrollView, Text } from 'react-native';

import { styles } from '../styles';
import type { GoalKey } from '../types/health';

type TabBarProps = {
  activeTab: GoalKey;
  onChangeTab: (tab: GoalKey) => void;
  tabs: { key: GoalKey; label: string }[];
};

export function TabBar({ activeTab, onChangeTab, tabs }: TabBarProps) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabs}>
      {tabs.map((tab) => (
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
