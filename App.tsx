import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import { SafeAreaView, View } from 'react-native';

import { AppHeader } from './src/components/AppHeader';
import { ErrorBoundary } from './src/components/ErrorBoundary';
import { TabBar } from './src/components/TabBar';
import { createCustomGoal, defaultBio, defaultBioProfile, defaultFocusKeys, goals, goalTabs } from './src/data/healthData';
import { AuthScreen } from './src/screens/AuthScreen';
import { AddTabScreen } from './src/screens/AddTabScreen';
import { BioTab } from './src/screens/BioTab';
import { GoalTab } from './src/screens/GoalTab';
import { OnboardingScreen } from './src/screens/OnboardingScreen';
import { TotalTab } from './src/screens/TotalTab';
import { styles } from './src/styles';
import type { AuthUser, Goal, GoalIntent, GoalKey, GoalIntensity, HealthGoalKey } from './src/types/health';

export default function App() {
  return (
    <ErrorBoundary>
      <HealthWizeApp />
    </ErrorBoundary>
  );
}

function HealthWizeApp() {
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const [activeTab, setActiveTab] = useState<GoalKey>('bio');
  const [bio, setBio] = useState(defaultBio);
  const [profile, setProfile] = useState(defaultBioProfile);
  const [selectedIds, setSelectedIds] = useState<string[]>(['fiber-legumes', 'cruciferous']);
  const [selectedGoalKeys, setSelectedGoalKeys] = useState<HealthGoalKey[]>(defaultFocusKeys);
  const [customGoals, setCustomGoals] = useState<Goal[]>([]);
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);

  const allGoals = useMemo(() => [...goals, ...customGoals], [customGoals]);

  const visibleTabs = useMemo(
    () => [
      goalTabs[0],
      goalTabs[1],
      ...goalTabs.filter((tab) => selectedGoalKeys.includes(tab.key as HealthGoalKey)),
      ...customGoals.map((goal) => ({ key: goal.key, label: goal.label })),
      goalTabs[goalTabs.length - 1],
    ],
    [customGoals, selectedGoalKeys],
  );

  const selectedItems = useMemo(
    () => allGoals.flatMap((goal) => goal.recommendations).filter((item) => selectedIds.includes(item.id)),
    [allGoals, selectedIds],
  );

  const activeGoals = useMemo(
    () => allGoals.filter((goal) => selectedGoalKeys.includes(goal.key) || goal.isCustom),
    [allGoals, selectedGoalKeys],
  );

  const authenticate = (user: AuthUser) => {
    const focusKeys = user.focusKeys.length > 0 ? user.focusKeys : defaultFocusKeys;
    setSelectedGoalKeys(focusKeys);
    setCurrentUser({ ...user, focusKeys });
    setActiveTab('bio');
  };

  const toggleGoal = (key: HealthGoalKey) => {
    setSelectedGoalKeys((current) => {
      if (current.includes(key)) {
        if (current.length === 1) {
          return current;
        }

        const next = current.filter((item) => item !== key);
        if (activeTab === key) {
          setActiveTab('bio');
        }
        return next;
      }

      return [...current, key];
    });
  };

  const addCustomGoal = (issue: string, intent: GoalIntent, intensity: GoalIntensity) => {
    const customGoal = createCustomGoal(issue, intent, intensity);
    setCustomGoals((current) => [...current, customGoal]);
    setActiveTab(customGoal.key);
  };

  const removeCustomGoal = (key: HealthGoalKey) => {
    setCustomGoals((current) => current.filter((goal) => goal.key !== key));
    setSelectedIds((current) => current.filter((id) => !id.startsWith(`${key}-`)));
    if (activeTab === key) {
      setActiveTab('bio');
    }
  };

  const toggleFood = (id: string) => {
    setSelectedIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  };

  const logout = () => {
    setCurrentUser(null);
    setActiveTab('bio');
  };

  const deleteUser = () => {
    setCurrentUser(null);
    setBio(defaultBio);
    setProfile(defaultBioProfile);
    setSelectedIds([]);
    setSelectedGoalKeys(defaultFocusKeys);
    setCustomGoals([]);
    setActiveTab('bio');
  };

  if (!hasCompletedOnboarding) {
    return <OnboardingScreen onComplete={() => setHasCompletedOnboarding(true)} />;
  }

  if (!currentUser) {
    return <AuthScreen onAuthenticate={authenticate} />;
  }

  const activeGoal = allGoals.find((goal) => goal.key === activeTab);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.appShell}>
        <AppHeader user={currentUser} onOpenAccount={() => setActiveTab('bio')} />
        <TabBar activeTab={activeTab} onChangeTab={setActiveTab} tabs={visibleTabs} />

        {activeTab === 'bio' ? (
          <BioTab
            bio={bio}
            setBio={setBio}
            profile={profile}
            setProfile={setProfile}
            selectedItems={selectedItems}
            user={currentUser}
            selectedGoalKeys={selectedGoalKeys}
            customGoalCount={customGoals.length}
            onLogout={logout}
            onDeleteUser={deleteUser}
          />
        ) : activeTab === 'add' ? (
          <AddTabScreen
            selectedGoalKeys={selectedGoalKeys}
            customGoals={customGoals}
            toggleGoal={toggleGoal}
            addCustomGoal={addCustomGoal}
            removeCustomGoal={removeCustomGoal}
          />
        ) : activeTab === 'total' ? (
          <TotalTab
            goals={activeGoals}
            selectedItems={selectedItems}
            toggleFood={toggleFood}
            selectedIds={selectedIds}
          />
        ) : activeGoal ? (
          <GoalTab goal={activeGoal} bio={bio} selectedIds={selectedIds} toggleFood={toggleFood} />
        ) : null}
      </View>
    </SafeAreaView>
  );
}
