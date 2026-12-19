import { useState } from 'react';
import { CheckCircle2, Clock } from 'lucide-react';
import { LessonData, ProgressState } from '../types';

interface LessonsIndexPageProps {
  lessons: LessonData[];
  progress: ProgressState;
  onStartLesson: (lessonId: number, sectionIndex?: number) => void;
}

const CATEGORIES = ['All', 'Foundations', 'Everyday Tools', 'Safety & Smart Use'] as const;

export function LessonsIndexPage({ lessons, progress, onStartLesson }: LessonsIndexPageProps) {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');

  const visible =
    filter === 'All' ? lessons : lessons.filter((l) => l.category === filter);

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="font-display text-3xl font-semibold text-navy sm:text-4xl">
          Course Lessons
        </h1>
        <p className="max-w-2xl text-base text-muted">
          Fifteen bite-sized, plain-English lessons moving from how the internet connects your home
          to browsing, emailing, AI search, and spotting scams confidently.
        </p>
      </div>

      {/* Filter Tabs */}
      <div
        role="group"
        aria-label="Filter lessons by topic"
        className="inline-flex flex-wrap gap-1 rounded-xl bg-surface-subtle p-1"
      >
        {CATEGORIES.map((cat) => {
          const active = filter === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-surface text-navy shadow-xs'
                  : 'text-muted hover:text-navy'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="divide-y divide-hairline overflow-hidden rounded-2xl border border-hairline bg-surface">
        {visible.map((lesson) => {
          const done = progress.completedLessons.includes(lesson.id);
          const quiz = progress.quizScores[lesson.id];
          return (
            <button
              key={lesson.id}
              type="button"
              onClick={() => onStartLesson(lesson.id, 0)}
              className="flex w-full flex-col gap-3 p-5 text-left transition-colors hover:bg-surface-subtle sm:flex-row sm:items-center sm:justify-between sm:p-6 cursor-pointer"
            >
              <div className="space-y-1">
                <p className="text-xs text-muted tabular-nums">
                  Lesson {lesson.id} · {lesson.category} ·{' '}
                  <span className="inline-flex items-center gap-1">
                    <Clock className="inline h-3 w-3" aria-hidden="true" />
                    {lesson.estimatedMinutes} min
                  </span>
                </p>
                <h2 className="font-display text-xl font-semibold text-navy">
                  {lesson.title}
                </h2>
                <p className="max-w-2xl text-sm text-ink">{lesson.description}</p>
              </div>
              <div className="flex items-center gap-4 shrink-0 sm:flex-col sm:items-end sm:gap-1">
                {done ? (
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-success">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Completed
                  </span>
                ) : (
                  <span className="text-sm font-medium text-accent">Open lesson →</span>
                )}
                {quiz && (
                  <span className="text-xs tabular-nums text-muted">
                    Quiz: {quiz.score}/{quiz.total}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
