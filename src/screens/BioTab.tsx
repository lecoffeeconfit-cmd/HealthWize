import { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';

import { Disclaimer } from '../components/Disclaimer';
import { Metric } from '../components/Metric';
import { styles } from '../styles';
import type { AuthUser, Recommendation } from '../types/health';

type BioTabProps = {
  bio: string;
  setBio: (value: string) => void;
  selectedItems: Recommendation[];
  user: AuthUser;
  onLogout: () => void;
  onDeleteUser: () => void;
};

export function BioTab({ bio, setBio, selectedItems, user, onLogout, onDeleteUser }: BioTabProps) {
  const [deleteArmed, setDeleteArmed] = useState(false);
  const protection = Math.min(64, selectedItems.reduce((sum, item) => sum + Math.round(item.protection * 0.36), 0));

  const confirmDelete = () => {
    setDeleteArmed(false);
    onDeleteUser();
  };

  return (
    <ScrollView
      contentContainerStyle={styles.contentContainer}
      style={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.accountPanel}>
        <View style={styles.accountIdentity}>
          <View style={styles.accountAvatar}>
            <Text style={styles.accountAvatarText}>{user.name.slice(0, 1).toUpperCase()}</Text>
          </View>
          <Text style={styles.accountLabel}>Signed in</Text>
          <Text style={styles.accountName}>{user.name}</Text>
          <Text style={styles.accountEmail}>
            {user.email} via {user.provider}
          </Text>
        </View>
        <View style={styles.accountButtons}>
          <Pressable onPress={onLogout} style={styles.smallAccountButton}>
            <Text style={styles.smallAccountText}>Logout</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.accountControlPanel}>
        <View style={styles.accountControlCopy}>
          <Text style={styles.accountControlTitle}>Account access</Text>
          <Text style={styles.accountControlText}>
            Login returns you to this profile. Logout keeps the demo data here; delete clears the local profile and
            saved stack.
          </Text>
        </View>

        {deleteArmed ? (
          <View style={styles.confirmDeleteBox}>
            <Text style={styles.confirmDeleteTitle}>Delete this user?</Text>
            <Text style={styles.confirmDeleteText}>This resets the bio and removes every saved diet addition.</Text>
            <View style={styles.confirmDeleteActions}>
              <Pressable onPress={() => setDeleteArmed(false)} style={styles.cancelDeleteButton}>
                <Text style={styles.cancelDeleteText}>Keep user</Text>
              </Pressable>
              <Pressable onPress={confirmDelete} style={styles.confirmDeleteButton}>
                <Text style={styles.confirmDeleteButtonText}>Delete user</Text>
              </Pressable>
            </View>
          </View>
        ) : (
          <Pressable onPress={() => setDeleteArmed(true)} style={styles.deleteUserRow}>
            <View>
              <Text style={styles.deleteUserTitle}>Delete user</Text>
              <Text style={styles.deleteUserText}>Reset profile, bio, and saved plan</Text>
            </View>
            <Text style={styles.deleteUserArrow}>Delete</Text>
          </Pressable>
        )}
      </View>

      <View style={styles.panel}>
        <Text style={styles.sectionTitle}>Health bio</Text>
        <Text style={styles.sectionIntro}>Keep the details that make recommendations more personal.</Text>
        <TextInput
          multiline
          value={bio}
          onChangeText={setBio}
          placeholder="Age, sex, height, weight, diagnoses, medicines, allergies, family history, labs, diet, sleep, exercise, goals..."
          placeholderTextColor="#6C756B"
          style={styles.bioInput}
        />
      </View>

      <View style={styles.metricGrid}>
        <Metric label="Protecting against" value="3 goals" />
        <Metric label="Current diet additions" value={`${selectedItems.length}`} />
        <Metric label="Estimated coverage" value={`${protection}%`} />
      </View>

      <View style={styles.panel}>
        <Text style={styles.sectionTitle}>Active diet stack</Text>
        {selectedItems.length === 0 ? (
          <Text style={styles.muted}>Add foods and vitamins from the goal tabs to build the main plan.</Text>
        ) : (
          selectedItems.map((item) => (
            <View key={item.id} style={styles.stackRow}>
              <Text style={styles.stackName}>{item.name}</Text>
              <Text style={styles.stackAmount}>{item.amount}</Text>
            </View>
          ))
        )}
      </View>

      <Disclaimer />
    </ScrollView>
  );
}
