export type GoalKey = 'bio' | 'colon' | 'heart' | 'mental' | 'total';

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

export type Goal = {
  key: Exclude<GoalKey, 'bio' | 'total'>;
  label: string;
  query: string;
  searched: string;
  recommendations: Recommendation[];
};

export type AuthProvider = 'Email' | 'Google' | 'Apple';

export type AuthUser = {
  name: string;
  email: string;
  provider: AuthProvider;
};
