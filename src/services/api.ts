import type {
  AuthUser,
  BioProfile,
  EvidenceFilterKey,
  GoalIntent,
  GoalIntensity,
  HealthGoalKey,
  ResearchSourceKey,
} from '../types/health';

declare const process: { env?: Record<string, string | undefined> };

const expoEnv = process.env ?? {};

export const API_BASE_URL = expoEnv?.EXPO_PUBLIC_API_URL ?? 'http://127.0.0.1:8080/api';
export const ALLOW_LOCAL_PREVIEW_AUTH = expoEnv?.EXPO_PUBLIC_ALLOW_LOCAL_PREVIEW_AUTH === 'true';

type BackendUser = {
  id: string;
  name: string;
  email: string;
  provider: AuthUser['provider'];
  focusKeys: HealthGoalKey[];
};

type AuthResponse = {
  token: string;
  user: BackendUser;
};

export type ProfileResponse = BioProfile & {
  naturalLanguageNotes: string;
  updatedAt: string;
};

export type ResearchSearchResponse = {
  queryId: string;
  issue: string;
  intent: GoalIntent;
  sourceCount: number;
  results: {
    id: string;
    sourceName: string;
    title: string;
    url: string;
    summary: string;
    evidenceType: string;
    publishedDate: string;
    score: number;
  }[];
  warnings: string[];
};

export type TabResponse = {
  id: string;
  label: string;
  issue: string;
  intent: GoalIntent;
  intensity: GoalIntensity;
  researchSources: ResearchSourceKey[];
  evidenceFilters: EvidenceFilterKey[];
  createdAt: string;
};

async function request<T>(path: string, options: RequestInit = {}, token?: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  if (!response.ok) {
    const payload = (await response.json().catch(() => null)) as { error?: string } | null;
    throw new Error(payload?.error ?? `HealthWize API request failed with ${response.status}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

function toAuthUser(payload: AuthResponse): AuthUser {
  return {
    id: payload.user.id,
    name: payload.user.name,
    email: payload.user.email,
    provider: payload.user.provider,
    focusKeys: payload.user.focusKeys,
    token: payload.token,
  };
}

export const healthWizeApi = {
  async register(name: string, email: string, password: string, focusKeys: HealthGoalKey[]) {
    const payload = await request<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password, focusKeys }),
    });
    return toAuthUser(payload);
  },

  async login(email: string, password: string) {
    const payload = await request<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    return toAuthUser(payload);
  },

  async deleteAccount(token: string) {
    await request<void>('/users/me', { method: 'DELETE' }, token);
  },

  async getProfile(token: string) {
    return request<ProfileResponse>('/profile', {}, token);
  },

  async saveProfile(token: string, profile: BioProfile, naturalLanguageNotes: string) {
    return request<ProfileResponse>('/profile', {
      method: 'PUT',
      body: JSON.stringify({ ...profile, naturalLanguageNotes }),
    }, token);
  },

  async listTabs(token: string) {
    return request<TabResponse[]>('/tabs', {}, token);
  },

  async createTab(
    token: string,
    issue: string,
    intent: GoalIntent,
    intensity: GoalIntensity,
    researchSources: ResearchSourceKey[],
    evidenceFilters: EvidenceFilterKey[],
  ) {
    return request<TabResponse>('/tabs', {
      method: 'POST',
      body: JSON.stringify({ issue, intent, intensity, researchSources, evidenceFilters }),
    }, token);
  },

  async deleteTab(token: string, id: string) {
    await request<void>(`/tabs/${id}`, { method: 'DELETE' }, token);
  },

  async searchHealthIssue(
    token: string,
    issue: string,
    intent: GoalIntent,
    intensity: GoalIntensity,
    sources: ResearchSourceKey[],
    evidenceFilters: EvidenceFilterKey[],
  ) {
    return request<ResearchSearchResponse>('/research/search', {
      method: 'POST',
      body: JSON.stringify({ issue, intent, intensity, sources, evidenceFilters, limit: 5 }),
    }, token);
  },
};
