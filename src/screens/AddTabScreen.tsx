import { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';

import { focusOptions } from '../data/healthData';
import { styles } from '../styles';
import type { Goal, GoalIntent, GoalIntensity, HealthGoalKey } from '../types/health';

type AddTabScreenProps = {
  selectedGoalKeys: HealthGoalKey[];
  customGoals: Goal[];
  toggleGoal: (key: HealthGoalKey) => void;
  addCustomGoal: (issue: string, intent: GoalIntent, intensity: GoalIntensity) => void;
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
  const [customIssueMessage, setCustomIssueMessage] = useState('');

  const submitCustomGoal = () => {
    if (customIssue.trim().length < 2) {
      setCustomIssueMessage('Type a health issue, symptom, or goal first.');
      return;
    }

    addCustomGoal(customIssue, customIntent, customIntensity);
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
          placeholderTextColor="#6C756B"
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
              <Text style={[styles.segmentText, customIntensity === item.key && styles.segmentTextActive]}>
                {item.label}
              </Text>
            </Pressable>
          ))}
        </View>
        <Pressable onPress={submitCustomGoal} style={styles.createTabButton}>
          <Text style={styles.createTabButtonText}>Create health tab</Text>
        </Pressable>
        {customIssueMessage ? <Text style={styles.authInlineMessage}>{customIssueMessage}</Text> : null}
        <Text style={styles.customIssueNote}>
          Custom tabs are educational previews. A production medical lookup needs live trusted sources, dates,
          citations, contraindication checks, and clinician review.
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
                  - {goal.intensity}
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
