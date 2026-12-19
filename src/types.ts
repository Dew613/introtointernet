export type PageRoute =
  | 'home'
  | 'lessons'
  | 'lesson'
  | 'progress'
  | 'playground'
  | 'glossary'
  | 'facts'
  | 'assessment';

export type SimulationId =
  | 'how-internet-works'
  | 'password-workshop'
  | 'account-portal'
  | 'email-simulator'
  | 'messaging-compare'
  | 'url-breakdown-dns'
  | 'url-detective'
  | 'browser-practice'
  | 'browser-challenge'
  | 'smartphone-simulator'
  | 'search-vs-ai'
  | 'cloud-storage'
  | 'spot-the-scam'
  | 'social-media-check'
  | 'file-manager'
  | 'online-checkout'
  | 'troubleshooting-challenge';

export type QuestionType = 'multiple-choice' | 'true-false';

export interface QuizQuestion {
  id: string;
  lessonId: number;
  type: QuestionType;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: Array<{ label: string; text: string }>;
  example?: { title: string; body: string };
  whyCare?: string;
  funFact?: string;
  illustrationKey?: 'undersea' | 'cloud' | 'safe' | 'hero';
  simulationId?: SimulationId;
  simulationLabel?: string;
}

export interface LessonData {
  id: number;
  title: string;
  shortTitle: string;
  category: 'Foundations' | 'Everyday Tools' | 'Safety & Smart Use';
  estimatedMinutes: number;
  description: string;
  summary: string;
  keyTakeaways: string[];
  sections: LessonSection[];
  questions: QuizQuestion[];
  primarySimulation?: SimulationId;
}

export interface GlossaryEntry {
  term: string;
  definition: string;
  example: string;
  iconName: string;
}

export interface InternetFact {
  id: number;
  title: string;
  body: string;
  category: string;
  relatedLessonId?: number;
}

export interface PlaygroundCard {
  id: SimulationId;
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Applied';
  estimatedMinutes: number;
  lessonId: number;
  iconName: string;
}

export interface AssessmentResult {
  score: number;
  total: number;
  completedAt: string;
  passed: boolean;
  topicScores: Array<{
    lessonId: number;
    lessonTitle: string;
    correct: number;
    total: number;
  }>;
}

export interface ProgressState {
  startedLessons: number[];
  completedLessons: number[];
  quizScores: Record<number, { score: number; total: number }>;
  completedSimulations: SimulationId[];
  lastVisitedLessonId: number | null;
  lastVisitedSectionIndex: number;
  fontScale: number;
  certificateName: string;
  assessmentResult: AssessmentResult | null;
}
