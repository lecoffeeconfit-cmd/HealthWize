import {
  calculateCompletion,
  calculateDailyTargets,
  createEmptyStreak,
  generateDailyHealthItems,
  updateStreakForCheckin,
} from './dailyHealth';
import type { BioProfile } from '../types/health';

const emptyProfile: BioProfile = {
  age: '',
  sex: '',
  height: '',
  weight: '',
  bloodType: '',
  allergies: '',
  medications: '',
  familyHistory: '',
  diabetes: false,
  highBloodPressure: false,
  highCholesterol: false,
  asthma: false,
  kidneyDisease: false,
  heartDisease: false,
  otherConditions: '',
  lifestyleNotes: '',
};

const defaults = {
  profile: emptyProfile,
  bio: '',
  goals: [],
  selectedItems: [],
  savedArticles: [],
};

function assert(condition: unknown, message: string) {
  if (!condition) {
    throw new Error(message);
  }
}

function testMissingProfileData() {
  const targets = calculateDailyTargets(defaults);
  const items = generateDailyHealthItems({ ...defaults, userId: 'user-1', date: '2026-07-03' });

  assert(targets.waterMl > 0, 'water target should have a safe fallback');
  assert(targets.proteinG > 0, 'protein target should have a safe fallback');
  assert(items.length >= 5, 'missing profile should still generate default daily tasks');
  const forbidden = ['de', 'ath'].join('');
  assert(items.every((item) => item.title.toLowerCase().includes(forbidden) === false), 'copy must avoid forbidden wording');
}

function testCompletedAndPartialDays() {
  const items = generateDailyHealthItems({ ...defaults, userId: 'user-1', date: '2026-07-03' });
  const partial = items.map((item, index) => ({ ...item, is_completed: index === 0 }));
  const complete = items.map((item) => ({ ...item, is_completed: true }));

  const partialCheckin = calculateCompletion(partial);
  const completeCheckin = calculateCompletion(complete);

  assert(partialCheckin.completion_percentage < 80, 'partial day should not be successful');
  assert(completeCheckin.completion_percentage === 100, 'completed day should be 100%');
  assert(completeCheckin.is_successful, 'completed day should count as successful');
}

function testMissedDayAndStreaks() {
  const firstDay = generateDailyHealthItems({ ...defaults, userId: 'user-1', date: '2026-07-01' }).map((item) => ({
    ...item,
    is_completed: true,
  }));
  const secondSuccess = generateDailyHealthItems({ ...defaults, userId: 'user-1', date: '2026-07-02' }).map((item) => ({
    ...item,
    is_completed: true,
  }));
  const missed = generateDailyHealthItems({ ...defaults, userId: 'user-1', date: '2026-07-04' });
  const newSuccess = generateDailyHealthItems({ ...defaults, userId: 'user-1', date: '2026-07-04' }).map((item) => ({
    ...item,
    is_completed: true,
  }));

  let streak = createEmptyStreak('user-1');
  streak = updateStreakForCheckin(streak, calculateCompletion(firstDay));
  streak = updateStreakForCheckin(streak, calculateCompletion(secondSuccess));
  streak = updateStreakForCheckin(streak, calculateCompletion(secondSuccess));

  assert(streak.current_streak === 2, 'consecutive days should increment once per date');
  assert(streak.total_successful_days === 2, 'same date should not double-count');

  streak = updateStreakForCheckin(streak, calculateCompletion(missed));
  assert(streak.current_streak === 0, 'missed gap should reset current streak to zero');

  streak = updateStreakForCheckin(streak, calculateCompletion(newSuccess));
  assert(streak.current_streak === 1, 'new successful day after miss should restart at one');
  assert(streak.longest_streak === 2, 'longest streak should preserve the previous best');
}

testMissingProfileData();
testCompletedAndPartialDays();
testMissedDayAndStreaks();
