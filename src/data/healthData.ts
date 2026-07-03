import type {
  BioProfile,
  Goal,
  EvidenceFilterKey,
  GoalIntent,
  GoalKey,
  GoalIntensity,
  HealthGoalKey,
  PresetGoalKey,
  ResearchSourceKey,
} from '../types/health';

export const goals: Goal[] = [
  {
    key: 'colon',
    label: 'Colon Health',
    query: 'support colorectal wellness',
    searched: '1,284 evidence records represented in this preview',
    recommendations: [
      {
        id: 'fiber-legumes',
        name: 'Beans, lentils, and high-fiber plants',
        category: 'Food',
        protection: 24,
        confidence: 87,
        sourceCount: 96,
        amount: '25-38 g total fiber daily, increased slowly',
        bestForm: 'Whole beans, lentils, oats, berries, and vegetables',
        explanation:
          'Higher dietary fiber is repeatedly associated with healthier colorectal outcomes, likely through gut transit time, short-chain fatty acids, and microbiome effects.',
        risks: ['Gas or bloating while adjusting', 'Can affect glucose if portions swing', 'May worsen some active bowel flares'],
        benefits: ['Improves LDL cholesterol', 'Supports steadier appetite', 'Feeds beneficial gut bacteria'],
        avoidIf: ['Active bowel obstruction', 'Severe flare of inflammatory bowel disease'],
      },
      {
        id: 'cruciferous',
        name: 'Cruciferous vegetables',
        category: 'Food',
        protection: 16,
        confidence: 78,
        sourceCount: 61,
        amount: '1-2 cups daily, cooked or chopped raw',
        bestForm: 'Broccoli, cabbage, arugula, bok choy, and Brussels sprouts',
        explanation:
          'Glucosinolates and isothiocyanates may support detoxification pathways and healthy cell signaling in colon tissue.',
        risks: ['Can cause gas', 'Very high intake may affect thyroid medication timing', 'May interact with warfarin due to vitamin K'],
        benefits: ['High in micronutrients', 'Supports liver enzyme activity', 'Helps increase meal volume with few calories'],
        avoidIf: ['Unstable warfarin dosing', 'Unmanaged thyroid medication schedule'],
      },
      {
        id: 'vitamin-d',
        name: 'Vitamin D3 sufficiency',
        category: 'Vitamin',
        protection: 14,
        confidence: 74,
        sourceCount: 82,
        amount: 'Often 1,000-2,000 IU daily, guided by 25(OH)D blood test',
        bestForm: 'D3 with a meal containing fat, plus safe sunlight when appropriate',
        explanation:
          'Adequate vitamin D status is linked with better colorectal health markers, though supplementation benefit varies by baseline level.',
        risks: ['Too much can raise calcium', 'Kidney stone risk in susceptible people', 'Can conflict with some kidney conditions'],
        benefits: ['Supports bone health', 'Helps immune function', 'May improve muscle function when deficient'],
        avoidIf: ['Hypercalcemia', 'Sarcoidosis', 'Advanced kidney disease without clinician guidance'],
      },
      {
        id: 'garlic-allium',
        name: 'Garlic and allium vegetables',
        category: 'Food',
        protection: 11,
        confidence: 68,
        sourceCount: 39,
        amount: '1-2 cloves garlic or similar allium serving most days',
        bestForm: 'Crushed fresh garlic rested 10 minutes before cooking',
        explanation:
          'Allium vegetables contain sulfur compounds studied for inflammation, oxidative stress, and carcinogen metabolism.',
        risks: ['Heartburn or stomach upset', 'Bleeding risk with blood thinners', 'Can trigger reflux symptoms'],
        benefits: ['May support blood pressure', 'Adds flavor without excess sodium', 'Potential antimicrobial effects'],
        avoidIf: ['Upcoming surgery', 'High-dose anticoagulant therapy'],
      },
      {
        id: 'exercise-sleep',
        name: 'Exercise plus consistent sleep',
        category: 'Habit',
        protection: 20,
        confidence: 84,
        sourceCount: 104,
        amount: '150-300 min weekly moderate activity and 7-9 hours sleep',
        bestForm: 'Brisk walking, resistance training, and regular sleep timing',
        explanation:
          'Activity, lower visceral fat, insulin sensitivity, and circadian regularity all connect to lower colorectal risk.',
        risks: ['Injury if progressed too fast', 'Fatigue if sleep timing is forced', 'May need adaptation for joint disease'],
        benefits: ['Improves mood', 'Supports glucose control', 'Improves cardiovascular fitness'],
        avoidIf: ['Uncleared chest pain', 'Acute injury', 'Severe untreated sleep apnea'],
      },
    ],
  },
  {
    key: 'heart',
    label: 'Heart Health',
    query: 'support cardiovascular wellness',
    searched: '2,012 guideline, cohort, and trial records represented in this preview',
    recommendations: [
      {
        id: 'olive-oil',
        name: 'Extra-virgin olive oil',
        category: 'Food',
        protection: 18,
        confidence: 86,
        sourceCount: 74,
        amount: '1-3 tablespoons daily replacing butter or refined oils',
        bestForm: 'Fresh extra-virgin olive oil stored away from heat and light',
        explanation:
          'Mediterranean-style eating patterns rich in olive oil are associated with lower cardiovascular events.',
        risks: ['Adds calories', 'Can worsen reflux for some', 'Quality varies by brand'],
        benefits: ['Improves meal satisfaction', 'Supports HDL function', 'Contains polyphenols'],
        avoidIf: ['Strict fat restriction from clinician'],
      },
      {
        id: 'omega-fish',
        name: 'Fatty fish or algae omega-3',
        category: 'Food',
        protection: 13,
        confidence: 80,
        sourceCount: 88,
        amount: '2 servings fatty fish weekly or clinician-guided algae EPA/DHA',
        bestForm: 'Salmon, sardines, trout, or third-party-tested algae oil',
        explanation:
          'Marine omega-3 fats can improve triglycerides and may support vascular health, especially when replacing processed meats.',
        risks: ['Mercury in some fish', 'Fish oil may increase bleeding tendency', 'GI burps or nausea'],
        benefits: ['Supports triglyceride control', 'May reduce inflammation markers', 'Supports brain health'],
        avoidIf: ['Fish allergy', 'High-dose blood thinner use without guidance'],
      },
      {
        id: 'nuts',
        name: 'Tree nuts',
        category: 'Food',
        protection: 15,
        confidence: 82,
        sourceCount: 69,
        amount: '1 small handful daily',
        bestForm: 'Unsalted walnuts, almonds, pistachios, or mixed nuts',
        explanation:
          'Nuts provide unsaturated fats, minerals, and fiber associated with better lipid profiles and cardiometabolic outcomes.',
        risks: ['Allergy risk', 'Calorie dense', 'May be hard to chew with dental issues'],
        benefits: ['Improves satiety', 'Supports magnesium intake', 'Portable protein and fat source'],
        avoidIf: ['Nut allergy'],
      },
    ],
  },
  {
    key: 'mental-anxiety',
    label: 'Mental Calm',
    query: 'support anxiety and calm with nutrition',
    searched: '943 nutrition psychiatry and lifestyle records represented in this preview',
    recommendations: [
      {
        id: 'fermented',
        name: 'Fermented foods',
        category: 'Food',
        protection: 12,
        confidence: 66,
        sourceCount: 34,
        amount: '1 serving daily if tolerated',
        bestForm: 'Live-culture yogurt, kefir, kimchi, sauerkraut, or tempeh',
        explanation:
          'Gut-brain-axis studies suggest fermented foods may support microbiome diversity and inflammatory balance.',
        risks: ['Histamine sensitivity', 'Sodium can be high', 'GI symptoms during adjustment'],
        benefits: ['Supports digestion', 'May improve nutrient absorption', 'Adds savory variety'],
        avoidIf: ['Severe histamine intolerance', 'Immunocompromised status without guidance'],
      },
      {
        id: 'magnesium',
        name: 'Magnesium-rich foods',
        category: 'Food',
        protection: 10,
        confidence: 70,
        sourceCount: 47,
        amount: 'Daily greens, pumpkin seeds, legumes, or cocoa',
        bestForm: 'Food first; glycinate supplement only if appropriate',
        explanation:
          'Magnesium supports sleep quality, muscle relaxation, and neurotransmitter pathways, with low intake common in many diets.',
        risks: ['Supplement diarrhea', 'Can interact with antibiotics', 'Unsafe high-dose use in kidney disease'],
        benefits: ['Supports sleep', 'May reduce cramps', 'Supports blood pressure'],
        avoidIf: ['Advanced kidney disease', 'Certain antibiotic schedules'],
      },
      {
        id: 'taurine',
        name: 'Taurine from food or supplement',
        category: 'Amino acid',
        protection: 8,
        confidence: 54,
        sourceCount: 22,
        amount: 'Food first; supplement dosing should be clinician reviewed',
        bestForm: 'Seafood, poultry, or a third-party-tested supplement',
        explanation:
          'Taurine is being studied for metabolic, nervous system, and healthy aging signals, but human wellness data is still early.',
        risks: ['Supplement quality varies', 'May lower blood pressure', 'Limited pregnancy safety data'],
        benefits: ['May support exercise recovery', 'Supports bile acid metabolism', 'May support calm focus'],
        avoidIf: ['Pregnancy without clinician guidance', 'Low blood pressure medications'],
      },
    ],
  },
  {
    key: 'mental-happiness',
    label: 'Happiness',
    query: 'support positive mood and emotional wellbeing',
    searched: '812 mood, lifestyle, and nutrition records represented in this preview',
    recommendations: [
      {
        id: 'morning-light',
        name: 'Morning outdoor light',
        category: 'Habit',
        protection: 13,
        confidence: 78,
        sourceCount: 48,
        amount: '10-20 minutes outside soon after waking',
        bestForm: 'Outdoor light plus a short walk when possible',
        explanation:
          'Consistent morning light can support circadian rhythm, daytime alertness, sleep timing, and mood stability.',
        risks: ['Sunburn without protection', 'May be hard during shift work', 'Weather can limit consistency'],
        benefits: ['Supports sleep timing', 'Encourages movement', 'May improve morning energy'],
        avoidIf: ['Light-triggered migraine without clinician guidance'],
      },
      {
        id: 'social-meal',
        name: 'Shared meals and social rhythm',
        category: 'Habit',
        protection: 11,
        confidence: 65,
        sourceCount: 31,
        amount: '2-4 intentional shared meals or check-ins weekly',
        bestForm: 'Low-pressure meals, walks, calls, or recurring community time',
        explanation:
          'Reliable social connection is consistently linked with better wellbeing and can make health habits easier to sustain.',
        risks: ['Can feel draining if over-scheduled', 'Needs boundaries', 'May require gradual rebuilding'],
        benefits: ['Supports belonging', 'Improves habit consistency', 'Can reduce isolation'],
        avoidIf: ['Unsafe relationship dynamics'],
      },
      {
        id: 'tryptophan-carbs',
        name: 'Protein plus colorful carbs',
        category: 'Food',
        protection: 9,
        confidence: 58,
        sourceCount: 26,
        amount: 'Balanced meals with protein, plants, and whole-food carbohydrates',
        bestForm: 'Eggs, yogurt, tofu, fish, beans, fruit, oats, potatoes, or whole grains',
        explanation:
          'Regular meals with enough protein and fiber-rich carbohydrates can support steadier energy and mood.',
        risks: ['Portions may need glucose tailoring', 'Food sensitivities vary', 'Skipping meals can worsen swings'],
        benefits: ['Supports satiety', 'Helps training recovery', 'Improves meal satisfaction'],
        avoidIf: ['Clinician-directed carbohydrate restriction without personalization'],
      },
    ],
  },
  {
    key: 'mental-memory-short',
    label: 'Short-Term Memory',
    query: 'support working memory attention and recall',
    searched: '691 cognition, sleep, and nutrition records represented in this preview',
    recommendations: [
      {
        id: 'sleep-regularity-memory',
        name: 'Sleep regularity',
        category: 'Habit',
        protection: 18,
        confidence: 83,
        sourceCount: 77,
        amount: 'Consistent sleep and wake window, aiming for 7-9 hours',
        bestForm: 'Same wake time, dark room, low late caffeine, and wind-down routine',
        explanation:
          'Short-term recall and working memory are sensitive to sleep quality, sleep timing, and next-day alertness.',
        risks: ['Rigid schedules can backfire', 'Insomnia may need clinician help', 'Sleep apnea needs screening'],
        benefits: ['Supports mood', 'Improves energy', 'May reduce cravings'],
        avoidIf: ['Untreated severe sleep symptoms without evaluation'],
      },
      {
        id: 'hydration-electrolytes',
        name: 'Hydration and minerals',
        category: 'Food',
        protection: 8,
        confidence: 60,
        sourceCount: 29,
        amount: 'Water across the day plus mineral-rich foods',
        bestForm: 'Water, fruit, vegetables, legumes, yogurt, and lightly salted meals if appropriate',
        explanation:
          'Even mild dehydration or under-fueling can make attention and immediate recall feel worse.',
        risks: ['Overhydration is possible', 'Sodium needs vary', 'Kidney or heart conditions may need limits'],
        benefits: ['Supports exercise', 'May reduce headaches', 'Helps digestion'],
        avoidIf: ['Fluid restriction from clinician'],
      },
      {
        id: 'focus-sprints',
        name: 'Focused recall sprints',
        category: 'Habit',
        protection: 7,
        confidence: 57,
        sourceCount: 23,
        amount: '10-25 minute single-task blocks with active recall',
        bestForm: 'Write, quiz, teach back, then take a short movement break',
        explanation:
          'Working memory improves when new information is actively recalled and distractions are deliberately reduced.',
        risks: ['Can fatigue if overdone', 'Notifications disrupt benefit', 'Needs realistic breaks'],
        benefits: ['Improves learning', 'Reduces task switching', 'Builds confidence'],
        avoidIf: ['Acute burnout where rest is the priority'],
      },
    ],
  },
  {
    key: 'mental-memory-long',
    label: 'Long-Term Memory',
    query: 'support long term memory and brain aging',
    searched: '1,036 brain aging, diet, and lifestyle records represented in this preview',
    recommendations: [
      {
        id: 'mediterranean-brain',
        name: 'Mediterranean-style pattern',
        category: 'Food',
        protection: 17,
        confidence: 80,
        sourceCount: 86,
        amount: 'Most meals built around plants, olive oil, fish, legumes, nuts, and whole grains',
        bestForm: 'Colorful plant-forward meals with fish or legumes as regular anchors',
        explanation:
          'Mediterranean-style eating patterns are associated with better cardiometabolic and brain-aging markers.',
        risks: ['Can be calorie dense', 'Fish allergies need swaps', 'May require budget planning'],
        benefits: ['Supports heart health', 'Adds fiber', 'Improves meal variety'],
        avoidIf: ['Food allergies without substitutions'],
      },
      {
        id: 'strength-brain',
        name: 'Strength plus aerobic training',
        category: 'Habit',
        protection: 15,
        confidence: 77,
        sourceCount: 72,
        amount: '2 strength sessions and 150 minutes moderate cardio weekly',
        bestForm: 'Progressive resistance training, brisk walking, cycling, swimming, or dancing',
        explanation:
          'Movement supports vascular health, insulin sensitivity, sleep, and neurotrophic signals connected to long-term brain health.',
        risks: ['Injury if progressed too fast', 'Needs adaptation for pain', 'Recovery matters'],
        benefits: ['Supports balance', 'Improves mood', 'Preserves muscle'],
        avoidIf: ['Uncleared chest pain or acute injury'],
      },
      {
        id: 'learning-novelty',
        name: 'Novel learning practice',
        category: 'Habit',
        protection: 9,
        confidence: 55,
        sourceCount: 34,
        amount: '2-3 sessions weekly learning something challenging and enjoyable',
        bestForm: 'Music, language, dance, strategy games, classes, or skill practice',
        explanation:
          'Long-term memory benefits from repetition, novelty, emotional relevance, and enough challenge to stay engaged.',
        risks: ['Frustration if too hard', 'Needs consistency', 'Screen fatigue if digital only'],
        benefits: ['Supports confidence', 'Adds social options', 'Creates purpose'],
        avoidIf: ['Overwhelm where simpler routines are needed first'],
      },
    ],
  },
  {
    key: 'mental-focus',
    label: 'Focus',
    query: 'support focus attention and mental energy',
    searched: '754 attention, nutrition, and habit records represented in this preview',
    recommendations: [
      {
        id: 'protein-breakfast',
        name: 'Protein-forward first meal',
        category: 'Food',
        protection: 10,
        confidence: 62,
        sourceCount: 39,
        amount: '25-35 g protein at the first meal if tolerated',
        bestForm: 'Greek yogurt, eggs, tofu, fish, beans, cottage cheese, or protein-rich leftovers',
        explanation:
          'A protein-rich first meal can support steadier appetite and energy for some people compared with low-protein starts.',
        risks: ['Needs kidney-condition guidance', 'May not fit appetite timing', 'Food intolerances vary'],
        benefits: ['Supports muscle', 'Improves satiety', 'Pairs well with fiber'],
        avoidIf: ['Clinician-directed protein restriction'],
      },
      {
        id: 'caffeine-boundary',
        name: 'Caffeine timing boundary',
        category: 'Habit',
        protection: 8,
        confidence: 66,
        sourceCount: 41,
        amount: 'Keep caffeine earlier and avoid chasing fatigue late day',
        bestForm: 'Coffee or tea after food, stopped 8-10 hours before bed when sleep is sensitive',
        explanation:
          'Caffeine can help attention, but late or excessive use can erode sleep and worsen next-day focus.',
        risks: ['Anxiety or jitters', 'Sleep disruption', 'Withdrawal headaches'],
        benefits: ['Improves alertness', 'May support exercise', 'Tea adds polyphenols'],
        avoidIf: ['Panic symptoms, pregnancy limits, or clinician caffeine restriction'],
      },
      {
        id: 'distraction-design',
        name: 'Distraction-light work setup',
        category: 'Habit',
        protection: 7,
        confidence: 59,
        sourceCount: 28,
        amount: 'One priority, visible timer, notifications off, clear next action',
        bestForm: '25-minute sprint, 5-minute reset, then review the next small task',
        explanation:
          'Focus is easier when the environment reduces choices and makes the next action obvious.',
        risks: ['Too much rigidity can frustrate', 'May need social accountability', 'Breaks are still important'],
        benefits: ['Reduces task switching', 'Improves completion', 'Supports planning'],
        avoidIf: ['Tasks requiring open-ended creative wandering'],
      },
    ],
  },
  {
    key: 'metabolic',
    label: 'Metabolic',
    query: 'support blood sugar and metabolic wellness',
    searched: '1,118 metabolic health records represented in this preview',
    recommendations: [
      {
        id: 'post-meal-walk',
        name: 'Post-meal walks',
        category: 'Habit',
        protection: 14,
        confidence: 76,
        sourceCount: 58,
        amount: '10-15 minutes after larger meals',
        bestForm: 'Easy walk, stairs, or light movement within an hour after eating',
        explanation:
          'Light movement after meals can support glucose handling and energy without requiring a full workout.',
        risks: ['May be uncomfortable after overeating', 'Needs safe walking area', 'Weather can limit consistency'],
        benefits: ['Supports digestion', 'Improves mood', 'Easy habit anchor'],
        avoidIf: ['Unstable dizziness or acute injury'],
      },
      {
        id: 'fiber-protein-plate',
        name: 'Fiber and protein plate',
        category: 'Food',
        protection: 13,
        confidence: 72,
        sourceCount: 52,
        amount: 'Protein, plants, and high-fiber carbs at most meals',
        bestForm: 'Beans, vegetables, yogurt, fish, tofu, poultry, oats, berries, or whole grains',
        explanation:
          'Combining protein and fiber-rich foods can support satiety and smoother energy patterns.',
        risks: ['Fiber needs gradual increases', 'Protein needs vary', 'GI symptoms can occur'],
        benefits: ['Supports LDL cholesterol', 'Improves fullness', 'Feeds gut bacteria'],
        avoidIf: ['Active bowel obstruction or protein restriction'],
      },
    ],
  },
  {
    key: 'sleep',
    label: 'Sleep',
    query: 'support sleep quality and recovery',
    searched: '887 sleep, nutrition, and behavior records represented in this preview',
    recommendations: [
      {
        id: 'sleep-window',
        name: 'Stable sleep window',
        category: 'Habit',
        protection: 16,
        confidence: 79,
        sourceCount: 65,
        amount: 'Keep wake time within a 60-minute range most days',
        bestForm: 'Morning light, consistent caffeine cutoff, and a repeatable wind-down',
        explanation:
          'A stable wake time and light rhythm can help the body predict sleep and recovery timing.',
        risks: ['Shift work needs adaptation', 'Insomnia may need care', 'Rigid rules can increase stress'],
        benefits: ['Supports mood', 'Improves focus', 'Helps appetite rhythm'],
        avoidIf: ['Severe untreated sleep issues without evaluation'],
      },
      {
        id: 'evening-meal',
        name: 'Gentle evening meal',
        category: 'Food',
        protection: 8,
        confidence: 56,
        sourceCount: 27,
        amount: 'Finish heavy meals 2-3 hours before bed when possible',
        bestForm: 'Balanced dinner, reflux-aware portions, and lighter late snacks if needed',
        explanation:
          'Late heavy meals can worsen reflux or sleep quality for some people, while under-eating can also wake people up.',
        risks: ['Can be unrealistic with schedules', 'May worsen hunger if too strict', 'Reflux triggers vary'],
        benefits: ['Supports digestion', 'May reduce reflux', 'Improves routine'],
        avoidIf: ['Medical nutrition timing needs'],
      },
    ],
  },
];

export const defaultBio =
  'Age 42, wants to support long-term colon health, family history of polyps, mild hypertension, occasional reflux, mostly sedentary, no known allergies.';

export const defaultBioProfile: BioProfile = {
  age: '42',
  sex: '',
  height: '',
  weight: '',
  bloodType: '',
  allergies: 'No known allergies',
  medications: '',
  familyHistory: 'Family history of polyps',
  diabetes: false,
  highBloodPressure: true,
  highCholesterol: false,
  asthma: false,
  kidneyDisease: false,
  heartDisease: false,
  otherConditions: 'Occasional reflux',
  lifestyleNotes: 'Mostly sedentary. Wants to support long-term colon health.',
};

export const defaultFocusKeys: HealthGoalKey[] = [];

export const focusOptions: { key: PresetGoalKey; label: string; group: string; description: string }[] = [
  { key: 'colon', label: 'Colon health', group: 'Body', description: 'Fiber, gut rhythm, and colorectal wellness' },
  { key: 'heart', label: 'Heart health', group: 'Body', description: 'Cardiovascular food and habit support' },
  { key: 'metabolic', label: 'Metabolic health', group: 'Body', description: 'Energy, glucose, and meal rhythm' },
  { key: 'sleep', label: 'Sleep', group: 'Recovery', description: 'Recovery, sleep timing, and evening routines' },
  { key: 'mental-anxiety', label: 'Anxiety and calm', group: 'Mind', description: 'Calm, stress load, and nervous system support' },
  { key: 'mental-happiness', label: 'Happiness', group: 'Mind', description: 'Positive mood and emotional wellbeing' },
  { key: 'mental-memory-short', label: 'Short-term memory', group: 'Mind', description: 'Working memory, recall, and attention' },
  { key: 'mental-memory-long', label: 'Long-term memory', group: 'Mind', description: 'Brain aging, learning, and recall over time' },
  { key: 'mental-focus', label: 'Focus', group: 'Mind', description: 'Attention, mental energy, and distraction control' },
];

const intentCopy: Record<GoalIntent, { label: string; query: string; frame: string }> = {
  prevent: {
    label: 'prevent risk',
    query: 'prevention and risk reduction',
    frame: 'lowering risk factors and building protective routines',
  },
  manage: {
    label: 'manage symptoms',
    query: 'management and daily support',
    frame: 'tracking symptoms, reducing triggers, and supporting clinician-guided care',
  },
  learn: {
    label: 'understand care options',
    query: 'education and treatment questions',
    frame: 'learning what to ask a qualified clinician and what safety issues to watch',
  },
};

const intensityCopy: Record<GoalIntensity, { label: string; cadence: string; confidence: number }> = {
  light: { label: 'light', cadence: '1-2 small actions weekly', confidence: 48 },
  steady: { label: 'steady', cadence: '2-4 repeatable actions weekly', confidence: 58 },
  deep: { label: 'deep', cadence: 'daily tracking plus clinician-reviewed next steps', confidence: 66 },
};

export const researchSourceOptions: {
  key: ResearchSourceKey;
  label: string;
  description: string;
  group: 'Scholarly' | 'Trusted web';
}[] = [
  {
    key: 'pubmed',
    label: 'PubMed',
    description: 'Biomedical studies, clinical reviews, and NIH-indexed literature',
    group: 'Scholarly',
  },
  {
    key: 'openalex',
    label: 'OpenAlex',
    description: 'Broad scholarly coverage across medicine, science, and public health',
    group: 'Scholarly',
  },
  {
    key: 'semantic-scholar',
    label: 'Semantic Scholar',
    description: 'Citation graph, influential papers, abstracts, and related studies',
    group: 'Scholarly',
  },
  {
    key: 'europe-pmc',
    label: 'Europe PMC',
    description: 'Biomedical and life-science papers, including open-access full text',
    group: 'Scholarly',
  },
  {
    key: 'medlineplus',
    label: 'MedlinePlus',
    description: 'Patient-friendly NIH/NLM health education pages',
    group: 'Trusted web',
  },
  {
    key: 'cdc',
    label: 'CDC',
    description: 'Public-health guidance, prevention, outbreaks, and conditions',
    group: 'Trusted web',
  },
  {
    key: 'nih',
    label: 'NIH institutes',
    description: 'Condition pages and research updates from NIH institutes',
    group: 'Trusted web',
  },
  {
    key: 'who-nhs',
    label: 'WHO / NHS',
    description: 'Global and health-system guidance for conditions and symptoms',
    group: 'Trusted web',
  },
  {
    key: 'academic-medical-centers',
    label: 'Academic medical centers',
    description: 'Mayo, Cleveland Clinic, major hospitals, and university health systems',
    group: 'Trusted web',
  },
  {
    key: 'specialty-societies',
    label: 'Specialty societies',
    description: 'Guidelines and education from professional medical organizations',
    group: 'Trusted web',
  },
];

export const defaultResearchSources: ResearchSourceKey[] = [
  'pubmed',
  'openalex',
  'semantic-scholar',
  'europe-pmc',
  'medlineplus',
  'cdc',
  'nih',
  'academic-medical-centers',
];

export const evidenceFilterOptions: {
  key: EvidenceFilterKey;
  label: string;
  description: string;
}[] = [
  { key: 'guidelines', label: 'Guidelines', description: 'Prioritize clinical and specialty-society guidance' },
  { key: 'meta-analyses', label: 'Meta-analyses', description: 'Prefer systematic reviews and pooled evidence' },
  { key: 'clinical-trials', label: 'Clinical trials', description: 'Highlight randomized and interventional studies' },
  { key: 'reviews', label: 'Reviews', description: 'Include high-quality narrative and clinical reviews' },
  { key: 'recent', label: 'Recent papers', description: 'Surface newer research when it passes quality checks' },
];

export const defaultEvidenceFilters: EvidenceFilterKey[] = ['guidelines', 'meta-analyses', 'clinical-trials', 'reviews'];

const makeCustomKey = (issue: string): HealthGoalKey => {
  const slug = issue
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 28);

  return `custom-${slug || 'health-issue'}-${Date.now().toString(36)}`;
};

const makeLabel = (issue: string) =>
  issue
    .trim()
    .split(/\s+/)
    .slice(0, 4)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(' ');

export const createCustomGoal = (
  issue: string,
  intent: GoalIntent,
  intensity: GoalIntensity,
  researchSources: ResearchSourceKey[] = defaultResearchSources,
  evidenceFilters: EvidenceFilterKey[] = defaultEvidenceFilters,
): Goal => {
  const cleanIssue = issue.trim();
  const intentInfo = intentCopy[intent];
  const intensityInfo = intensityCopy[intensity];
  const label = makeLabel(cleanIssue);
  const key = makeCustomKey(cleanIssue);

  return {
    key,
    label,
    issue: cleanIssue,
    intent,
    intensity,
    researchSources,
    evidenceFilters,
    isCustom: true,
    query: `${intentInfo.query} for ${cleanIssue}`,
    searched: `Research preview: ${researchSources.length} source indexes selected, 0 live sources retrieved in this local build. Connect live APIs before using for medical decisions.`,
    recommendations: [
      {
        id: `${key}-clinician-map`,
        name: 'Clarify the issue and red flags',
        category: 'Habit',
        protection: 12,
        confidence: intensityInfo.confidence,
        sourceCount: researchSources.length,
        amount: intensityInfo.cadence,
        bestForm: 'Write symptoms, timing, medications, allergies, family history, and questions before appointments',
        explanation: `For ${cleanIssue}, HealthWize can organize education around ${intentInfo.frame}. A production version should query ${researchSources.join(', ')}, apply quality filters, retrieve dates and citations, then rank recommendations.`,
        risks: ['Self-diagnosis can miss urgent signs', 'Online summaries may be outdated', 'Symptoms can need in-person care'],
        benefits: ['Makes appointments more useful', 'Improves symptom context', 'Keeps questions organized'],
        avoidIf: ['Emergency symptoms, severe pain, trouble breathing, chest pain, stroke signs, or suicidal thoughts'],
      },
      {
        id: `${key}-lifestyle-baseline`,
        name: 'Build a baseline support routine',
        category: 'Habit',
        protection: 10,
        confidence: Math.max(44, intensityInfo.confidence - 6),
        sourceCount: researchSources.length,
        amount: intensityInfo.cadence,
        bestForm: 'Sleep, hydration, movement, nutrition, stress load, and symptom tracking matched to tolerance',
        explanation: `A baseline routine can support general resilience while you investigate ${cleanIssue}. It should not replace diagnosis, medication, procedures, or clinician-directed treatment.`,
        risks: ['Overdoing changes can flare symptoms', 'Generic routines may not fit every condition', 'Tracking can become stressful'],
        benefits: ['Creates useful patterns', 'Supports energy', 'Helps identify triggers'],
        avoidIf: ['Clinician has advised rest, fluid limits, diet restriction, or activity restriction'],
      },
      {
        id: `${key}-source-check`,
        name: 'Look up current trusted sources',
        category: 'Habit',
        protection: 8,
        confidence: Math.max(40, intensityInfo.confidence - 12),
        sourceCount: researchSources.length,
        amount: 'Use current sources before making health decisions',
        bestForm: 'Clinician guidance, CDC/NIH/NHS/Mayo/Cleveland Clinic, specialty society guidelines, and recent reviews',
        explanation: `This custom tab is intentionally a preview. To cover any disease or sickness safely, the app needs live PubMed, OpenAlex, Semantic Scholar, and Europe PMC retrieval, dates, citations, contraindication checks, and clinician review.`,
        risks: ['Search results can be low quality', 'Guidelines change', 'Advice may differ by age, pregnancy, medicines, and comorbidities'],
        benefits: ['Improves trust', 'Adds source transparency', 'Helps prepare clinician questions'],
        avoidIf: ['Urgent or worsening symptoms that need immediate care'],
      },
    ],
  };
};

export const goalTabs: { key: GoalKey; label: string }[] = [
  { key: 'bio', label: 'Bio' },
  { key: 'daily', label: 'Daily' },
  { key: 'add', label: 'Add Tab' },
  { key: 'colon', label: 'Colon Health' },
  { key: 'heart', label: 'Heart' },
  { key: 'metabolic', label: 'Metabolic' },
  { key: 'sleep', label: 'Sleep' },
  { key: 'mental-anxiety', label: 'Calm' },
  { key: 'mental-happiness', label: 'Happiness' },
  { key: 'mental-memory-short', label: 'Short Memory' },
  { key: 'mental-memory-long', label: 'Long Memory' },
  { key: 'mental-focus', label: 'Focus' },
  { key: 'total', label: 'Total Plan' },
];
