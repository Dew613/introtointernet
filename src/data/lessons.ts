import { LessonData, PlaygroundCard, QuizQuestion } from '../types';
import { LESSONS_PART_1 } from './lessonsPart1';
import { LESSONS_PART_2 } from './lessonsPart2';
import { LESSONS_PART_3 } from './lessonsPart3';

export const ALL_LESSONS: LessonData[] = [
  ...LESSONS_PART_1,
  ...LESSONS_PART_2,
  ...LESSONS_PART_3,
];

export function getLessonById(id: number): LessonData | undefined {
  return ALL_LESSONS.find((lesson) => lesson.id === id);
}

export const PLAYGROUND_CARDS: PlaygroundCard[] = [
  {
    id: 'password-workshop',
    title: 'Password Workshop',
    description:
      'Experiment with fictional passphrases and see live strength feedback, requirement checks, and plain-English tips.',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    lessonId: 2,
    iconName: 'KeyRound',
  },
  {
    id: 'account-portal',
    title: 'Create an Account & Log In',
    description:
      'Try registering and signing into the fictional MyLearningPortal to see how accounts, errors, and logout work.',
    difficulty: 'Beginner',
    estimatedMinutes: 6,
    lessonId: 2,
    iconName: 'UserPlus',
  },
  {
    id: 'email-simulator',
    title: 'Email Simulator',
    description:
      'Practice composing, sending, attaching files, comparing Reply vs. Reply All, and spotting suspicious emails.',
    difficulty: 'Beginner',
    estimatedMinutes: 8,
    lessonId: 3,
    iconName: 'Mail',
  },
  {
    id: 'url-detective',
    title: 'URL Detective',
    description:
      'Inspect fictional web addresses to spot real domains, subdomains, and subtle red flags before clicking.',
    difficulty: 'Intermediate',
    estimatedMinutes: 6,
    lessonId: 5,
    iconName: 'SearchCheck',
  },
  {
    id: 'browser-practice',
    title: 'Browser Practice',
    description:
      'Open tabs, reopen closed tabs, bookmark pages, check History, and practice Windows and Mac shortcuts.',
    difficulty: 'Beginner',
    estimatedMinutes: 7,
    lessonId: 6,
    iconName: 'Compass',
  },
  {
    id: 'smartphone-simulator',
    title: 'Smartphone Simulator',
    description:
      'Toggle Wi-Fi and cellular 4G/5G on a fictional phone to see how mobile connectivity and app permissions behave.',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    lessonId: 8,
    iconName: 'Smartphone',
  },
  {
    id: 'search-vs-ai',
    title: 'Search vs. AI',
    description:
      'Compare simulated Google-style results side by side with an AI summary and test conversational follow-up prompts.',
    difficulty: 'Intermediate',
    estimatedMinutes: 7,
    lessonId: 9,
    iconName: 'Sparkles',
  },
  {
    id: 'cloud-storage',
    title: 'Cloud Storage',
    description:
      'Move fictional files between a phone, cloud storage, and a laptop—then test what happens if the phone is lost.',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    lessonId: 10,
    iconName: 'Cloud',
  },
  {
    id: 'spot-the-scam',
    title: 'Spot the Scam',
    description:
      'Review fictional emails, text messages, and browser pop-ups and tap the clues that reveal whether they are safe.',
    difficulty: 'Applied',
    estimatedMinutes: 8,
    lessonId: 11,
    iconName: 'ShieldAlert',
  },
  {
    id: 'file-manager',
    title: 'File Manager',
    description:
      'Download a fictional PDF, locate it inside Downloads, check its extension, and attach it to a simulated email.',
    difficulty: 'Beginner',
    estimatedMinutes: 6,
    lessonId: 13,
    iconName: 'FolderOpen',
  },
  {
    id: 'online-checkout',
    title: 'Online Checkout',
    description:
      'Shop a pretend bookshop, add items to your cart, review your total, and finish a fictional checkout safely.',
    difficulty: 'Applied',
    estimatedMinutes: 6,
    lessonId: 14,
    iconName: 'ShoppingCart',
  },
  {
    id: 'troubleshooting-challenge',
    title: 'Troubleshooting Challenge',
    description:
      'Solve five everyday internet glitches step by step—from sluggish Wi-Fi to missing downloads.',
    difficulty: 'Applied',
    estimatedMinutes: 7,
    lessonId: 15,
    iconName: 'Wrench',
  },
];

/**
 * Generates 20 randomized questions covering all 15 lessons:
 * Picks 1 question from each of the 15 lessons first, then 5 additional unique questions.
 */
export function buildFinalAssessmentQuestions(): QuizQuestion[] {
  const shuffle = <T,>(items: T[]): T[] => {
    const arr = [...items];
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };

  const chosen: QuizQuestion[] = [];
  const remainder: QuizQuestion[] = [];

  for (const lesson of ALL_LESSONS) {
    const shuffled = shuffle(lesson.questions);
    if (shuffled.length > 0) {
      chosen.push(shuffled[0]);
      remainder.push(...shuffled.slice(1));
    }
  }

  const extras = shuffle(remainder).slice(0, Math.max(0, 20 - chosen.length));
  return shuffle([...chosen, ...extras]);
}
