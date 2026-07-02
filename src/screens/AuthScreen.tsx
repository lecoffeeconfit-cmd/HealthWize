import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, SafeAreaView, ScrollView, Text, TextInput, View } from 'react-native';

import { OnboardingStep } from '../components/OnboardingStep';
import { defaultFocusKeys, focusOptions } from '../data/healthData';
import { ALLOW_LOCAL_PREVIEW_AUTH, API_BASE_URL, healthWizeApi } from '../services/api';
import { styles } from '../styles';
import type { AuthProvider, AuthUser, HealthGoalKey } from '../types/health';

type AuthScreenProps = {
  onAuthenticate: (user: AuthUser) => void;
};

export function AuthScreen({ onAuthenticate }: AuthScreenProps) {
  const [mode, setMode] = useState<'login' | 'create'>('create');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedGoals, setSelectedGoals] = useState<HealthGoalKey[]>(defaultFocusKeys);
  const [authMessage, setAuthMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleGoal = (key: HealthGoalKey) => {
    setSelectedGoals((current) => {
      if (current.includes(key)) {
        return current.length === 1 ? current : current.filter((item) => item !== key);
      }

      return [...current, key];
    });
  };

  const submitEmail = async () => {
    if (!email.trim() || !password.trim() || (mode === 'create' && !name.trim())) {
      setAuthMessage('Add the required account details to continue.');
      return;
    }

    setIsSubmitting(true);
    setAuthMessage('');

    try {
      const user =
        mode === 'create'
          ? await healthWizeApi.register(name.trim(), email.trim(), password, selectedGoals)
          : await healthWizeApi.login(email.trim(), password);
      onAuthenticate(user);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Could not reach the backend.';
      if (!ALLOW_LOCAL_PREVIEW_AUTH) {
        setAuthMessage(`${message} Check that the backend is running at ${API_BASE_URL}.`);
        return;
      }

      setAuthMessage(`${message} Using local preview mode because preview auth is enabled.`);
      onAuthenticate(localPreviewUser('Email'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const submitSocial = (provider: Exclude<AuthProvider, 'Email'>) => {
    if (!ALLOW_LOCAL_PREVIEW_AUTH) {
      setAuthMessage(`${provider} sign-in needs the Supabase mobile auth flow before release.`);
      return;
    }

    setAuthMessage(`${provider} sign-in is a release integration point. Continuing with a local preview profile.`);
    onAuthenticate(localPreviewUser(provider));
  };

  const localPreviewUser = (provider: AuthProvider): AuthUser => {
    if (provider === 'Apple') {
      return { name: 'Apple User', email: 'apple.user@icloud.com', provider, focusKeys: selectedGoals };
    }
    if (provider === 'Google') {
      return { name: 'Google User', email: 'google.user@gmail.com', provider, focusKeys: selectedGoals };
    }
    return {
      name: mode === 'create' ? name.trim() || 'HealthWize Member' : email.split('@')[0] || 'HealthWize Member',
      email: email.trim() || 'member@example.com',
      provider,
      focusKeys: selectedGoals,
    };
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
              Save goals, compare wellness signals, and keep a personal food-first plan in one place.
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
            <View style={styles.focusPickerPanel}>
              <Text style={styles.focusPickerTitle}>Choose your focus tabs</Text>
              <Text style={styles.focusPickerText}>Pick the health areas you want HealthWize to organize first.</Text>
              <View style={styles.goalPicker}>
                {focusOptions.map((goal) => {
                  const isSelected = selectedGoals.includes(goal.key);

                  return (
                    <Pressable
                      key={goal.key}
                      onPress={() => toggleGoal(goal.key)}
                      style={[styles.goalChip, isSelected && styles.goalChipActive]}
                    >
                      <Text style={[styles.goalChipText, isSelected && styles.goalChipTextActive]}>{goal.label}</Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          )}

          <Pressable onPress={submitEmail} style={styles.primaryAuthButton}>
            <Text style={styles.primaryAuthText}>
              {isSubmitting ? 'Connecting...' : mode === 'create' ? 'Create account' : 'Login with email'}
            </Text>
          </Pressable>
          {authMessage ? <Text style={styles.authInlineMessage}>{authMessage}</Text> : null}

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
            Email accounts connect to the HealthWize backend. Apple and Google sign-in need the Supabase mobile auth
            flow before public release.
          </Text>
        </View>

        <View style={styles.onboardingGrid}>
          <OnboardingStep number="1" title="Create bio" body="Add health details, allergies, medications, labs, and goals." />
          <OnboardingStep number="2" title="Pick targets" body="Open wellness tabs for colon, heart, mood, and more." />
          <OnboardingStep number="3" title="Save plan" body="Add foods and vitamins into one personal diet stack." />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
