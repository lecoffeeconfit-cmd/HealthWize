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

export type GoalKey = 'bio' | 'daily' | 'add' | HealthGoalKey | 'total';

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

export type ResearchSourceKey =
  | 'pubmed'
  | 'openalex'
  | 'semantic-scholar'
  | 'europe-pmc'
  | 'medlineplus'
  | 'cdc'
  | 'nih'
  | 'who-nhs'
  | 'academic-medical-centers'
  | 'specialty-societies';

export type EvidenceFilterKey = 'guidelines' | 'meta-analyses' | 'clinical-trials' | 'reviews' | 'recent';

export type Goal = {
  key: HealthGoalKey;
  label: string;
  query: string;
  searched: string;
  recommendations: Recommendation[];
  issue?: string;
  intent?: GoalIntent;
  intensity?: GoalIntensity;
  researchSources?: ResearchSourceKey[];
  evidenceFilters?: EvidenceFilterKey[];
  isCustom?: boolean;
  backendTabId?: string;
};

export type AuthProvider = 'Email' | 'Google' | 'Apple';

export type AuthUser = {
  id?: string;
  name: string;
  email: string;
  provider: AuthProvider;
  focusKeys: HealthGoalKey[];
  token?: string;
};

export type DailyHealthSourceType = 'bio' | 'plan' | 'article' | 'default';

export type DailyHealthItem = {
  id: string;
  user_id: string;
  title: string;
  description: string;
  target_amount: number;
  target_unit: string;
  completed_amount: number;
  is_completed: boolean;
  source_type: DailyHealthSourceType;
  source_reference_id?: string;
  date: string;
  created_at: string;
  updated_at: string;
};

export type DailyHealthCheckin = {
  id: string;
  user_id: string;
  date: string;
  completed_items: number;
  total_items: number;
  completion_percentage: number;
  is_successful: boolean;
  created_at: string;
  updated_at: string;
};

export type UserHealthStreak = {
  user_id: string;
  current_streak: number;
  longest_streak: number;
  last_successful_date?: string;
  total_successful_days: number;
  successful_dates: string[];
  created_at: string;
  updated_at: string;
};

export type SavedArticleReference = {
  id: string;
  title: string;
  summary: string;
  sourceName?: string;
  url?: string;
};
