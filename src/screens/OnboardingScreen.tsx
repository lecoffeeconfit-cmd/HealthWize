import { StatusBar } from 'expo-status-bar';
import { Pressable, SafeAreaView, Text, View } from 'react-native';

import { GlassGradient } from '../components/GlassGradient';
import { styles } from '../styles';

type OnboardingScreenProps = {
  onComplete: () => void;
};

const stats = [
  { label: 'Plan built', value: '64%' },
  { label: 'Day streak', value: '4' },
  { label: 'Tasks today', value: '8' },
];

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  return (
    <SafeAreaView style={styles.landingSafeArea}>
      <StatusBar style="dark" />
      <View style={styles.landingShell}>
        <View style={styles.landingPhoneFrame}>
          <View style={styles.landingHeroSky}>
            <View style={styles.landingAvatar}>
              <Text style={styles.landingAvatarText}>HW</Text>
            </View>
            <View style={styles.landingRewardPill}>
              <Text style={styles.landingRewardText}>4 day streak</Text>
            </View>
            <View style={styles.cloudOne} />
            <View style={styles.cloudTwo} />
            <View style={styles.cloudThree} />
            <Text style={styles.paperPlane}>^</Text>
          </View>

          <View style={styles.landingGreeting}>
            <Text style={styles.landingTitle}>Hi, welcome</Text>
            <Text style={styles.landingSubtitle}>Your daily health plan, progress, and research-backed habits in one calm place.</Text>
          </View>

          <View style={styles.landingStatsRow}>
            {stats.map((stat) => (
              <View key={stat.label} style={styles.landingStatCard}>
                <Text style={styles.landingStatValue}>{stat.value}</Text>
                <Text style={styles.landingStatLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>

          <View style={styles.landingPlanCard}>
            <View style={styles.landingPlanHeader}>
              <Text style={styles.landingCardTitle}>Today's health plan</Text>
              <Text style={styles.landingPlanCount}>2/5</Text>
            </View>
            <View style={styles.landingIdeaRow}>
              <View style={styles.landingIdeaCardBlue}>
                <Text style={styles.landingIdeaTitle}>Hydration</Text>
                <Text style={styles.landingIdeaText}>2.5L water target</Text>
              </View>
              <View style={styles.landingIdeaCardGreen}>
                <Text style={styles.landingIdeaTitle}>Movement</Text>
                <Text style={styles.landingIdeaText}>10 min walk</Text>
              </View>
            </View>
            <View style={styles.landingProgressTrack}>
              <View style={styles.landingProgressFill} />
            </View>
          </View>

          <View style={styles.landingSkillCard}>
            <View>
              <Text style={styles.landingCardTitle}>Recent stats</Text>
              <Text style={styles.landingSkillMeta}>Fiber target, sleep routine, and plan progress updated today.</Text>
            </View>
            <Text style={styles.landingSkillButton}>View</Text>
          </View>

          <Pressable onPress={onComplete} style={styles.landingPrimaryButton}>
            <GlassGradient variant="primary" />
            <Text style={styles.landingPrimaryText}>Continue to HealthWize</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
