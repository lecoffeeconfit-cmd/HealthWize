import { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';

import { GlassGradient } from '../components/GlassGradient';
import {
  defaultEvidenceFilters,
  defaultResearchSources,
  evidenceFilterOptions,
  focusOptions,
  researchSourceOptions,
} from '../data/healthData';
import { styles } from '../styles';
import type {
  EvidenceFilterKey,
  Goal,
  GoalIntent,
  GoalIntensity,
  HealthGoalKey,
  ResearchSourceKey,
} from '../types/health';

type AddTabScreenProps = {
  selectedGoalKeys: HealthGoalKey[];
  customGoals: Goal[];
  toggleGoal: (key: HealthGoalKey) => void;
  addCustomGoal: (
    issue: string,
    intent: GoalIntent,
    intensity: GoalIntensity,
    researchSources: ResearchSourceKey[],
    evidenceFilters: EvidenceFilterKey[],
  ) => void;
  removeCustomGoal: (key: HealthGoalKey) => void;
};

export function AddTabScreen({
  selectedGoalKeys,
  customGoals,
  toggleGoal,
  addCustomGoal,
  removeCustomGoal,
}: AddTabScreenProps) {
  const [customIssue, setCustomIssue] = useState('');
  const [customIntent, setCustomIntent] = useState<GoalIntent>('manage');
  const [customIntensity, setCustomIntensity] = useState<GoalIntensity>('steady');
  const [selectedSources, setSelectedSources] = useState<ResearchSourceKey[]>(defaultResearchSources);
  const [selectedFilters, setSelectedFilters] = useState<EvidenceFilterKey[]>(defaultEvidenceFilters);
  const [customIssueMessage, setCustomIssueMessage] = useState('');

  const toggleSource = (key: ResearchSourceKey) => {
    setSelectedSources((current) => {
      if (current.includes(key)) {
        return current.length === 1 ? current : current.filter((item) => item !== key);
      }

      return [...current, key];
    });
  };

  const toggleFilter = (key: EvidenceFilterKey) => {
    setSelectedFilters((current) => {
      if (current.includes(key)) {
        return current.length === 1 ? current : current.filter((item) => item !== key);
      }

      return [...current, key];
    });
  };

  const submitCustomGoal = () => {
    if (customIssue.trim().length < 2) {
      setCustomIssueMessage('Type a health issue, symptom, or goal first.');
      return;
    }

    addCustomGoal(customIssue, customIntent, customIntensity, selectedSources, selectedFilters);
    setCustomIssue('');
    setCustomIssueMessage('');
  };

  return (
    <ScrollView
      contentContainerStyle={styles.contentContainer}
      style={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.panel}>
        <Text style={styles.sectionTitle}>Create a health tab</Text>
        <Text style={styles.sectionIntro}>
          Add a tab for any issue in natural language, then choose what kind of educational plan you want.
        </Text>
        <TextInput
          value={customIssue}
          onChangeText={setCustomIssue}
          placeholder="Example: migraines, high blood pressure, PCOS, IBS, knee pain..."
          placeholderTextColor="#8D879B"
          style={styles.customIssueInput}
        />
        <Text style={styles.inputGroupLabel}>Goal</Text>
        <View style={styles.segmentedRow}>
          {[
            { key: 'prevent', label: 'Prevent risk' },
            { key: 'manage', label: 'Manage' },
            { key: 'learn', label: 'Learn care options' },
          ].map((item) => (
            <Pressable
              key={item.key}
              onPress={() => setCustomIntent(item.key as GoalIntent)}
              style={[styles.segmentButton, customIntent === item.key && styles.segmentButtonActive]}
            >
              {customIntent === item.key ? <GlassGradient variant="active" /> : null}
              <Text style={[styles.segmentText, customIntent === item.key && styles.segmentTextActive]}>
                {item.label}
              </Text>
            </Pressable>
          ))}
        </View>
        <Text style={styles.inputGroupLabel}>Depth</Text>
        <View style={styles.segmentedRow}>
          {[
            { key: 'light', label: 'Light' },
            { key: 'steady', label: 'Steady' },
            { key: 'deep', label: 'Deep' },
          ].map((item) => (
            <Pressable
              key={item.key}
              onPress={() => setCustomIntensity(item.key as GoalIntensity)}
              style={[styles.segmentButton, customIntensity === item.key && styles.segmentButtonActive]}
            >
              {customIntensity === item.key ? <GlassGradient variant="active" /> : null}
              <Text style={[styles.segmentText, customIntensity === item.key && styles.segmentTextActive]}>
                {item.label}
              </Text>
            </Pressable>
          ))}
        </View>
        <Text style={styles.inputGroupLabel}>Scholarly and trusted web sources</Text>
        <View style={styles.researchSourceGrid}>
          {researchSourceOptions.map((source) => {
            const isSelected = selectedSources.includes(source.key);

            return (
              <Pressable
                key={source.key}
                onPress={() => toggleSource(source.key)}
                style={[styles.researchSourceCard, isSelected && styles.researchSourceCardActive]}
              >
                {isSelected ? <GlassGradient variant="soft" /> : null}
                <Text style={[styles.researchSourceGroup, isSelected && styles.researchSourceTitleActive]}>
                  {source.group}
                </Text>
                <Text style={[styles.researchSourceTitle, isSelected && styles.researchSourceTitleActive]}>
                  {source.label}
                </Text>
                <Text style={[styles.researchSourceText, isSelected && styles.researchSourceTextActive]}>
                  {source.description}
                </Text>
              </Pressable>
            );
          })}
        </View>
        <Text style={styles.inputGroupLabel}>Reliability filters</Text>
        <View style={styles.segmentedRow}>
          {evidenceFilterOptions.map((filter) => {
            const isSelected = selectedFilters.includes(filter.key);

            return (
              <Pressable
                key={filter.key}
                onPress={() => toggleFilter(filter.key)}
                style={[styles.segmentButton, isSelected && styles.segmentButtonActive]}
              >
                {isSelected ? <GlassGradient variant="soft" /> : null}
                <Text style={[styles.segmentText, isSelected && styles.segmentTextActive]}>{filter.label}</Text>
              </Pressable>
            );
          })}
        </View>
        <Pressable onPress={submitCustomGoal} style={styles.createTabButton}>
          <GlassGradient variant="primary" />
          <Text style={styles.createTabButtonText}>Create health tab</Text>
        </Pressable>
        {customIssueMessage ? <Text style={styles.authInlineMessage}>{customIssueMessage}</Text> : null}
        <Text style={styles.customIssueNote}>
          Custom tabs are educational previews. These source choices prepare the app for a backend that searches health
          journals, trusted medical websites, source metadata, citations, and contraindication checks in one place.
        </Text>
      </View>

      <View style={styles.panel}>
        <Text style={styles.sectionTitle}>Preset tabs</Text>
        <Text style={styles.sectionIntro}>Choose any common focus areas you want to add to the workspace.</Text>
        <View style={styles.focusOptionGrid}>
          {focusOptions.map((goal) => {
            const isSelected = selectedGoalKeys.includes(goal.key);

            return (
              <Pressable
                key={goal.key}
                onPress={() => toggleGoal(goal.key)}
                style={[styles.focusOption, isSelected && styles.focusOptionActive]}
              >
                {isSelected ? <GlassGradient variant="soft" /> : null}
                <Text style={[styles.focusOptionGroup, isSelected && styles.focusOptionGroupActive]}>
                  {goal.group}
                </Text>
                <Text style={[styles.focusOptionTitle, isSelected && styles.focusOptionTitleActive]}>
                  {goal.label}
                </Text>
                <Text style={[styles.focusOptionText, isSelected && styles.focusOptionTextActive]}>
                  {goal.description}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      {customGoals.length > 0 && (
        <View style={styles.panel}>
          <Text style={styles.sectionTitle}>Custom tabs</Text>
          <Text style={styles.sectionIntro}>Your natural-language health issues.</Text>
          {customGoals.map((goal) => (
            <View key={goal.key} style={styles.customTabRow}>
              <View style={styles.customTabCopy}>
                <Text style={styles.customTabTitle}>{goal.label}</Text>
                <Text style={styles.customTabText}>
                  {goal.intent === 'prevent'
                    ? 'Prevent risk'
                    : goal.intent === 'learn'
                      ? 'Learn care options'
                      : 'Manage symptoms'}{' '}
                  - {goal.intensity} - {goal.researchSources?.length ?? 0} selected indexes
                </Text>
              </View>
              <Pressable onPress={() => removeCustomGoal(goal.key)} style={styles.removeTabButton}>
                <Text style={styles.removeTabText}>Remove</Text>
              </Pressable>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}
