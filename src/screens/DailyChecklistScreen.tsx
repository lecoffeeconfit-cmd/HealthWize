import { Pressable, ScrollView, Text, View } from 'react-native';

import { Disclaimer } from '../components/Disclaimer';
import { GlassGradient } from '../components/GlassGradient';
import { calculateCompletion } from '../utils/dailyHealth';
import { styles } from '../styles';
import type { DailyHealthItem, UserHealthStreak } from '../types/health';

type DailyChecklistScreenProps = {
  items: DailyHealthItem[];
  streak: UserHealthStreak;
  onToggleItem: (id: string) => void;
  onRegenerate: () => void;
};

const sourceLabels: Record<DailyHealthItem['source_type'], string> = {
  bio: 'From your bio',
  plan: 'From your plan',
  article: 'From saved article',
  default: 'General default',
};

export function DailyChecklistScreen({ items, streak, onToggleItem, onRegenerate }: DailyChecklistScreenProps) {
  const checkin = calculateCompletion(items);
  const completedLabel = `${checkin.completed_items}/${checkin.total_items || 0}`;

  return (
    <ScrollView
      contentContainerStyle={styles.contentContainer}
      style={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.dailyHero}>
        <View style={styles.dailyHeroTopRow}>
          <View>
            <Text style={styles.searchLabel}>Daily checklist ✨</Text>
            <Text style={styles.dailyHeroTitle}>Today's Health Plan</Text>
          </View>
          <View style={styles.streakBadge}>
            <Text style={styles.streakIcon}>🔥</Text>
            <Text style={styles.streakValue}>{streak.current_streak}</Text>
            <Text style={styles.streakLabel}>day streak</Text>
          </View>
        </View>

        <View style={styles.dailyProgressRow}>
          <View>
            <Text style={styles.dailyPercent}>{checkin.completion_percentage}%</Text>
            <Text style={styles.dailyMeta}>{completedLabel} daily tasks complete</Text>
          </View>
          <View style={styles.dailyStreakStats}>
            <Text style={styles.dailyStreakStat}>{streak.longest_streak}</Text>
          <Text style={styles.dailyStreakLabel}>best 🏆</Text>
          </View>
          <View style={styles.dailyStreakStats}>
            <Text style={styles.dailyStreakStat}>{streak.total_successful_days}</Text>
          <Text style={styles.dailyStreakLabel}>wins 🌿</Text>
          </View>
        </View>

        <View style={styles.overallProgressTrack}>
          <View style={[styles.overallProgressFill, { width: `${checkin.completion_percentage}%` }]} />
        </View>

        <Text style={styles.dailySafetyText}>
          A day counts toward your streak when at least 80% of daily health items are complete.
        </Text>
      </View>

      <View style={styles.panel}>
        <View style={styles.dailySectionHeader}>
          <View style={styles.progressHeaderCopy}>
            <Text style={styles.sectionTitle}>Daily health items ✅</Text>
            <Text style={styles.sectionIntro}>
              General wellness targets based on your bio, saved plan, and available research notes.
            </Text>
          </View>
          <Pressable onPress={onRegenerate} style={styles.dailyRegenerateButton}>
            <GlassGradient variant="primary" />
            <Text style={styles.dailyRegenerateText}>Refresh</Text>
          </Pressable>
        </View>

        {items.length === 0 ? (
          <View style={styles.dailyEmptyState}>
            <Text style={styles.dailyEmptyTitle}>No daily plan yet</Text>
            <Text style={styles.dailyEmptyText}>
              Add profile details, choose health goals, or save plan items to generate daily health tasks.
            </Text>
          </View>
        ) : (
          items.map((item) => (
            <View key={item.id} style={[styles.dailyItemCard, item.is_completed && styles.dailyItemCardDone]}>
              <Pressable
                onPress={() => onToggleItem(item.id)}
                style={[styles.dailyCheckbox, item.is_completed && styles.dailyCheckboxDone]}
              >
                {item.is_completed ? <GlassGradient variant="active" /> : null}
                <Text style={[styles.dailyCheckboxText, item.is_completed && styles.dailyCheckboxTextDone]}>
                  {item.is_completed ? 'Done' : ''}
                </Text>
              </Pressable>
              <View style={styles.dailyItemCopy}>
                <View style={styles.dailyItemTitleRow}>
                  <Text style={styles.dailyItemTitle}>{item.title}</Text>
                  <Text style={styles.dailySourcePill}>{sourceLabels[item.source_type]}</Text>
                </View>
                <Text style={styles.dailyItemDescription}>{item.description}</Text>
                <Text style={styles.dailyTarget}>
                  Target: {formatTarget(item.target_amount)} {item.target_unit}
                </Text>
              </View>
            </View>
          ))
        )}
      </View>

      <View style={styles.disclaimer}>
        <Text style={styles.disclaimerText}>HealthWize provides general wellness guidance, not medical advice.</Text>
      </View>
      <Disclaimer />
    </ScrollView>
  );
}

function formatTarget(value: number) {
  return Number.isInteger(value) ? `${value}` : value.toFixed(1);
}
