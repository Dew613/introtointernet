import { useMemo, useState } from 'react';
import { Award, CheckCircle2, AlertCircle, Printer, RotateCcw } from 'lucide-react';
import { AssessmentResult, ProgressState, QuizQuestion } from '../types';
import { ALL_LESSONS, buildFinalAssessmentQuestions } from '../data/lessons';

interface FinalAssessmentPageProps {
  progress: ProgressState;
  onSaveResult: (result: AssessmentResult) => void;
  onUpdateCertName: (name: string) => void;
  onOpenLesson: (lessonId: number) => void;
}

export function FinalAssessmentPage({
  progress,
  onSaveResult,
  onUpdateCertName,
  onOpenLesson,
}: FinalAssessmentPageProps) {
  const [questions, setQuestions] = useState<QuizQuestion[]>(() => buildFinalAssessmentQuestions());
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showCertOnly, setShowCertOnly] = useState(Boolean(progress.assessmentResult));

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === questions.length;

  const computedResult = useMemo<AssessmentResult | null>(() => {
    if (!submitted) return progress.assessmentResult;
    const byLesson = new Map<number, { correct: number; total: number }>();
    let totalCorrect = 0;

    for (const q of questions) {
      const ok = answers[q.id] === q.correctIndex;
      if (ok) totalCorrect += 1;
      const prev = byLesson.get(q.lessonId) ?? { correct: 0, total: 0 };
      byLesson.set(q.lessonId, { correct: prev.correct + (ok ? 1 : 0), total: prev.total + 1 });
    }

    const topicScores = Array.from(byLesson.entries())
      .sort(([a], [b]) => a - b)
      .map(([lessonId, stats]) => ({
        lessonId,
        lessonTitle: ALL_LESSONS.find((l) => l.id === lessonId)?.shortTitle ?? `Lesson ${lessonId}`,
        correct: stats.correct,
        total: stats.total,
      }));

    return {
      score: totalCorrect,
      total: questions.length,
      completedAt: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      passed: totalCorrect >= Math.ceil(questions.length * 0.7),
      topicScores,
    };
  }, [submitted, questions, answers, progress.assessmentResult]);

  const handleSubmit = () => {
    if (!allAnswered) return;
    setSubmitted(true);
    setShowCertOnly(false);

    const byLesson = new Map<number, { correct: number; total: number }>();
    let totalCorrect = 0;
    for (const q of questions) {
      const ok = answers[q.id] === q.correctIndex;
      if (ok) totalCorrect += 1;
      const prev = byLesson.get(q.lessonId) ?? { correct: 0, total: 0 };
      byLesson.set(q.lessonId, { correct: prev.correct + (ok ? 1 : 0), total: prev.total + 1 });
    }
    const topicScores = Array.from(byLesson.entries())
      .sort(([a], [b]) => a - b)
      .map(([lessonId, stats]) => ({
        lessonId,
        lessonTitle: ALL_LESSONS.find((l) => l.id === lessonId)?.shortTitle ?? `Lesson ${lessonId}`,
        correct: stats.correct,
        total: stats.total,
      }));

    onSaveResult({
      score: totalCorrect,
      total: questions.length,
      completedAt: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      passed: totalCorrect >= Math.ceil(questions.length * 0.7),
      topicScores,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetake = () => {
    setQuestions(buildFinalAssessmentQuestions());
    setAnswers({});
    setSubmitted(false);
    setShowCertOnly(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if ((submitted || showCertOnly) && computedResult) {
    const mastered = computedResult.topicScores.filter((t) => t.correct === t.total);
    const review = computedResult.topicScores.filter((t) => t.correct < t.total);
    const displayName = progress.certificateName.trim() || 'Your Name Here';

    return (
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 no-print">
          <div className="space-y-1">
            <h1 className="font-display text-3xl font-semibold text-navy sm:text-4xl">
              Assessment Results
            </h1>
            <p className="text-base text-muted">
              Final score:{' '}
              <strong className="tabular-nums text-navy">
                {computedResult.score} / {computedResult.total}
              </strong>{' '}
              ({Math.round((computedResult.score / computedResult.total) * 100)}%) · Completed{' '}
              {computedResult.completedAt}
            </p>
          </div>
          <button
            type="button"
            onClick={handleRetake}
            className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-surface px-4 py-2 text-sm font-medium text-navy hover:bg-surface-subtle cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Retake Assessment
          </button>
        </div>

        {/* Certificate Section */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-4 rounded-xl bg-surface-subtle p-4 no-print">
            <div className="flex-1 min-w-[220px]">
              <label
                htmlFor="cert-name-input"
                className="mb-1 block text-xs font-semibold text-navy"
              >
                Preferred name for your certificate
              </label>
              <input
                id="cert-name-input"
                type="text"
                value={progress.certificateName}
                onChange={(e) => onUpdateCertName(e.target.value)}
                placeholder="Type your preferred display name"
                className="w-full max-w-md rounded-lg border border-hairline bg-surface px-3.5 py-2 text-sm text-navy"
              />
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover cursor-pointer whitespace-nowrap shrink-0"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              Print / Save as PDF
            </button>
          </div>

          <div className="print-only-cert rounded-2xl border-2 border-navy bg-surface p-8 text-center shadow-sm sm:p-12">
            <div className="mx-auto max-w-2xl space-y-5 border border-hairline p-6 sm:p-10">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent-soft text-accent">
                <Award className="h-7 w-7" aria-hidden="true" />
              </div>
              <p className="text-xs font-semibold tracking-widest text-muted uppercase">
                Certificate of Achievement
              </p>
              <h2 className="font-display text-3xl font-semibold text-navy sm:text-4xl">
                Internet Literacy Graduate
              </h2>
              <p className="text-sm text-muted">This proudly certifies that</p>
              <p className="border-b border-hairline pb-3 font-display text-2xl font-semibold text-accent sm:text-3xl">
                {displayName}
              </p>
              <p className="text-sm leading-relaxed text-ink">
                has completed the <strong>Understanding the Internet</strong> course assessment,
                demonstrating practical confidence across internet fundamentals, online accounts,
                email, browsers, cloud storage, AI search, privacy, and everyday troubleshooting.
              </p>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-6 text-xs text-muted">
                <span>Date: {computedResult.completedAt}</span>
                <span className="tabular-nums">
                  Final Score: {computedResult.score} / {computedResult.total}
                </span>
                <span>Understanding the Internet</span>
              </div>
            </div>
          </div>
        </section>

        {/* Topics Mastered & Topics to Review */}
        <section className="grid gap-5 md:grid-cols-2 no-print">
          <div className="space-y-3 rounded-2xl border border-hairline bg-surface p-5">
            <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-navy">
              <CheckCircle2 className="h-5 w-5 text-success" aria-hidden="true" />
              Topics Mastered ({mastered.length})
            </h3>
            {mastered.length === 0 ? (
              <p className="text-sm text-muted">Retake after reviewing to build mastery badges.</p>
            ) : (
              <ul className="space-y-1.5 text-sm text-ink">
                {mastered.map((t) => (
                  <li key={t.lessonId} className="flex justify-between">
                    <span>
                      Lesson {t.lessonId}: {t.lessonTitle}
                    </span>
                    <span className="font-mono text-xs text-success tabular-nums">
                      {t.correct}/{t.total}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="space-y-3 rounded-2xl border border-hairline bg-surface p-5">
            <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-navy">
              <AlertCircle className="h-5 w-5 text-warm" aria-hidden="true" />
              Topics to Review ({review.length})
            </h3>
            {review.length === 0 ? (
              <p className="text-sm text-success">Incredible—you answered every topic cleanly!</p>
            ) : (
              <ul className="space-y-2 text-sm text-ink">
                {review.map((t) => (
                  <li key={t.lessonId} className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenLesson(t.lessonId)}
                      className="text-left font-medium text-accent hover:underline cursor-pointer"
                    >
                      Lesson {t.lessonId}: {t.lessonTitle}
                    </button>
                    <span className="font-mono text-xs text-muted tabular-nums">
                      {t.correct}/{t.total}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* Detailed Question Review (when just submitted) */}
        {submitted && (
          <section className="space-y-4 no-print">
            <h3 className="font-display text-2xl font-semibold text-navy">
              Answer Explanations
            </h3>
            <div className="space-y-3">
              {questions.map((q, idx) => {
                const picked = answers[q.id];
                const ok = picked === q.correctIndex;
                return (
                  <div key={q.id} className="space-y-1.5 rounded-xl border border-hairline bg-surface p-4 text-sm">
                    <p className="font-semibold text-navy">
                      {idx + 1}. {q.prompt}
                    </p>
                    <p className={ok ? 'text-success font-medium' : 'text-danger font-medium'}>
                      Your answer: {q.options[picked]} {ok ? '✓' : `· Correct: ${q.options[q.correctIndex]}`}
                    </p>
                    <p className="text-ink">{q.explanation}</p>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="space-y-2">
        <h1 className="font-display text-3xl font-semibold text-navy sm:text-4xl">
          Final Course Assessment
        </h1>
        <p className="max-w-2xl text-base text-muted">
          20 randomized questions spanning all 15 lessons. Finish to see topics mastered, topics to
          review, and your printable <strong>Internet Literacy Graduate</strong> certificate.
        </p>
        <p className="text-sm font-medium tabular-nums text-accent">
          {answeredCount} of {questions.length} questions answered
        </p>
      </div>

      <div className="space-y-5">
        {questions.map((q, idx) => {
          const picked = answers[q.id];
          return (
            <div key={q.id} className="space-y-3 rounded-2xl border border-hairline bg-surface p-5">
              <p className="text-xs text-muted">
                Question {idx + 1} · From Lesson {q.lessonId}
              </p>
              <p className="text-base font-semibold text-navy">{q.prompt}</p>
              <div className="grid gap-2">
                {q.options.map((opt, optIdx) => {
                  const selected = picked === optIdx;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                      className={`flex min-h-[44px] w-full items-center gap-3 rounded-lg border px-4 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                        selected
                          ? 'border-accent bg-accent-soft font-medium text-navy'
                          : 'border-hairline bg-canvas text-ink hover:bg-surface-subtle'
                      }`}
                    >
                      <span className="font-mono text-xs text-muted">
                        {String.fromCharCode(65 + optIdx)}.
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-hairline bg-surface p-5">
        <p className="text-sm text-muted tabular-nums">
          {allAnswered
            ? 'All 20 questions answered—ready to see your results!'
            : `Please answer ${questions.length - answeredCount} remaining question${questions.length - answeredCount === 1 ? '' : 's'}.`}
        </p>
        <button
          type="button"
          disabled={!allAnswered}
          onClick={handleSubmit}
          className="rounded-lg bg-accent px-6 py-3 text-sm font-medium text-white hover:bg-accent-hover disabled:cursor-not-allowed disabled:bg-hairline disabled:text-muted cursor-pointer"
        >
          Finish &amp; See Certificate
        </button>
      </div>
    </div>
  );
}
