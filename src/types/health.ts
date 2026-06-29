export type PresetGoalKey =
  | 'colon'
  | 'heart'
  | 'metabolic'
  | 'sleep'
  | 'mental-anxiety'
  | 'mental-happiness'
  | 'mental-memory-short'
  | 'mental-memory-long'
  | 'mental-focus';

export type CustomGoalKey = `custom-${string}`;

export type HealthGoalKey = PresetGoalKey | CustomGoalKey;

export type GoalKey = 'bio' | 'add' | HealthGoalKey | 'total';

export type BioProfile = {
  age: string;
  sex: string;
  height: string;
  weight: string;
  bloodType: string;
  allergies: string;
  medications: string;
  familyHistory: string;
  diabetes: boolean;
  highBloodPressure: boolean;
  highCholesterol: boolean;
  asthma: boolean;
  kidneyDisease: boolean;
  heartDisease: boolean;
  otherConditions: string;
  lifestyleNotes: string;
};

export type Recommendation = {
  id: string;
  name: string;
  category: 'Food' | 'Vitamin' | 'Amino acid' | 'Habit';
  protection: number;
  confidence: number;
  sourceCount: number;
  amount: string;
  bestForm: string;
  explanation: string;
  risks: string[];
  benefits: string[];
  avoidIf: string[];
};

export type GoalIntent = 'prevent' | 'manage' | 'learn';

export type GoalIntensity = 'light' | 'steady' | 'deep';

export type Goal = {
  key: HealthGoalKey;
  label: string;
  query: string;
  searched: string;
  recommendations: Recommendation[];
  issue?: string;
  intent?: GoalIntent;
  intensity?: GoalIntensity;
  isCustom?: boolean;
};

export type AuthProvider = 'Email' | 'Google' | 'Apple';

export type AuthUser = {
  name: string;
  email: string;
  provider: AuthProvider;
  focusKeys: HealthGoalKey[];
};
