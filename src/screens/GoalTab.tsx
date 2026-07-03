import { useEffect, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { Disclaimer } from '../components/Disclaimer';
import { GlassGradient } from '../components/GlassGradient';
import { RecommendationCard } from '../components/RecommendationCard';
import type { ResearchSearchResponse } from '../services/api';
import { styles } from '../styles';
import type { Goal } from '../types/health';

type GoalTabProps = {
  goal: Goal;
  bio: string;
  selectedIds: string[];
  toggleFood: (id: string) => void;
  researchResult?: ResearchSearchResponse;
  isResearchLoading?: boolean;
  onRunResearch?: () => Promise<void>;
};

export function GoalTab({
  goal,
  bio,
  selectedIds,
  toggleFood,
  researchResult,
  isResearchLoading = false,
  onRunResearch,
}: GoalTabProps) {
  const topFive = goal.recommendations.slice(0, 5);
  const [researchMessage, setResearchMessage] = useState('');
  const [attemptedResearchKey, setAttemptedResearchKey] = useState('');

  useEffect(() => {
    if (!goal.isCustom || !onRunResearch || researchResult || isResearchLoading || attemptedResearchKey === goal.key) {
      return;
    }

    let isMounted = true;
    setAttemptedResearchKey(goal.key);
    setResearchMessage('');
    onRunResearch().catch((error) => {
      if (isMounted) {
        setResearchMessage(error instanceof Error ? error.message : 'Live research could not be retrieved.');
      }
    });

    return () => {
      isMounted = false;
    };
  }, [attemptedResearchKey, goal.key, goal.isCustom, isResearchLoading, onRunResearch, researchResult]);

  const retryResearch = () => {
    if (!onRunResearch) {
      return;
    }
    setAttemptedResearchKey(goal.key);
    setResearchMessage('');
    onRunResearch().catch((error) => {
      setResearchMessage(error instanceof Error ? error.message : 'Live research could not be retrieved.');
    });
  };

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

      {goal.isCustom && (
        <View style={styles.panel}>
          <Text style={styles.sectionTitle}>Research setup</Text>
          <Text style={styles.sectionIntro}>
            Selected scholarly and trusted-web indexes. Live retrieved source counts require the production backend.
          </Text>
          <Text style={styles.muted}>Selected indexes: {goal.researchSources?.join(', ') || 'No sources selected'}</Text>
          <Text style={styles.muted}>Live sources retrieved: {researchResult?.sourceCount ?? 0}</Text>
          <Text style={styles.muted}>Filters: {goal.evidenceFilters?.join(', ') || 'No filters selected'}</Text>
          <Pressable onPress={retryResearch} style={styles.createTabButton}>
            <GlassGradient variant="primary" />
            <Text style={styles.createTabButtonText}>{isResearchLoading ? 'Searching...' : 'Refresh live research'}</Text>
          </Pressable>
          {researchMessage ? <Text style={styles.authInlineMessage}>{researchMessage}</Text> : null}
          {researchResult?.warnings.length ? (
            <Text style={styles.authInlineMessage}>{researchResult.warnings.join(' ')}</Text>
          ) : null}
        </View>
      )}

      {goal.isCustom && researchResult && (
        <View style={styles.panel}>
          <Text style={styles.sectionTitle}>Live research results</Text>
          <Text style={styles.sectionIntro}>
            Retrieved from the backend for {researchResult.issue}. Review sources with a qualified clinician before acting.
          </Text>
          {researchResult.results.length === 0 ? (
            <Text style={styles.muted}>No live results were returned for this query.</Text>
          ) : (
            researchResult.results.map((result) => (
              <View key={result.id} style={styles.stackRow}>
                <View style={styles.customTabCopy}>
                  <Text style={styles.stackName}>{result.title}</Text>
                  <Text style={styles.muted}>
                    {result.sourceName}
                    {result.publishedDate ? ` - ${result.publishedDate}` : ''}
                    {result.evidenceType ? ` - ${result.evidenceType}` : ''}
                  </Text>
                  {result.summary ? <Text style={styles.sectionIntro}>{result.summary}</Text> : null}
                  {result.url ? <Text style={styles.sourceText}>{result.url}</Text> : null}
                </View>
              </View>
            ))
          )}
        </View>
      )}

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
