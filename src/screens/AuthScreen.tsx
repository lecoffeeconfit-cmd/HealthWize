import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, SafeAreaView, ScrollView, Text, TextInput, View } from 'react-native';

import { GlassGradient } from '../components/GlassGradient';
import { defaultFocusKeys, focusOptions } from '../data/healthData';
import { ALLOW_LOCAL_PREVIEW_AUTH, API_BASE_URL, healthWizeApi } from '../services/api';
import { styles } from '../styles';
import type { AuthProvider, AuthUser, HealthGoalKey } from '../types/health';

type AuthScreenProps = {
  onAuthenticate: (user: AuthUser) => void;
};

export function AuthScreen({ onAuthenticate }: AuthScreenProps) {
  const [mode, setMode] = useState<'login' | 'create'>('login');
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
        <View style={styles.authWelcomePanel}>
          <View style={styles.authWelcomeTopRow}>
            <View style={styles.authWelcomeCopy}>
              <Text style={styles.authKicker}>HealthWize</Text>
              <Text style={styles.authWelcomeTitle}>Welcome back</Text>
            </View>
          </View>
          <Text style={styles.authWelcomeSubtitle}>
            Sign in to continue your daily health plan, checklist streak, and saved research notes.
          </Text>
        </View>

        <View style={styles.authCard}>
          <View style={styles.authToggle}>
            <Pressable
              onPress={() => setMode('create')}
              style={[styles.authToggleButton, mode === 'create' && styles.authToggleActive]}
            >
              {mode === 'create' ? <GlassGradient variant="active" /> : null}
              <Text style={[styles.authToggleText, mode === 'create' && styles.authToggleTextActive]}>
                Create account
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setMode('login')}
              style={[styles.authToggleButton, mode === 'login' && styles.authToggleActive]}
            >
              {mode === 'login' ? <GlassGradient variant="active" /> : null}
              <Text style={[styles.authToggleText, mode === 'login' && styles.authToggleTextActive]}>Login</Text>
            </Pressable>
          </View>

          <Text style={styles.authSectionTitle}>{mode === 'create' ? 'Create your account' : 'Sign in'}</Text>
          <Text style={styles.authSectionSubtitle}>
            {mode === 'create'
              ? 'Set up your profile, then choose the health areas you want to work on first.'
              : 'Use your HealthWize account to load your profile, tabs, and daily checklist.'}
          </Text>
          {mode === 'create' && (
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Full name"
              placeholderTextColor="#8D879B"
              style={styles.authInput}
            />
          )}
          <TextInput
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            placeholder="Email address"
            placeholderTextColor="#8D879B"
            style={styles.authInput}
          />
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Password"
            placeholderTextColor="#8D879B"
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
                      {isSelected ? <GlassGradient variant="active" /> : null}
                      <Text style={[styles.goalChipText, isSelected && styles.goalChipTextActive]}>{goal.label}</Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          )}

          <Pressable onPress={submitEmail} style={styles.primaryAuthButton}>
            <GlassGradient variant="primary" />
            <Text style={styles.primaryAuthText}>
              {isSubmitting ? 'Connecting...' : mode === 'create' ? 'Create account' : 'Login with email'}
            </Text>
          </Pressable>
          {authMessage ? <Text style={styles.authInlineMessage}>{authMessage}</Text> : null}

          <View style={styles.socialRow}>
            <Pressable onPress={() => submitSocial('Apple')} style={styles.socialButton}>
              <GlassGradient variant="soft" />
              <Text style={styles.socialIcon}>A</Text>
              <Text style={styles.socialText}>Apple</Text>
            </Pressable>
            <Pressable onPress={() => submitSocial('Google')} style={styles.socialButton}>
              <GlassGradient variant="soft" />
              <Text style={styles.socialIcon}>G</Text>
              <Text style={styles.socialText}>Google</Text>
            </Pressable>
          </View>

          <Text style={styles.authNote}>
            Email connects to the HealthWize backend. Apple and Google are preview shortcuts until the mobile auth flow is connected.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
