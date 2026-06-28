import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, SafeAreaView, Text, View } from 'react-native';

import { styles } from '../styles';

type OnboardingScreenProps = {
  onComplete: () => void;
};

const slides = [
  {
    eyebrow: 'HealthWize OS',
    title: 'A cleaner command center for prevention.',
    body: 'Turn goals, health context, and evidence-backed nutrition ideas into one easy daily stack.',
    signal: 'Profile synced',
    metric: '3',
    metricLabel: 'focus lanes',
    nodes: ['Bio', 'Goals', 'Stack'],
  },
  {
    eyebrow: 'Intuitive by design',
    title: 'See what matters without digging.',
    body: 'Every recommendation shows fit, confidence, amount, risk notes, and the next action in one scan.',
    signal: 'Evidence mapped',
    metric: '10+',
    metricLabel: 'ranked ideas',
    nodes: ['Signal', 'Dose', 'Risk'],
  },
  {
    eyebrow: 'Built for momentum',
    title: 'Save the plan, then keep refining it.',
    body: 'Add the best foods and supplements to your bio so the plan gets more personal as you use it.',
    signal: 'Plan ready',
    metric: '1',
    metricLabel: 'living stack',
    nodes: ['Add', 'Review', 'Evolve'],
  },
];

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  const isLast = index === slides.length - 1;

  const goNext = () => {
    if (isLast) {
      onComplete();
      return;
    }

    setIndex((current) => current + 1);
  };

  return (
    <SafeAreaView style={styles.onboardingSafeArea}>
      <StatusBar style="light" />
      <View style={styles.onboardingShell}>
        <View style={styles.onboardingTopBar}>
          <Text style={styles.onboardingBrand}>HealthWize</Text>
          <Pressable onPress={onComplete} style={styles.skipButton}>
            <Text style={styles.skipButtonText}>Skip</Text>
          </Pressable>
        </View>

        <View style={styles.onboardingVisual}>
          <View style={styles.orbitOuter}>
            <View style={styles.orbitMiddle}>
              <View style={styles.orbitCore}>
                <Text style={styles.orbitCoreText}>HW</Text>
              </View>
            </View>
          </View>

          <View style={styles.signalCard}>
            <Text style={styles.signalLabel}>{slide.signal}</Text>
            <Text style={styles.signalValue}>{slide.metric}</Text>
            <Text style={styles.signalMeta}>{slide.metricLabel}</Text>
          </View>

          <View style={styles.nodeRail}>
            {slide.nodes.map((node) => (
              <View key={node} style={styles.nodePill}>
                <View style={styles.nodeDot} />
                <Text style={styles.nodeText}>{node}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.onboardingCopy}>
          <Text style={styles.onboardingEyebrow}>{slide.eyebrow}</Text>
          <Text style={styles.onboardingTitle}>{slide.title}</Text>
          <Text style={styles.onboardingBody}>{slide.body}</Text>
        </View>

        <View style={styles.onboardingFooter}>
          <View style={styles.progressDots}>
            {slides.map((item, dotIndex) => (
              <View
                key={item.title}
                style={[styles.progressDot, dotIndex === index && styles.progressDotActive]}
              />
            ))}
          </View>

          <Pressable onPress={goNext} style={styles.onboardingButton}>
            <Text style={styles.onboardingButtonText}>{isLast ? 'Enter HealthWize' : 'Continue'}</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
