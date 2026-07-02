import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, SafeAreaView, Text, View } from 'react-native';

import { styles } from '../styles';

type OnboardingScreenProps = {
  onComplete: () => void;
};

const slides = [
  {
    eyebrow: 'Welcome to HealthWize',
    title: 'See your health progress take shape.',
    body: 'Add your bio, choose the health issues you care about, and watch your plan build as you add foods, habits, and supplements to your overall stack.',
    signal: 'Progress view',
    metric: '%',
    metricLabel: 'built from your plan',
    nodes: ['Bio', 'Issues', 'Progress'],
  },
  {
    eyebrow: 'Friendly guidance',
    title: 'Work on one goal at a time.',
    body: 'Open tabs for things like heart health, sleep, digestion, mood, or any custom issue. HealthWize keeps each goal organized and shows what you have already added.',
    signal: 'Goal tracking',
    metric: '3',
    metricLabel: 'starter additions',
    nodes: ['Choose', 'Add', 'Track'],
  },
  {
    eyebrow: 'Built for daily use',
    title: 'Turn good ideas into a living plan.',
    body: 'Your overall plan brings the best additions together, saves them with your profile, and makes it easier to keep refining your next healthy step.',
    signal: 'Daily stack',
    metric: '1',
    metricLabel: 'saved wellness plan',
    nodes: ['Save', 'Review', 'Grow'],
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
