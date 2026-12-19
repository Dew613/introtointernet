import { useState } from 'react';
import { CheckCircle2, Circle, RotateCcw } from 'lucide-react';
import { LessonData, PageRoute, ProgressState } from '../types';
import { PLAYGROUND_CARDS } from '../data/lessons';

interface ProgressPageProps {
  lessons: LessonData[];
  progress: ProgressState;
  onStartLesson: (lessonId: number) => void;
  onNavigate: (page: PageRoute) => void;
  onResetProgress: () => void;
}

export function ProgressPage({
  lessons,
  progress,
  onStartLesson,
  onNavigate,
  onResetProgress,
}: ProgressPageProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const completedCount = progress.completedLessons.length;
  const pct = Math.round((completedCount / lessons.length) * 100);
  const quizEntries = Object.values(progress.quizScores);
  const totalQuizCorrect = quizEntries.reduce((s, q) => s + q.score, 0);
  const totalQuizQuestions = quizEntries.reduce((s, q) => s + q.total, 0);
  const avgQuizPct =
    totalQuizQuestions > 0 ? Math.round((totalQuizCorrect / totalQuizQuestions) * 100) : null;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <h1 className="font-display text-3xl font-semibold text-navy sm:text-4xl">
            My Progress
          </h1>
          <p className="max-w-2xl text-base text-muted">
            Your progress is saved privately right inside this browser—no account or sign-in needed.
          </p>
        </div>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-hairline bg-surface px-3.5 py-2 text-xs font-medium text-muted hover:text-danger cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset progress
          </button>
        ) : (
          <div className="flex items-center gap-2 rounded-lg bg-danger-soft px-3 py-2 text-xs">
            <span className="font-medium text-navy">Clear saved progress?</span>
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                setConfirmReset(false);
              }}
              className="rounded bg-danger px-2.5 py-1 font-medium text-white cursor-pointer"
            >
              Yes, reset
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="rounded bg-surface px-2.5 py-1 font-medium text-navy cursor-pointer"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      {/* Overview Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-hairline bg-surface p-5">
          <p className="text-xs font-medium text-muted">Overall Completion</p>
          <p className="mt-1 font-display text-3xl font-semibold tabular-nums text-navy">{pct}%</p>
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-surface-subtle">
            <div className="h-full bg-accent transition-all" style={{ width: `${pct}%` }} />
          </div>
        </div>
        <div className="rounded-2xl border border-hairline bg-surface p-5">
          <p className="text-xs font-medium text-muted">Lessons Completed</p>
          <p className="mt-1 font-display text-3xl font-semibold tabular-nums text-navy">
            {completedCount} / {lessons.length}
          </p>
          <p className="mt-2 text-xs text-muted tabular-nums">
            {progress.startedLessons.length} started
          </p>
        </div>
        <div className="rounded-2xl border border-hairline bg-surface p-5">
          <p className="text-xs font-medium text-muted">Practice Activities Tried</p>
          <p className="mt-1 font-display text-3xl font-semibold tabular-nums text-navy">
            {progress.completedSimulations.length} / {PLAYGROUND_CARDS.length}
          </p>
          <button
            type="button"
            onClick={() => onNavigate('playground')}
            className="mt-2 text-xs font-medium text-accent hover:underline cursor-pointer"
          >
            Open Playground →
          </button>
        </div>
        <div className="rounded-2xl border border-hairline bg-surface p-5">
          <p className="text-xs font-medium text-muted">Average Quiz Score</p>
          <p className="mt-1 font-display text-3xl font-semibold tabular-nums text-navy">
            {avgQuizPct !== null ? `${avgQuizPct}%` : '—'}
          </p>
          <p className="mt-2 text-xs text-muted tabular-nums">
            {quizEntries.length} lesson quiz{quizEntries.length === 1 ? '' : 'zes'} completed
          </p>
        </div>
      </div>

      {/* Final Assessment Callout */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-accent/25 bg-accent-soft/60 p-6">
        <div className="space-y-1">
          <h2 className="font-display text-xl font-semibold text-navy">
            {progress.assessmentResult
              ? `Final Assessment: ${progress.assessmentResult.score} / ${progress.assessmentResult.total}`
              : 'Ready for the Final Assessment?'}
          </h2>
          <p className="text-sm text-ink">
            {progress.assessmentResult
              ? 'View your certificate or retake the randomized 20-question assessment anytime.'
              : 'Complete 20 randomized questions covering all 15 lessons to earn your Internet Literacy Graduate certificate.'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('assessment')}
          className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover cursor-pointer"
        >
          {progress.assessmentResult ? 'View Results & Certificate' : 'Go to Final Assessment'}
        </button>
      </div>

      {/* Lesson-by-Lesson Table */}
      <div className="space-y-3">
        <h2 className="font-display text-2xl font-semibold text-navy">Lesson Breakdown</h2>
        <div className="divide-y divide-hairline overflow-hidden rounded-2xl border border-hairline bg-surface">
          {lessons.map((lesson) => {
            const done = progress.completedLessons.includes(lesson.id);
            const started = progress.startedLessons.includes(lesson.id);
            const quiz = progress.quizScores[lesson.id];
            return (
              <div
                key={lesson.id}
                className="flex flex-wrap items-center justify-between gap-4 px-5 py-3.5"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {done ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-success" aria-label="Completed" />
                  ) : (
                    <Circle
                      className={`h-5 w-5 shrink-0 ${started ? 'text-accent' : 'text-muted/40'}`}
                      aria-label={started ? 'In progress' : 'Not started'}
                    />
                  )}
                  <div className="min-w-0">
                    <button
                      type="button"
                      onClick={() => onStartLesson(lesson.id)}
                      className="text-left text-sm font-semibold text-navy hover:text-accent cursor-pointer"
                    >
                      Lesson {lesson.id}: {lesson.title}
                    </button>
                    <p className="text-xs text-muted">
                      {done ? 'Completed' : started ? 'Started' : 'Not started'} · {lesson.category}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-xs tabular-nums">
                  <span className="text-muted">
                    {quiz ? `Quiz: ${quiz.score}/${quiz.total}` : 'No quiz score yet'}
                  </span>
                  <button
                    type="button"
                    onClick={() => onStartLesson(lesson.id)}
                    className="font-medium text-accent hover:underline cursor-pointer"
                  >
                    {done ? 'Review' : 'Open'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
