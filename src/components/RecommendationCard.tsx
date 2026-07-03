import { Pressable, Text, View } from 'react-native';

import { styles } from '../styles';
import type { Recommendation } from '../types/health';
import { GlassGradient } from './GlassGradient';
import { InfoList } from './InfoList';

type RecommendationCardProps = {
  item: Recommendation;
  rank: number;
  isSelected: boolean;
  onToggle: () => void;
  goalLabel?: string;
};

export function RecommendationCard({ item, rank, isSelected, onToggle, goalLabel }: RecommendationCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.cardTop}>
        <View style={styles.rankBadge}>
          <Text style={styles.rankText}>{rank}</Text>
        </View>
        <View style={styles.cardTitleWrap}>
          <Text style={styles.cardTitle}>{item.name}</Text>
          <Text style={styles.cardMeta}>
            {goalLabel ? `${goalLabel} - ` : ''}
            {item.category} - {item.sourceCount} sources
          </Text>
        </View>
        <View style={styles.percentBlock}>
          <Text style={styles.percentText}>{item.protection}%</Text>
          <Text style={styles.percentLabel}>effect signal</Text>
        </View>
      </View>

      <View style={styles.confidenceTrack}>
        <View style={[styles.confidenceFill, { width: `${item.confidence}%` }]} />
      </View>
      <Text style={styles.confidenceLabel}>{item.confidence}% evidence confidence</Text>

      <Text style={styles.bodyText}>{item.explanation}</Text>
      <Text style={styles.amountText}>Optimal amount: {item.amount}</Text>
      <Text style={styles.amountText}>Best form: {item.bestForm}</Text>

      <View style={styles.columns}>
        <InfoList title="Minor risks" items={item.risks} tone="risk" />
        <InfoList title="Added benefits" items={item.benefits} tone="benefit" />
      </View>

      <View style={styles.warningBox}>
        <Text style={styles.warningTitle}>May not fit if:</Text>
        <Text style={styles.warningText}>{item.avoidIf.join(', ')}</Text>
      </View>

      <Pressable onPress={onToggle} style={[styles.addButton, isSelected && styles.addedButton]}>
        <GlassGradient variant={isSelected ? 'active' : 'primary'} />
        <Text style={[styles.addButtonText, isSelected && styles.addedButtonText]}>
          {isSelected ? 'Added to bio diet' : 'Add to main bio'}
        </Text>
      </Pressable>
    </View>
  );
}
