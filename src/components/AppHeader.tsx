import { Pressable, Text, View } from 'react-native';

import { GlassGradient } from './GlassGradient';
import { styles } from '../styles';
import type { AuthUser } from '../types/health';

type AppHeaderProps = {
  user: AuthUser;
  onOpenAccount: () => void;
};

export function AppHeader({ user, onOpenAccount }: AppHeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.headerCopy}>
        <Text style={styles.kicker}>HealthWize AI ✨</Text>
        <Text style={styles.title}>Wellness Dashboard</Text>
        <Text style={styles.headerSubtitle}>Today’s plan, streaks, and gentle health stats.</Text>
      </View>
      <View style={styles.headerActions}>
        <Pressable onPress={onOpenAccount} style={styles.userPill}>
          <GlassGradient variant="soft" />
          <Text style={styles.userInitial}>{user.name.slice(0, 1).toUpperCase()}</Text>
          <View>
            <Text style={styles.userProvider}>{user.provider}</Text>
            <Text style={styles.userPillHint}>Account</Text>
          </View>
        </Pressable>
      </View>
    </View>
  );
}
