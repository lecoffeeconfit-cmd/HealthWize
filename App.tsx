import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import { SafeAreaView, View } from 'react-native';

import { AppHeader } from './src/components/AppHeader';
import { TabBar } from './src/components/TabBar';
import { defaultBio, goals } from './src/data/healthData';
import { AuthScreen } from './src/screens/AuthScreen';
import { BioTab } from './src/screens/BioTab';
import { GoalTab } from './src/screens/GoalTab';
import { OnboardingScreen } from './src/screens/OnboardingScreen';
import { TotalTab } from './src/screens/TotalTab';
import { styles } from './src/styles';
import type { AuthUser, GoalKey } from './src/types/health';

export default function App() {
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const [activeTab, setActiveTab] = useState<GoalKey>('bio');
  const [bio, setBio] = useState(defaultBio);
  const [selectedIds, setSelectedIds] = useState<string[]>(['fiber-legumes', 'cruciferous']);
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);

  const selectedItems = useMemo(
    () => goals.flatMap((goal) => goal.recommendations).filter((item) => selectedIds.includes(item.id)),
    [selectedIds],
  );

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
    setSelectedIds([]);
    setActiveTab('bio');
  };

  if (!hasCompletedOnboarding) {
    return <OnboardingScreen onComplete={() => setHasCompletedOnboarding(true)} />;
  }

  if (!currentUser) {
    return <AuthScreen onAuthenticate={setCurrentUser} />;
  }

  const activeGoal = goals.find((goal) => goal.key === activeTab);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.appShell}>
        <AppHeader user={currentUser} onOpenAccount={() => setActiveTab('bio')} />
        <TabBar activeTab={activeTab} onChangeTab={setActiveTab} />

        {activeTab === 'bio' ? (
          <BioTab
            bio={bio}
            setBio={setBio}
            selectedItems={selectedItems}
            user={currentUser}
            onLogout={logout}
            onDeleteUser={deleteUser}
          />
        ) : activeTab === 'total' ? (
          <TotalTab selectedItems={selectedItems} toggleFood={toggleFood} selectedIds={selectedIds} />
        ) : activeGoal ? (
          <GoalTab goal={activeGoal} bio={bio} selectedIds={selectedIds} toggleFood={toggleFood} />
        ) : null}
      </View>
    </SafeAreaView>
  );
}
