import { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Lightbulb,
  BookOpen,
} from 'lucide-react';
import { LessonData, ProgressState, SimulationId } from '../types';
import { SafeImage } from './SafeImage';
import { QuizSection } from './QuizSection';
import { SimulationRouter } from './simulations/SimulationRouter';

interface LessonViewerPageProps {
  lesson: LessonData;
  sectionIndex: number;
  totalLessons: number;
  progress: ProgressState;
  onChangeSection: (index: number) => void;
  onCompleteLesson: (lessonId: number) => void;
  onQuizComplete: (lessonId: number, score: number, total: number) => void;
  onSimulationComplete: (id: SimulationId) => void;
  onGoToLesson: (lessonId: number) => void;
  onBackToLessons: () => void;
}

export function LessonViewerPage({
  lesson,
  sectionIndex,
  totalLessons,
  progress,
  onChangeSection,
  onCompleteLesson,
  onQuizComplete,
  onSimulationComplete,
  onGoToLesson,
  onBackToLessons,
}: LessonViewerPageProps) {
  // Steps = all learning sections + Knowledge Check + Summary
  const quizStepIdx = lesson.sections.length;
  const summaryStepIdx = lesson.sections.length + 1;
  const totalSteps = lesson.sections.length + 2;

  const safeIdx = Math.min(Math.max(sectionIndex, 0), totalSteps - 1);
  const currentSection = lesson.sections[safeIdx];
  const isCompleted = progress.completedLessons.includes(lesson.id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [lesson.id, safeIdx]);

  const stepLabels = [
    ...lesson.sections.map((s, i) => `${i + 1}. ${s.title}`),
    `${lesson.sections.length + 1}. Knowledge Check`,
    `${lesson.sections.length + 2}. Summary`,
  ];

  const handleNext = () => {
    if (safeIdx < totalSteps - 1) {
      onChangeSection(safeIdx + 1);
    }
  };

  const handlePrev = () => {
    if (safeIdx > 0) {
      onChangeSection(safeIdx - 1);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      {/* Breadcrumb & Header */}
      <div className="space-y-4">
        <button
          type="button"
          onClick={onBackToLessons}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-accent cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to all lessons
        </button>

        <div className="space-y-2 border-b border-hairline pb-5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
            <span className="tabular-nums">
              Lesson {lesson.id} of {totalLessons}
            </span>
            <span aria-hidden="true">·</span>
            <span>{lesson.category}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {lesson.estimatedMinutes} min
            </span>
            {isCompleted && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-medium text-success">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  Completed
                </span>
              </>
            )}
          </div>
          <h1 className="font-display text-3xl font-semibold text-navy sm:text-4xl">
            {lesson.title}
          </h1>
          <p className="text-base text-muted">{lesson.description}</p>
        </div>

        {/* Section Progress Strip */}
        <nav aria-label="Lesson sections" className="space-y-2">
          <div className="flex items-center justify-between text-xs font-medium text-muted tabular-nums">
            <span>
              Part {safeIdx + 1} of {totalSteps}
            </span>
            <span>{Math.round(((safeIdx + 1) / totalSteps) * 100)}% through this lesson</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {stepLabels.map((lbl, idx) => {
              const active = idx === safeIdx;
              const visited = idx < safeIdx;
              return (
                <button
                  key={lbl}
                  type="button"
                  onClick={() => onChangeSection(idx)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-accent text-white'
                      : visited
                        ? 'bg-accent-soft text-navy hover:bg-accent/20'
                        : 'bg-surface-subtle text-muted hover:text-navy'
                  }`}
                >
                  {idx + 1}.{' '}
                  {idx === quizStepIdx
                    ? 'Knowledge Check'
                    : idx === summaryStepIdx
                      ? 'Summary'
                      : `Section ${idx + 1}`}
                </button>
              );
            })}
          </div>
        </nav>
      </div>

      {/* Section Content */}
      <div key={`${lesson.id}-${safeIdx}`} className="animate-fade-in space-y-6">
        {currentSection && (
          <article className="space-y-6">
            <h2 className="font-display text-2xl font-semibold text-navy sm:text-3xl">
              {currentSection.title}
            </h2>

            {currentSection.illustrationKey && (
              <SafeImage
                illustrationKey={currentSection.illustrationKey}
                alt={`Illustration supporting ${currentSection.title}`}
                aspectClass="aspect-[16/9]"
                className="border border-hairline"
              />
            )}

            <div className="space-y-4 text-base leading-relaxed text-ink">
              {currentSection.paragraphs.map((p, i) => (
                <p key={i} className="max-w-[70ch]">
                  {p}
                </p>
              ))}
            </div>

            {currentSection.bullets && (
              <div className="divide-y divide-hairline overflow-hidden rounded-2xl border border-hairline bg-surface">
                {currentSection.bullets.map((b) => (
                  <div key={b.label} className="p-4 sm:px-6">
                    <p className="text-base font-semibold text-navy">{b.label}</p>
                    <p className="mt-1 text-sm leading-relaxed text-ink">{b.text}</p>
                  </div>
                ))}
              </div>
            )}

            {currentSection.example && (
              <div className="rounded-2xl border border-hairline bg-surface-subtle p-5 sm:p-6">
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-navy">
                  <BookOpen className="h-4 w-4 text-accent" aria-hidden="true" />
                  {currentSection.example.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink">
                  {currentSection.example.body}
                </p>
              </div>
            )}

            {currentSection.whyCare && (
              <div className="rounded-2xl border border-accent/25 bg-accent-soft/60 p-5 sm:p-6">
                <p className="text-sm font-semibold text-accent">Why Should I Care?</p>
                <p className="mt-1.5 text-base leading-relaxed text-navy">
                  {currentSection.whyCare}
                </p>
              </div>
            )}

            {currentSection.funFact && (
              <div className="rounded-2xl border border-warm/25 bg-warm-soft p-5 sm:p-6">
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-warm">
                  <Lightbulb className="h-4 w-4" aria-hidden="true" />
                  Fun Fact
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-navy">
                  {currentSection.funFact}
                </p>
              </div>
            )}

            {currentSection.simulationId && (
              <div className="space-y-3 pt-2">
                {currentSection.simulationLabel && (
                  <p className="text-sm font-semibold text-accent">
                    Hands-On Activity · {currentSection.simulationLabel}
                  </p>
                )}
                <SimulationRouter
                  id={currentSection.simulationId}
                  onComplete={() => onSimulationComplete(currentSection.simulationId!)}
                />
              </div>
            )}
          </article>
        )}

        {safeIdx === quizStepIdx && (
          <QuizSection
            questions={lesson.questions}
            previousScore={progress.quizScores[lesson.id]}
            onComplete={(score, total) => onQuizComplete(lesson.id, score, total)}
          />
        )}

        {safeIdx === summaryStepIdx && (
          <div className="space-y-6 rounded-2xl border border-hairline bg-surface p-6 sm:p-8">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-success">Lesson Summary</p>
              <h2 className="font-display text-2xl font-semibold text-navy sm:text-3xl">
                What to remember from Lesson {lesson.id}
              </h2>
              <p className="text-base leading-relaxed text-ink">{lesson.summary}</p>
            </div>

            <div className="space-y-3 rounded-xl bg-surface-subtle p-5">
              <p className="text-sm font-semibold text-navy">Key Takeaways</p>
              <ul className="space-y-2 text-sm text-ink">
                {lesson.keyTakeaways.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-success"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onCompleteLesson(lesson.id)}
                className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                  isCompleted
                    ? 'bg-success-soft text-success'
                    : 'bg-success text-white hover:opacity-90'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                {isCompleted ? 'Lesson Marked Complete' : 'Mark Lesson Complete'}
              </button>

              {lesson.id < totalLessons && (
                <button
                  type="button"
                  onClick={() => {
                    onCompleteLesson(lesson.id);
                    onGoToLesson(lesson.id + 1);
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover cursor-pointer"
                >
                  Continue to Lesson {lesson.id + 1}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Previous / Next Navigation Bar */}
      <div className="flex items-center justify-between gap-4 border-t border-hairline pt-6">
        <button
          type="button"
          onClick={handlePrev}
          disabled={safeIdx === 0}
          className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-surface px-4 py-2.5 text-sm font-medium text-navy hover:bg-surface-subtle disabled:opacity-40 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Previous
        </button>

        {safeIdx < totalSteps - 1 ? (
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover cursor-pointer"
          >
            {safeIdx === lesson.sections.length - 1
              ? 'Next: Knowledge Check'
              : safeIdx === quizStepIdx
                ? 'Next: Lesson Summary'
                : 'Next Section'}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : lesson.id < totalLessons ? (
          <button
            type="button"
            onClick={() => {
              onCompleteLesson(lesson.id);
              onGoToLesson(lesson.id + 1);
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover cursor-pointer"
          >
            Lesson {lesson.id + 1}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              onCompleteLesson(lesson.id);
              onBackToLessons();
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover cursor-pointer"
          >
            Finish Lessons
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
