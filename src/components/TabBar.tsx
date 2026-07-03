import { Pressable, ScrollView, Text, View } from 'react-native';

import { GlassGradient } from './GlassGradient';
import { styles } from '../styles';
import type { GoalKey } from '../types/health';

type TabBarProps = {
  activeTab: GoalKey;
  onChangeTab: (tab: GoalKey) => void;
  tabs: { key: GoalKey; label: string }[];
};

export function TabBar({ activeTab, onChangeTab, tabs }: TabBarProps) {
  return (
    <View style={styles.tabsDock}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabs}
        contentContainerStyle={styles.tabsContent}
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;

          return (
            <Pressable
              key={tab.key}
              onPress={() => onChangeTab(tab.key)}
              style={[styles.tab, isActive && styles.activeTab]}
            >
              <GlassGradient variant={isActive ? 'active' : 'soft'} />
              <Text style={[styles.tabIcon, isActive && styles.activeTabIcon]}>{iconForTab(tab.key)}</Text>
              <Text style={[styles.tabText, isActive && styles.activeTabText]} numberOfLines={1}>
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

function iconForTab(key: GoalKey) {
  if (key === 'bio') return '🏠';
  if (key === 'daily') return '✅';
  if (key === 'add') return '➕';
  if (key === 'total') return '📊';
  if (key === 'heart') return '❤️';
  if (key === 'sleep') return '🌙';
  if (key === 'mental-anxiety' || key === 'mental-happiness') return '🙂';
  if (key === 'mental-memory-short' || key === 'mental-memory-long' || key === 'mental-focus') return '✨';
  if (key === 'metabolic') return '⚡';
  if (key === 'colon') return '🌿';
  return '•';
}
