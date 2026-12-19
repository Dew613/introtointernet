import { useState } from 'react';
import { CheckCircle2, AlertCircle, RotateCcw } from 'lucide-react';
import { QuizQuestion } from '../types';

interface QuizSectionProps {
  questions: QuizQuestion[];
  previousScore?: { score: number; total: number };
  onComplete: (score: number, total: number) => void;
}

export function QuizSection({ questions, previousScore, onComplete }: QuizSectionProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.filter((q) => answers[q.id] === q.correctIndex).length;
  const allAnswered = answeredCount === questions.length;

  const pickAnswer = (q: QuizQuestion, optIdx: number) => {
    const next = { ...answers, [q.id]: optIdx };
    setAnswers(next);
    if (Object.keys(next).length === questions.length) {
      const score = questions.filter((item) => next[item.id] === item.correctIndex).length;
      onComplete(score, questions.length);
    }
  };

  const retry = () => {
    setAnswers({});
  };

  return (
    <div className="space-y-6 rounded-2xl border border-hairline bg-surface p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-hairline pb-4">
        <div>
          <h3 className="font-display text-2xl font-semibold text-navy">
            Knowledge Check
          </h3>
          <p className="text-sm text-muted">
            Take your time—every question gives a calm explanation, and you can retry anytime.
          </p>
        </div>
        <div className="text-right text-sm tabular-nums">
          <p className="font-semibold text-navy">
            {answeredCount} of {questions.length} answered
          </p>
          {previousScore && answeredCount === 0 && (
            <p className="text-xs text-muted">
              Best saved score: {previousScore.score} / {previousScore.total}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-6">
        {questions.map((q, qIdx) => {
          const picked = answers[q.id];
          const isAnswered = picked !== undefined;
          const isCorrect = picked === q.correctIndex;

          return (
            <div key={q.id} className="space-y-3 border-b border-hairline pb-6 last:border-b-0 last:pb-0">
              <p className="text-base font-semibold text-navy">
                <span className="mr-2 tabular-nums text-accent">{qIdx + 1}.</span>
                {q.prompt}
              </p>

              <div className="grid gap-2">
                {q.options.map((opt, optIdx) => {
                  const isSelected = picked === optIdx;
                  const isCorrectOption = optIdx === q.correctIndex;

                  let styleClass =
                    'border-hairline bg-canvas text-ink hover:border-accent/60 hover:bg-surface-subtle';
                  if (isAnswered) {
                    if (isSelected && isCorrect) {
                      styleClass = 'border-success bg-success-soft font-medium text-navy';
                    } else if (isSelected && !isCorrect) {
                      styleClass = 'border-danger bg-danger-soft font-medium text-navy';
                    } else if (isCorrectOption) {
                      styleClass = 'border-success/60 bg-success-soft/50 text-navy';
                    } else {
                      styleClass = 'border-hairline bg-canvas text-muted opacity-80';
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => pickAnswer(q, optIdx)}
                      className={`flex min-h-[44px] w-full items-center gap-3 rounded-lg border px-4 py-2.5 text-left text-sm transition-colors cursor-pointer ${styleClass}`}
                    >
                      <span className="font-mono text-xs font-medium text-muted">
                        {String.fromCharCode(65 + optIdx)}.
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={`flex items-start gap-2.5 rounded-xl p-3.5 text-sm ${
                    isCorrect ? 'bg-success-soft' : 'bg-warm-soft'
                  }`}
                >
                  {isCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-warm" aria-hidden="true" />
                  )}
                  <p className="text-ink">
                    <strong className="text-navy">
                      {isCorrect ? 'Spot on! ' : 'Not quite! '}
                    </strong>
                    {q.explanation}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {allAnswered && (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-accent-soft p-5">
          <div>
            <p className="font-display text-xl font-semibold text-navy tabular-nums">
              Lesson Score: {correctCount} / {questions.length}
            </p>
            <p className="text-sm text-ink">
              {correctCount === questions.length
                ? 'Wonderful work—you nailed every question in this lesson!'
                : 'Nice progress! Feel free to review any explanations above or try again anytime.'}
            </p>
          </div>
          <button
            type="button"
            onClick={retry}
            className="inline-flex items-center gap-1.5 rounded-lg border border-hairline bg-surface px-4 py-2 text-sm font-medium text-navy hover:bg-surface-subtle cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Retry Questions
          </button>
        </div>
      )}
    </div>
  );
}
