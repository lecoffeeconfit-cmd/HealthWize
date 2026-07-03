import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo, useState } from 'react';
import { SafeAreaView, View } from 'react-native';

import { AppHeader } from './src/components/AppHeader';
import { ErrorBoundary } from './src/components/ErrorBoundary';
import { TabBar } from './src/components/TabBar';
import { createCustomGoal, defaultBio, defaultBioProfile, defaultFocusKeys, goals, goalTabs } from './src/data/healthData';
import { AuthScreen } from './src/screens/AuthScreen';
import { AddTabScreen } from './src/screens/AddTabScreen';
import { BioTab } from './src/screens/BioTab';
import { DailyChecklistScreen } from './src/screens/DailyChecklistScreen';
import { GoalTab } from './src/screens/GoalTab';
import { OnboardingScreen } from './src/screens/OnboardingScreen';
import { TotalTab } from './src/screens/TotalTab';
import { healthWizeApi, type ProfileResponse, type ResearchSearchResponse, type TabResponse } from './src/services/api';
import { styles } from './src/styles';
import {
  calculateCompletion,
  createEmptyStreak,
  generateDailyHealthItems,
  getLocalDateKey,
  mergeChecklistCompletion,
  updateStreakForCheckin,
} from './src/utils/dailyHealth';
import type {
  AuthUser,
  DailyHealthItem,
  EvidenceFilterKey,
  Goal,
  GoalIntent,
  GoalKey,
  GoalIntensity,
  HealthGoalKey,
  ResearchSourceKey,
  UserHealthStreak,
} from './src/types/health';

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
  const [researchResultsByGoal, setResearchResultsByGoal] = useState<Record<string, ResearchSearchResponse>>({});
  const [researchLoadingByGoal, setResearchLoadingByGoal] = useState<Record<string, boolean>>({});
  const [dailyItemsByDate, setDailyItemsByDate] = useState<Record<string, DailyHealthItem[]>>({});
  const [healthStreak, setHealthStreak] = useState<UserHealthStreak | null>(null);
  const todayKey = getLocalDateKey();

  const allGoals = useMemo(() => [...goals, ...customGoals], [customGoals]);

  const visibleTabs = useMemo(
    () => [
      goalTabs[0],
      goalTabs[1],
      goalTabs[2],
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

  const savedArticleReferences = useMemo(
    () =>
      Object.values(researchResultsByGoal)
        .flatMap((result) =>
          result.results.map((article) => ({
            id: article.id,
            title: article.title,
            summary: article.summary,
            sourceName: article.sourceName,
            url: article.url,
          })),
        )
        .slice(0, 8),
    [researchResultsByGoal],
  );

  const currentUserId = currentUser?.id ?? currentUser?.email ?? 'local-preview-user';

  useEffect(() => {
    if (!currentUser) {
      return;
    }

    setHealthStreak((current) => current ?? createEmptyStreak(currentUserId));
    setDailyItemsByDate((current) => {
      const generated = generateDailyHealthItems({
        userId: currentUserId,
        date: todayKey,
        profile,
        bio,
        goals: activeGoals,
        selectedItems,
        savedArticles: savedArticleReferences,
      });

      return {
        ...current,
        [todayKey]: mergeChecklistCompletion(current[todayKey] ?? [], generated),
      };
    });
  }, [activeGoals, bio, currentUser, currentUserId, profile, savedArticleReferences, selectedItems, todayKey]);

  const authenticate = (user: AuthUser) => {
    const focusKeys = user.focusKeys.length > 0 ? user.focusKeys : defaultFocusKeys;
    setSelectedGoalKeys(focusKeys);
    setCurrentUser({ ...user, focusKeys });
    setHealthStreak(createEmptyStreak(user.id ?? user.email));
    setActiveTab('bio');
    if (user.token) {
      void loadBackendState(user.token);
    }
  };

  const loadBackendState = async (token: string) => {
    const [savedProfile, savedTabs] = await Promise.all([
      healthWizeApi.getProfile(token).catch(() => null),
      healthWizeApi.listTabs(token).catch(() => []),
    ]);

    if (savedProfile) {
      applySavedProfile(savedProfile);
    }
    if (savedTabs.length > 0) {
      setCustomGoals(savedTabs.map(goalFromTab));
    }
  };

  const applySavedProfile = (savedProfile: ProfileResponse) => {
    const { naturalLanguageNotes, updatedAt, ...structuredProfile } = savedProfile;
    setProfile(structuredProfile);
    setBio(naturalLanguageNotes || defaultBio);
    void updatedAt;
  };

  const goalFromTab = (tab: TabResponse): Goal => ({
    ...createCustomGoal(tab.issue, tab.intent, tab.intensity, tab.researchSources, tab.evidenceFilters),
    key: `custom-${tab.id}`,
    label: tab.label,
    backendTabId: tab.id,
    searched: `Saved backend tab. ${tab.researchSources.length} source indexes selected, 0 live sources retrieved in this session.`,
  });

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

  const addCustomGoal = (
    issue: string,
    intent: GoalIntent,
    intensity: GoalIntensity,
    researchSources: ResearchSourceKey[],
    evidenceFilters: EvidenceFilterKey[],
  ) => {
    const customGoal = createCustomGoal(issue, intent, intensity, researchSources, evidenceFilters);
    setCustomGoals((current) => [...current, customGoal]);
    setActiveTab(customGoal.key);
    if (currentUser?.token) {
      void healthWizeApi
        .createTab(currentUser.token, issue, intent, intensity, researchSources, evidenceFilters)
        .then((savedTab) => {
          setCustomGoals((current) =>
            current.map((goal) =>
              goal.key === customGoal.key
                ? { ...goal, backendTabId: savedTab.id, searched: `Saved backend tab. ${savedTab.researchSources.length} source indexes selected, 0 live sources retrieved in this session.` }
                : goal,
            ),
          );
        })
        .catch(() => undefined);
    }
  };

  const saveProfile = async () => {
    if (!currentUser?.token) {
      throw new Error('Backend session is not available. Login with the backend running to save your profile.');
    }

    await healthWizeApi.saveProfile(currentUser.token, profile, bio);
  };

  const runResearch = async (goal: Goal) => {
    if (!currentUser?.token) {
      throw new Error('Backend session is not available. Login with the backend running to retrieve live research.');
    }
    if (!goal.issue || !goal.intent || !goal.intensity) {
      throw new Error('This tab is missing the research setup needed for a backend search.');
    }

    setResearchLoadingByGoal((current) => ({ ...current, [goal.key]: true }));
    try {
      const result = await healthWizeApi.searchHealthIssue(
        currentUser.token,
        goal.issue,
        goal.intent,
        goal.intensity,
        goal.researchSources ?? [],
        goal.evidenceFilters ?? [],
      );
      setResearchResultsByGoal((current) => ({ ...current, [goal.key]: result }));
    } finally {
      setResearchLoadingByGoal((current) => ({ ...current, [goal.key]: false }));
    }
  };

  const removeCustomGoal = (key: HealthGoalKey) => {
    const goalToRemove = customGoals.find((goal) => goal.key === key);
    if (currentUser?.token && goalToRemove?.backendTabId) {
      void healthWizeApi.deleteTab(currentUser.token, goalToRemove.backendTabId).catch(() => undefined);
    }
    setCustomGoals((current) => current.filter((goal) => goal.key !== key));
    setSelectedIds((current) => current.filter((id) => !id.startsWith(`${key}-`)));
    setResearchResultsByGoal((current) => {
      const next = { ...current };
      delete next[key];
      return next;
    });
    setResearchLoadingByGoal((current) => {
      const next = { ...current };
      delete next[key];
      return next;
    });
    if (activeTab === key) {
      setActiveTab('bio');
    }
  };

  const toggleFood = (id: string) => {
    setSelectedIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  };

  const regenerateDailyChecklist = () => {
    if (!currentUser) {
      return;
    }

    setDailyItemsByDate((current) => ({
      ...current,
      [todayKey]: generateDailyHealthItems({
        userId: currentUserId,
        date: todayKey,
        profile,
        bio,
        goals: activeGoals,
        selectedItems,
        savedArticles: savedArticleReferences,
      }),
    }));
  };

  const toggleDailyItem = (id: string) => {
    setDailyItemsByDate((current) => {
      const updatedItems = (current[todayKey] ?? []).map((item) =>
        item.id === id
          ? {
              ...item,
              completed_amount: item.is_completed ? 0 : item.target_amount,
              is_completed: !item.is_completed,
              updated_at: new Date().toISOString(),
            }
          : item,
      );
      const checkin = calculateCompletion(updatedItems);
      setHealthStreak((currentStreak) =>
        updateStreakForCheckin(currentStreak ?? createEmptyStreak(currentUserId), checkin),
      );
      return { ...current, [todayKey]: updatedItems };
    });
  };

  const logout = () => {
    setCurrentUser(null);
    setDailyItemsByDate({});
    setHealthStreak(null);
    setActiveTab('bio');
  };

  const deleteUser = async () => {
    if (currentUser?.token) {
      await healthWizeApi.deleteAccount(currentUser.token).catch(() => undefined);
    }

    setCurrentUser(null);
    setBio(defaultBio);
    setProfile(defaultBioProfile);
    setSelectedIds([]);
    setSelectedGoalKeys(defaultFocusKeys);
    setCustomGoals([]);
    setDailyItemsByDate({});
    setHealthStreak(null);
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
      <StatusBar style="light" />
      <View style={styles.appShell}>
        <AppHeader user={currentUser} onOpenAccount={() => setActiveTab('bio')} />

        {activeTab === 'bio' ? (
          <BioTab
            bio={bio}
            setBio={setBio}
            profile={profile}
            setProfile={setProfile}
            selectedItems={selectedItems}
            activeGoals={activeGoals}
            selectedIds={selectedIds}
            user={currentUser}
            selectedGoalKeys={selectedGoalKeys}
            customGoalCount={customGoals.length}
            onSaveProfile={saveProfile}
            onLogout={logout}
            onDeleteUser={deleteUser}
          />
        ) : activeTab === 'daily' ? (
          <DailyChecklistScreen
            items={dailyItemsByDate[todayKey] ?? []}
            streak={healthStreak ?? createEmptyStreak(currentUserId)}
            onToggleItem={toggleDailyItem}
            onRegenerate={regenerateDailyChecklist}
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
          <GoalTab
            goal={activeGoal}
            bio={bio}
            selectedIds={selectedIds}
            toggleFood={toggleFood}
            researchResult={researchResultsByGoal[activeGoal.key]}
            isResearchLoading={Boolean(researchLoadingByGoal[activeGoal.key])}
            onRunResearch={activeGoal.isCustom ? () => runResearch(activeGoal) : undefined}
          />
        ) : null}

        <TabBar activeTab={activeTab} onChangeTab={setActiveTab} tabs={visibleTabs} />
      </View>
    </SafeAreaView>
  );
}
