import { ScrollView, Text, View } from 'react-native';

import { RecommendationCard } from '../components/RecommendationCard';
import { goals } from '../data/healthData';
import { styles } from '../styles';
import type { Recommendation } from '../types/health';

type TotalTabProps = {
  selectedItems: Recommendation[];
  selectedIds: string[];
  toggleFood: (id: string) => void;
};

export function TotalTab({ selectedItems, selectedIds, toggleFood }: TotalTabProps) {
  const topByGoal = goals.flatMap((goal) =>
    goal.recommendations.slice(0, 3).map((item) => ({ ...item, goal: goal.label })),
  );

  return (
    <ScrollView
      contentContainerStyle={styles.contentContainer}
      style={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.panel}>
        <Text style={styles.sectionTitle}>Combined prevention plan</Text>
        <Text style={styles.sectionIntro}>Your strongest overlapping ideas, grouped into a daily stack.</Text>
        <Text style={styles.muted}>
          The app compiles the strongest overlapping foods, vitamins, amino acids, and habits across every active tab.
        </Text>
      </View>

      {topByGoal.map((item, index) => (
        <RecommendationCard
          key={`${item.goal}-${item.id}`}
          item={item}
          rank={index + 1}
          isSelected={selectedIds.includes(item.id)}
          onToggle={() => toggleFood(item.id)}
          goalLabel={item.goal}
        />
      ))}

      <View style={styles.panel}>
        <Text style={styles.sectionTitle}>Saved to main bio</Text>
        <Text style={styles.muted}>
          {selectedItems.length} active additions are now counted toward the user's actual diet profile.
        </Text>
      </View>
    </ScrollView>
  );
}
