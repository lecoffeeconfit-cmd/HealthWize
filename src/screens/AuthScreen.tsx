import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, SafeAreaView, ScrollView, Text, TextInput, View } from 'react-native';

import { OnboardingStep } from '../components/OnboardingStep';
import { styles } from '../styles';
import type { AuthProvider, AuthUser } from '../types/health';

type AuthScreenProps = {
  onAuthenticate: (user: AuthUser) => void;
};

export function AuthScreen({ onAuthenticate }: AuthScreenProps) {
  const [mode, setMode] = useState<'login' | 'create'>('create');
  const [name, setName] = useState('Howie');
  const [email, setEmail] = useState('howie@example.com');
  const [password, setPassword] = useState('longevity123');
  const [selectedGoal, setSelectedGoal] = useState('Prevent colon cancer');

  const submitEmail = () => {
    onAuthenticate({
      name: mode === 'create' ? name.trim() || 'HealthWize Member' : email.split('@')[0] || 'HealthWize Member',
      email: email.trim() || 'member@example.com',
      provider: 'Email',
    });
  };

  const submitSocial = (provider: Exclude<AuthProvider, 'Email'>) => {
    onAuthenticate({
      name: provider === 'Apple' ? 'Apple User' : 'Google User',
      email: provider === 'Apple' ? 'apple.user@icloud.com' : 'google.user@gmail.com',
      provider,
    });
  };

  return (
    <SafeAreaView style={styles.authSafeArea}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.authScroll} showsVerticalScrollIndicator={false}>
        <View style={styles.authHero}>
          <View style={styles.authHeroTopRow}>
            <Text style={styles.authKicker}>HealthWize AI</Text>
            <Text style={styles.authHeroPill}>Evidence-first</Text>
          </View>
          <View>
            <Text style={styles.authTitle}>Build a prevention plan around your real health profile.</Text>
            <Text style={styles.authSubtitle}>
              Save goals, compare evidence signals, and keep a personal food-first longevity plan in one place.
            </Text>
          </View>
          <View style={styles.authHeroStats}>
            <View style={styles.authHeroStat}>
              <Text style={styles.authHeroStatValue}>3</Text>
              <Text style={styles.authHeroStatLabel}>focus areas</Text>
            </View>
            <View style={styles.authHeroStat}>
              <Text style={styles.authHeroStatValue}>10+</Text>
              <Text style={styles.authHeroStatLabel}>diet ideas</Text>
            </View>
            <View style={styles.authHeroStat}>
              <Text style={styles.authHeroStatValue}>1</Text>
              <Text style={styles.authHeroStatLabel}>saved plan</Text>
            </View>
          </View>
        </View>

        <View style={styles.authCard}>
          <View style={styles.authToggle}>
            <Pressable
              onPress={() => setMode('create')}
              style={[styles.authToggleButton, mode === 'create' && styles.authToggleActive]}
            >
              <Text style={[styles.authToggleText, mode === 'create' && styles.authToggleTextActive]}>
                Create user
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setMode('login')}
              style={[styles.authToggleButton, mode === 'login' && styles.authToggleActive]}
            >
              <Text style={[styles.authToggleText, mode === 'login' && styles.authToggleTextActive]}>Login</Text>
            </Pressable>
          </View>

          <Text style={styles.authSectionTitle}>{mode === 'create' ? 'Start your profile' : 'Welcome back'}</Text>
          {mode === 'create' && (
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Full name"
              placeholderTextColor="#6C756B"
              style={styles.authInput}
            />
          )}
          <TextInput
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            placeholder="Email address"
            placeholderTextColor="#6C756B"
            style={styles.authInput}
          />
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Password"
            placeholderTextColor="#6C756B"
            secureTextEntry
            style={styles.authInput}
          />

          {mode === 'create' && (
            <View style={styles.goalPicker}>
              {['Prevent colon cancer', 'Heart health', 'Mental health'].map((goal) => (
                <Pressable
                  key={goal}
                  onPress={() => setSelectedGoal(goal)}
                  style={[styles.goalChip, selectedGoal === goal && styles.goalChipActive]}
                >
                  <Text style={[styles.goalChipText, selectedGoal === goal && styles.goalChipTextActive]}>
                    {goal}
                  </Text>
                </Pressable>
              ))}
            </View>
          )}

          <Pressable onPress={submitEmail} style={styles.primaryAuthButton}>
            <Text style={styles.primaryAuthText}>{mode === 'create' ? 'Create account' : 'Login with email'}</Text>
          </Pressable>

          <View style={styles.authDivider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or continue with</Text>
            <View style={styles.dividerLine} />
          </View>

          <View style={styles.socialRow}>
            <Pressable onPress={() => submitSocial('Apple')} style={styles.socialButton}>
              <Text style={styles.socialIcon}>A</Text>
              <Text style={styles.socialText}>Apple</Text>
            </Pressable>
            <Pressable onPress={() => submitSocial('Google')} style={styles.socialButton}>
              <Text style={styles.socialIcon}>G</Text>
              <Text style={styles.socialText}>Google</Text>
            </Pressable>
          </View>

          <Text style={styles.authNote}>
            Prototype auth only. Real Apple, Google, and secure email login need a backend auth provider before launch.
          </Text>
        </View>

        <View style={styles.onboardingGrid}>
          <OnboardingStep number="1" title="Create bio" body="Add diagnoses, allergies, medications, labs, and goals." />
          <OnboardingStep number="2" title="Pick targets" body="Open prevention tabs for cancer, heart, mood, and more." />
          <OnboardingStep number="3" title="Save plan" body="Add foods and vitamins into one personal diet stack." />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
