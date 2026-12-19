import { ProgressState, SimulationId } from '../types';

const STORAGE_KEY = 'understanding_the_internet_progress_v1';

export const DEFAULT_PROGRESS: ProgressState = {
  startedLessons: [],
  completedLessons: [],
  quizScores: {},
  completedSimulations: [],
  lastVisitedLessonId: null,
  lastVisitedSectionIndex: 0,
  fontScale: 1,
  certificateName: '',
  assessmentResult: null,
};

export function loadProgress(): ProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      startedLessons: Array.isArray(parsed.startedLessons) ? parsed.startedLessons : [],
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      quizScores: parsed.quizScores && typeof parsed.quizScores === 'object' ? parsed.quizScores : {},
      completedSimulations: Array.isArray(parsed.completedSimulations)
        ? (parsed.completedSimulations as SimulationId[])
        : [],
      fontScale:
        typeof parsed.fontScale === 'number' && parsed.fontScale >= 0.9 && parsed.fontScale <= 1.25
          ? parsed.fontScale
          : 1,
    };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveProgress(state: ProgressState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in restricted browsing contexts
  }
}

export function resetProgress(): ProgressState {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return { ...DEFAULT_PROGRESS };
}
