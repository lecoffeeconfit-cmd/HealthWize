import { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';

import { Disclaimer } from '../components/Disclaimer';
import { Metric } from '../components/Metric';
import { styles } from '../styles';
import type { AuthUser, BioProfile, HealthGoalKey, Recommendation } from '../types/health';

type BioTabProps = {
  bio: string;
  setBio: (value: string) => void;
  profile: BioProfile;
  setProfile: (profile: BioProfile) => void;
  selectedItems: Recommendation[];
  user: AuthUser;
  selectedGoalKeys: HealthGoalKey[];
  customGoalCount: number;
  onLogout: () => void;
  onDeleteUser: () => void;
};

export function BioTab({
  bio,
  setBio,
  profile,
  setProfile,
  selectedItems,
  user,
  selectedGoalKeys,
  customGoalCount,
  onLogout,
  onDeleteUser,
}: BioTabProps) {
  const [deleteArmed, setDeleteArmed] = useState(false);
  const [showAdvancedAccount, setShowAdvancedAccount] = useState(false);
  const [legalPanel, setLegalPanel] = useState<'privacy' | 'terms' | null>(null);

  const confirmDelete = () => {
    setDeleteArmed(false);
    onDeleteUser();
  };

  const updateProfile = (key: keyof BioProfile, value: string | boolean) => {
    setProfile({ ...profile, [key]: value });
  };

  const renderField = (key: keyof BioProfile, label: string, placeholder: string, multiline = false) => (
    <View style={[styles.profileField, multiline && styles.profileFieldFull]}>
      <Text style={styles.profileFieldLabel}>{label}</Text>
      <TextInput
        multiline={multiline}
        value={String(profile[key] ?? '')}
        onChangeText={(value) => updateProfile(key, value)}
        placeholder={placeholder}
        placeholderTextColor="#6C756B"
        style={[styles.profileInput, multiline && styles.profileInputMultiline]}
      />
    </View>
  );

  const conditionOptions: { key: keyof BioProfile; label: string }[] = [
    { key: 'diabetes', label: 'Diabetes' },
    { key: 'highBloodPressure', label: 'High blood pressure' },
    { key: 'highCholesterol', label: 'High cholesterol' },
    { key: 'asthma', label: 'Asthma' },
    { key: 'kidneyDisease', label: 'Kidney disease' },
    { key: 'heartDisease', label: 'Heart disease' },
  ];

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
      </View>

      <View style={styles.panel}>
        <Text style={styles.sectionTitle}>Basic physical bio</Text>
        <Text style={styles.sectionIntro}>The core details that make health guidance more personalized.</Text>
        <View style={styles.profileGrid}>
          {renderField('age', 'Age', '42')}
          {renderField('sex', 'Sex', 'Female, male, intersex...')}
          {renderField('height', 'Height', '5 ft 10 in')}
          {renderField('weight', 'Weight', '175 lb')}
        </View>
      </View>

      <View style={styles.panel}>
        <Text style={styles.sectionTitle}>Blood and clinical details</Text>
        <Text style={styles.sectionIntro}>Optional facts that can change safety checks and personalization.</Text>
        <View style={styles.profileGrid}>
          {renderField('bloodType', 'Blood type', 'A+, O-, unknown...')}
          {renderField('allergies', 'Allergies', 'Foods, medicines, environmental...')}
        </View>
        {renderField('medications', 'Medications and supplements', 'Dose, schedule, and anything recently changed', true)}
        {renderField('familyHistory', 'Family history', 'Heart disease, diabetes, cancer, autoimmune disease...', true)}
      </View>

      <View style={styles.panel}>
        <Text style={styles.sectionTitle}>Known conditions</Text>
        <Text style={styles.sectionIntro}>Tap anything that applies, then add details below.</Text>
        <View style={styles.conditionGrid}>
          {conditionOptions.map((condition) => {
            const isSelected = Boolean(profile[condition.key]);

            return (
              <Pressable
                key={condition.key}
                onPress={() => updateProfile(condition.key, !isSelected)}
                style={[styles.conditionChip, isSelected && styles.conditionChipActive]}
              >
                <Text style={[styles.conditionChipText, isSelected && styles.conditionChipTextActive]}>
                  {condition.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
        {renderField('otherConditions', 'Other diagnoses or symptoms', 'Reflux, migraines, IBS, PCOS, joint pain...', true)}
      </View>

      <View style={styles.panel}>
        <Text style={styles.sectionTitle}>Natural language health notes</Text>
        <Text style={styles.sectionIntro}>Use this for anything structured fields do not capture.</Text>
        <TextInput
          multiline
          value={bio}
          onChangeText={setBio}
          placeholder="Age, sex, height, weight, health conditions, medicines, allergies, family history, labs, diet, sleep, exercise, goals..."
          placeholderTextColor="#6C756B"
          style={styles.bioInput}
        />
        {renderField('lifestyleNotes', 'Lifestyle and goals', 'Diet, sleep, exercise, stress, work schedule, goals...', true)}
      </View>

      <View style={styles.metricGrid}>
        <Metric label="Active focus tabs" value={`${selectedGoalKeys.length}`} />
        <Metric label="Custom tabs" value={`${customGoalCount}`} />
        <Metric label="Current diet additions" value={`${selectedItems.length}`} />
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

      <View style={styles.accountControlPanel}>
        <View style={styles.accountControlCopy}>
          <Text style={styles.accountControlTitle}>Account access</Text>
          <Text style={styles.accountControlText}>
            Login returns you to this profile. Logout keeps your local preview data ready for the next session.
          </Text>
        </View>

        <Pressable onPress={onLogout} style={styles.bottomLogoutButton}>
          <Text style={styles.bottomLogoutText}>Logout</Text>
        </Pressable>

        <View style={styles.legalQuickPanel}>
          <Text style={styles.legalTitle}>Privacy and terms</Text>
          <Text style={styles.legalIntro}>Review how HealthWize should handle health data before public release.</Text>
          <View style={styles.legalButtonRow}>
            <Pressable
              onPress={() => setLegalPanel((current) => (current === 'privacy' ? null : 'privacy'))}
              style={[styles.legalButton, legalPanel === 'privacy' && styles.legalButtonActive]}
            >
              <Text style={[styles.legalButtonText, legalPanel === 'privacy' && styles.legalButtonTextActive]}>
                Privacy Policy
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setLegalPanel((current) => (current === 'terms' ? null : 'terms'))}
              style={[styles.legalButton, legalPanel === 'terms' && styles.legalButtonActive]}
            >
              <Text style={[styles.legalButtonText, legalPanel === 'terms' && styles.legalButtonTextActive]}>
                Terms
              </Text>
            </Pressable>
          </View>
          {legalPanel === 'privacy' && (
            <View style={styles.legalDetailBox}>
              <Text style={styles.legalDetailTitle}>Privacy Policy preview</Text>
              <Text style={styles.legalDetailText}>
                HealthWize currently stores preview profile details only in this local app session. A production
                release needs a published privacy policy explaining health data collection, storage, deletion, support
                contact, analytics, security, and third-party processors.
              </Text>
            </View>
          )}
          {legalPanel === 'terms' && (
            <View style={styles.legalDetailBox}>
              <Text style={styles.legalDetailTitle}>Terms of Conditions preview</Text>
              <Text style={styles.legalDetailText}>
                HealthWize provides wellness education only. It does not diagnose, treat, cure, or replace a qualified
                clinician. Users should seek urgent care for emergency symptoms and review medical decisions with a
                licensed professional.
              </Text>
            </View>
          )}
        </View>

        <Pressable
          onPress={() => {
            setShowAdvancedAccount((current) => !current);
            setDeleteArmed(false);
          }}
          style={styles.advancedSettingsButton}
        >
          <Text style={styles.advancedSettingsText}>
            {showAdvancedAccount ? 'Hide advanced account settings' : 'Advanced account settings'}
          </Text>
        </Pressable>

        {showAdvancedAccount && (
          <>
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
                  <Text style={styles.deleteUserText}>Reset profile, bio, focus tabs, and saved plan</Text>
                </View>
                <Text style={styles.deleteUserArrow}>Delete</Text>
              </Pressable>
            )}
          </>
        )}
      </View>

      <Disclaimer />
    </ScrollView>
  );
}
