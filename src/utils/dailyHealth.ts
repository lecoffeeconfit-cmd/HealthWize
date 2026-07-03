import type {
  BioProfile,
  DailyHealthCheckin,
  DailyHealthItem,
  DailyHealthSourceType,
  Goal,
  Recommendation,
  SavedArticleReference,
  UserHealthStreak,
} from '../types/health';

const DAY_MS = 24 * 60 * 60 * 1000;
const SUCCESS_THRESHOLD = 80;

type DailyTargetInput = {
  profile: BioProfile;
  bio: string;
  goals: Goal[];
  selectedItems: Recommendation[];
  savedArticles?: SavedArticleReference[];
};

type DailyTargets = {
  waterMl: number;
  proteinG: number;
  fiberG: number;
  steps: number;
  sleepHours: number;
};

type NewItemInput = {
  userId: string;
  date: string;
  now: string;
  title: string;
  description: string;
  targetAmount: number;
  targetUnit: string;
  sourceType: DailyHealthSourceType;
  sourceReferenceId?: string;
};

export function getLocalDateKey(date = new Date()): string {
  return date.toISOString().slice(0, 10);
}

export function calculateDailyTargets({ profile, bio, goals, selectedItems }: DailyTargetInput): DailyTargets {
  const weightKg = parseWeightKg(profile.weight);
  const sex = profile.sex.trim().toLowerCase();
  const notes = `${bio} ${profile.lifestyleNotes} ${profile.otherConditions}`.toLowerCase();
  const goalLabels = goals.map((goal) => goal.label.toLowerCase()).join(' ');
  const itemText = selectedItems.map((item) => `${item.name} ${item.amount} ${item.explanation}`).join(' ').toLowerCase();
  const isActive = /(active|athlete|walk|run|gym|strength|exercise)/.test(notes);
  const isSedentary = /(sedentary|desk|inactive|limited mobility)/.test(notes);
  const hasKidneyConcern = profile.kidneyDisease || /kidney|renal|fluid restriction|protein restriction/.test(notes);

  const baseWater = weightKg ? Math.round(clamp(weightKg * 32, 1800, 3400) / 50) * 50 : sex.includes('female') ? 2200 : 2600;
  const waterMl = hasKidneyConcern ? Math.min(baseWater, 2000) : baseWater;
  const proteinMultiplier = isActive ? 1.2 : 0.9;
  const proteinG = hasKidneyConcern ? 55 : Math.round(clamp((weightKg ?? 75) * proteinMultiplier, 55, 130));
  const fiberG = goalLabels.includes('colon') || itemText.includes('fiber') ? 30 : sex.includes('female') ? 25 : 30;
  const steps = isActive ? 9000 : isSedentary ? 6000 : 7500;
  const sleepHours = goalLabels.includes('sleep') || itemText.includes('sleep') ? 8 : 7.5;

  return { waterMl, proteinG, fiberG, steps, sleepHours };
}

export function generateDailyHealthItems(input: DailyTargetInput & { userId: string; date?: string }): DailyHealthItem[] {
  const date = input.date ?? getLocalDateKey();
  const now = new Date().toISOString();
  const targets = calculateDailyTargets(input);
  const items: DailyHealthItem[] = [
    makeItem({
      userId: input.userId,
      date,
      now,
      title: 'Hydration target',
      description: 'General wellness target based on your profile. Adjust if a clinician has given fluid guidance.',
      targetAmount: targets.waterMl,
      targetUnit: 'ml water',
      sourceType: hasProfileDetail(input.profile) ? 'bio' : 'default',
    }),
    makeItem({
      userId: input.userId,
      date,
      now,
      title: 'Protein target',
      description: 'General wellness target to support meals and recovery. Use clinician guidance for kidney disease or special diets.',
      targetAmount: targets.proteinG,
      targetUnit: 'g protein',
      sourceType: hasProfileDetail(input.profile) ? 'bio' : 'default',
    }),
    makeItem({
      userId: input.userId,
      date,
      now,
      title: 'Fiber target',
      description: 'General wellness target from food-first habits. Increase gradually and skip if your clinician advised restriction.',
      targetAmount: targets.fiberG,
      targetUnit: 'g fiber',
      sourceType: input.goals.some((goal) => goal.key === 'colon') ? 'plan' : 'default',
      sourceReferenceId: input.goals.find((goal) => goal.key === 'colon')?.key,
    }),
    makeItem({
      userId: input.userId,
      date,
      now,
      title: 'Walking target',
      description: 'Easy movement target for general wellness. Keep it comfortable and adapt for pain, injury, or clinician limits.',
      targetAmount: targets.steps,
      targetUnit: 'steps',
      sourceType: 'default',
    }),
    makeItem({
      userId: input.userId,
      date,
      now,
      title: 'Sleep target',
      description: 'General wellness target for sleep opportunity and routine consistency.',
      targetAmount: targets.sleepHours,
      targetUnit: 'hours',
      sourceType: input.goals.some((goal) => goal.key === 'sleep') ? 'plan' : 'default',
      sourceReferenceId: input.goals.find((goal) => goal.key === 'sleep')?.key,
    }),
  ];

  input.selectedItems.slice(0, 4).forEach((item) => {
    items.push(
      makeItem({
        userId: input.userId,
        date,
        now,
        title: planTaskTitle(item),
        description: `From your generated health plan: ${item.amount}. This is a general wellness target, not guaranteed medical benefit.`,
        targetAmount: 1,
        targetUnit: 'time',
        sourceType: 'plan',
        sourceReferenceId: item.id,
      }),
    );
  });

  const articleItems = (input.savedArticles ?? []).slice(0, 3).map((article) =>
    makeArticleItem({ article, userId: input.userId, date, now }),
  );

  return dedupeItems([...items, ...articleItems]).slice(0, 12);
}

export function calculateCompletion(items: DailyHealthItem[]): DailyHealthCheckin {
  const total = items.length;
  const completed = items.filter((item) => item.is_completed).length;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
  const now = new Date().toISOString();
  return {
    id: `checkin-${items[0]?.user_id ?? 'local'}-${items[0]?.date ?? getLocalDateKey()}`,
    user_id: items[0]?.user_id ?? 'local',
    date: items[0]?.date ?? getLocalDateKey(),
    completed_items: completed,
    total_items: total,
    completion_percentage: percentage,
    is_successful: percentage >= SUCCESS_THRESHOLD,
    created_at: now,
    updated_at: now,
  };
}

export function createEmptyStreak(userId: string): UserHealthStreak {
  const now = new Date().toISOString();
  return {
    user_id: userId,
    current_streak: 0,
    longest_streak: 0,
    total_successful_days: 0,
    successful_dates: [],
    created_at: now,
    updated_at: now,
  };
}

export function updateStreakForCheckin(streak: UserHealthStreak, checkin: DailyHealthCheckin): UserHealthStreak {
  if (!checkin.is_successful) {
    const yesterday = shiftDateKey(checkin.date, -1);
    const missedGap = Boolean(streak.last_successful_date && streak.last_successful_date < yesterday);
    return { ...streak, current_streak: missedGap ? 0 : streak.current_streak, updated_at: new Date().toISOString() };
  }

  if (streak.successful_dates.includes(checkin.date)) {
    return { ...streak, updated_at: new Date().toISOString() };
  }

  const yesterday = shiftDateKey(checkin.date, -1);
  const continues = streak.last_successful_date === yesterday;
  const currentStreak = continues ? streak.current_streak + 1 : 1;
  const successfulDates = [...streak.successful_dates, checkin.date].sort();

  return {
    ...streak,
    current_streak: currentStreak,
    longest_streak: Math.max(streak.longest_streak, currentStreak),
    last_successful_date: checkin.date,
    total_successful_days: streak.total_successful_days + 1,
    successful_dates: successfulDates,
    updated_at: new Date().toISOString(),
  };
}

export function mergeChecklistCompletion(previous: DailyHealthItem[], next: DailyHealthItem[]): DailyHealthItem[] {
  const previousById = new Map(previous.map((item) => [item.id, item]));
  return next.map((item) => {
    const existing = previousById.get(item.id);
    return existing ? { ...item, completed_amount: existing.completed_amount, is_completed: existing.is_completed } : item;
  });
}

function makeItem(input: NewItemInput): DailyHealthItem {
  const stableTitle = input.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return {
    id: `${input.date}-${input.sourceType}-${input.sourceReferenceId ?? stableTitle}`,
    user_id: input.userId,
    title: input.title,
    description: input.description,
    target_amount: input.targetAmount,
    target_unit: input.targetUnit,
    completed_amount: 0,
    is_completed: false,
    source_type: input.sourceType,
    source_reference_id: input.sourceReferenceId,
    date: input.date,
    created_at: input.now,
    updated_at: input.now,
  };
}

function makeArticleItem({
  article,
  userId,
  date,
  now,
}: {
  article: SavedArticleReference;
  userId: string;
  date: string;
  now: string;
}) {
  const text = `${article.title} ${article.summary}`.toLowerCase();
  if (/walk|walking|steps|physical activity|exercise/.test(text)) {
    return makeItem({
      userId,
      date,
      now,
      title: 'Article-backed walk',
      description: `From saved article: ${article.title}. Keep this as a comfortable walking habit unless clinician guidance says otherwise.`,
      targetAmount: 10,
      targetUnit: 'minutes',
      sourceType: 'article',
      sourceReferenceId: article.id,
    });
  }
  if (/sleep|circadian|bedtime/.test(text)) {
    return makeItem({
      userId,
      date,
      now,
      title: 'Article-backed sleep routine',
      description: `From saved article: ${article.title}. Use this as a routine cue, not medical treatment.`,
      targetAmount: 1,
      targetUnit: 'routine',
      sourceType: 'article',
      sourceReferenceId: article.id,
    });
  }
  if (/protein|fiber|hydration|water|meal/.test(text)) {
    return makeItem({
      userId,
      date,
      now,
      title: 'Article-backed meal habit',
      description: `From saved article: ${article.title}. Review the source before changing doses or supplements.`,
      targetAmount: 1,
      targetUnit: 'meal habit',
      sourceType: 'article',
      sourceReferenceId: article.id,
    });
  }
  return makeItem({
    userId,
    date,
    now,
    title: 'Review saved article',
    description: `Review this article's recommendation safely: ${article.title}. No dosage task was created because the habit was uncertain.`,
    targetAmount: 1,
    targetUnit: 'review',
    sourceType: 'article',
    sourceReferenceId: article.id,
  });
}

function planTaskTitle(item: Recommendation): string {
  if (item.category === 'Vitamin') {
    return `Review ${item.name}`;
  }
  if (item.category === 'Habit') {
    return item.name;
  }
  return `Add ${item.name}`;
}

function parseWeightKg(weight: string): number | undefined {
  const value = Number(weight.match(/\d+(\.\d+)?/)?.[0]);
  if (!Number.isFinite(value) || value <= 0) {
    return undefined;
  }
  return /kg|kilogram/i.test(weight) ? value : value * 0.453592;
}

function hasProfileDetail(profile: BioProfile): boolean {
  return Boolean(profile.age.trim() || profile.sex.trim() || profile.height.trim() || profile.weight.trim());
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function shiftDateKey(dateKey: string, offset: number) {
  return getLocalDateKey(new Date(new Date(`${dateKey}T00:00:00.000Z`).getTime() + offset * DAY_MS));
}

function dedupeItems(items: DailyHealthItem[]) {
  const seen = new Set<string>();
  return items.filter((item) => {
    const key = `${item.title}-${item.source_reference_id ?? item.source_type}`;
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
}
