import { ScrollView, Text, View } from 'react-native';

import { Disclaimer } from '../components/Disclaimer';
import { RecommendationCard } from '../components/RecommendationCard';
import { styles } from '../styles';
import type { Goal } from '../types/health';

type GoalTabProps = {
  goal: Goal;
  bio: string;
  selectedIds: string[];
  toggleFood: (id: string) => void;
};

export function GoalTab({ goal, bio, selectedIds, toggleFood }: GoalTabProps) {
  const topFive = goal.recommendations.slice(0, 5);

  return (
    <ScrollView
      contentContainerStyle={styles.contentContainer}
      style={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.searchPanel}>
        <Text style={styles.searchLabel}>{goal.isCustom ? 'Custom health tab' : 'Research request'}</Text>
        <Text style={styles.searchText}>{goal.query}</Text>
        <Text style={styles.sourceText}>{goal.searched}</Text>
      </View>

      <View style={styles.issueHeader}>
        <View>
          <Text style={styles.sectionTitle}>{goal.isCustom ? 'Starter plan' : 'Top options'}</Text>
          <Text style={styles.muted}>
            {goal.isCustom
              ? `Built from your issue: ${goal.issue}. Use this as an education map, not a diagnosis or treatment plan.`
              : `Cross-referenced with bio: ${bio.includes('reflux') ? 'reflux flagged' : 'no major conflict flagged'}`}
          </Text>
        </View>
      </View>

      {topFive.map((item, index) => (
        <RecommendationCard
          key={item.id}
          item={item}
          rank={index + 1}
          isSelected={selectedIds.includes(item.id)}
          onToggle={() => toggleFood(item.id)}
        />
      ))}

      <Disclaimer />
    </ScrollView>
  );
}
