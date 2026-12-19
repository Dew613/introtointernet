import { useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, RefreshCw } from 'lucide-react';
import { LessonData, PageRoute, ProgressState } from '../types';
import { INTERNET_FACTS, QUICK_QUESTIONS } from '../data/glossaryAndFacts';
import { SafeImage } from './SafeImage';

interface HomePageProps {
  lessons: LessonData[];
  progress: ProgressState;
  onStartLesson: (lessonId: number, sectionIndex?: number) => void;
  onNavigate: (page: PageRoute) => void;
}

const THINGS_YOULL_LEARN = [
  {
    title: 'How the Internet & Web Work',
    text: 'Understand servers, undersea cables, Wi-Fi routers, URLs, and how DNS turns names into numbers.',
  },
  {
    title: 'Accounts, Passwords & 2FA',
    text: 'Know why websites ask for logins, whether your Gmail password is used everywhere, and how to build passphrases.',
  },
  {
    title: 'Email, Texting & Everyday Tools',
    text: 'Distinguish Chrome from Google, SMS from iMessage, CC from BCC, and locate downloads with ease.',
  },
  {
    title: 'Search, AI Mode & The Cloud',
    text: 'Spot sponsored ads, use AI tools safely with follow-up questions, and protect photos with cloud backups.',
  },
  {
    title: 'Safety, Privacy & Smart Shopping',
    text: 'Recognize phishing scams, fake pop-ups, public Wi-Fi risks, subscriptions, and payment protections.',
  },
  {
    title: 'Calm Troubleshooting',
    text: 'Fix sluggish Wi-Fi, stuck websites, and browser glitches using simple step-by-step checks.',
  },
];

export function HomePage({ lessons, progress, onStartLesson, onNavigate }: HomePageProps) {
  const completedCount = progress.completedLessons.length;
  const pct = Math.round((completedCount / lessons.length) * 100);
  const resumeLessonId =
    progress.lastVisitedLessonId ??
    lessons.find((l) => !progress.completedLessons.includes(l.id))?.id ??
    1;
  const hasProgress = progress.startedLessons.length > 0 || completedCount > 0;

  // Pick a deterministic daily fact based on day of year, with refresh button
  const dayIndex = Math.floor(Date.now() / (1000 * 60 * 60 * 24)) % INTERNET_FACTS.length;
  const [factIndex, setFactIndex] = useState(dayIndex);
  const [qIndex, setQIndex] = useState(0);
  const [quickChoice, setQuickChoice] = useState<number | null>(null);

  const dailyFact = INTERNET_FACTS[factIndex];
  const quickQ = QUICK_QUESTIONS[qIndex];

  return (
    <div className="space-y-16">
      {/* Hero Split */}
      <section className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-center space-y-6 lg:col-span-6">
          <div className="space-y-4">
            <h1 className="font-display text-4xl font-semibold leading-[1.12] tracking-tight text-navy sm:text-5xl">
              Understanding the Internet
            </h1>
            <p className="text-lg font-medium text-accent">
              Ever wondered how the internet actually works? Let&apos;s make sense of it together.
            </p>
            <p className="max-w-xl text-base leading-relaxed text-ink">
              You already use the internet every day. Now it&apos;s time to understand what&apos;s
              happening behind the screen—through 15 calm, plain-English lessons and hands-on
              practice tools designed for everyday adults.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onStartLesson(1, 0)}
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-base font-medium text-white transition-colors hover:bg-accent-hover cursor-pointer"
            >
              Start Learning
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            {hasProgress && (
              <button
                type="button"
                onClick={() =>
                  onStartLesson(
                    resumeLessonId,
                    progress.lastVisitedLessonId === resumeLessonId
                      ? progress.lastVisitedSectionIndex
                      : 0
                  )
                }
                className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-surface px-5 py-3 text-base font-medium text-navy transition-colors hover:bg-surface-subtle cursor-pointer"
              >
                Continue Learning (Lesson {resumeLessonId})
              </button>
            )}
          </div>

          <p className="text-sm text-muted">
            15 lessons · 12 hands-on simulations · No account required · Progress saves in your browser
          </p>
        </div>

        <div className="flex items-stretch lg:col-span-6">
          <SafeImage
            illustrationKey="hero"
            alt="Editorial illustration of a laptop, smartphone, and tablet connected across the global internet"
            aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full"
            className="border border-hairline shadow-xs"
          />
        </div>
      </section>

      {/* Course Progress Strip */}
      <section className="rounded-2xl border border-hairline bg-surface p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-semibold text-navy">
              Your Learning Progress
            </h2>
            <p className="text-sm text-muted tabular-nums">
              {completedCount} of {lessons.length} lessons completed · {pct}% complete ·{' '}
              {progress.completedSimulations.length} practice activities tried
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('progress')}
            className="text-sm font-medium text-accent hover:underline cursor-pointer"
          >
            View full progress dashboard →
          </button>
        </div>
        <div className="mt-5 h-3 w-full overflow-hidden rounded-full bg-surface-subtle">
          <div
            className="h-full rounded-full bg-accent transition-all duration-300"
            style={{ width: `${Math.max(pct, completedCount > 0 ? 3 : 0)}%` }}
          />
        </div>
      </section>

      {/* Things You'll Learn */}
      <section className="space-y-6">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-3xl font-semibold text-navy">
            Things You&apos;ll Learn
          </h2>
          <p className="text-base text-muted">
            Practical answers to the everyday technology questions most courses skip right over.
          </p>
        </div>
        <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {THINGS_YOULL_LEARN.map((item, idx) => (
            <div key={item.title} className="space-y-1.5 border-t border-hairline pt-4">
              <p className="text-xs font-medium tabular-nums text-accent">
                {String(idx + 1).padStart(2, '0')}.
              </p>
              <h3 className="font-display text-lg font-semibold text-navy">{item.title}</h3>
              <p className="text-sm text-ink">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Daily Fact + Quick Question */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-hairline bg-warm-soft/70 p-6 sm:p-7">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-warm">Did You Know? · Daily Fact</p>
              <button
                type="button"
                onClick={() => setFactIndex((i) => (i + 1) % INTERNET_FACTS.length)}
                className="inline-flex items-center gap-1 text-xs font-medium text-navy hover:text-accent cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                Another fact
              </button>
            </div>
            <h3 className="font-display text-2xl font-semibold text-navy">{dailyFact.title}</h3>
            <p className="text-sm leading-relaxed text-ink">{dailyFact.body}</p>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('facts')}
              className="text-sm font-medium text-navy underline underline-offset-4 hover:text-accent cursor-pointer"
            >
              Browse all internet facts
            </button>
          </div>
        </div>

        <div className="space-y-4 rounded-2xl border border-hairline bg-surface p-6 sm:p-7">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-accent">Quick Knowledge Question</p>
            <button
              type="button"
              onClick={() => {
                setQIndex((i) => (i + 1) % QUICK_QUESTIONS.length);
                setQuickChoice(null);
              }}
              className="inline-flex items-center gap-1 text-xs font-medium text-muted hover:text-navy cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Next question
            </button>
          </div>
          <h3 className="font-display text-xl font-semibold text-navy">{quickQ.question}</h3>
          <div className="space-y-2">
            {quickQ.options.map((opt, idx) => {
              const picked = quickChoice === idx;
              const isRight = idx === quickQ.correctIndex;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setQuickChoice(idx)}
                  className={`w-full rounded-lg border px-4 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                    quickChoice !== null
                      ? picked && isRight
                        ? 'border-success bg-success-soft font-medium text-navy'
                        : picked && !isRight
                          ? 'border-danger bg-danger-soft font-medium text-navy'
                          : isRight
                            ? 'border-success/60 bg-success-soft/40 text-navy'
                            : 'border-hairline text-muted'
                      : 'border-hairline bg-canvas text-ink hover:bg-surface-subtle'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {quickChoice !== null && (
            <p className="text-sm text-ink">
              <strong className="text-navy">
                {quickChoice === quickQ.correctIndex ? 'Exactly right! ' : 'Good guess! '}
              </strong>
              {quickQ.explanation}
            </p>
          )}
        </div>
      </section>

      {/* Complete 15-Lesson Curriculum */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-3xl font-semibold text-navy">
              All 15 Lessons
            </h2>
            <p className="text-base text-muted">
              Start at Lesson 1 or jump straight to any question you&apos;ve wondered about.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('playground')}
            className="text-sm font-medium text-accent hover:underline cursor-pointer"
          >
            Jump to Practice Playground →
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {lessons.map((lesson) => {
            const done = progress.completedLessons.includes(lesson.id);
            const started = progress.startedLessons.includes(lesson.id);
            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => onStartLesson(lesson.id, 0)}
                className="group flex flex-col justify-between gap-4 rounded-xl border border-hairline bg-surface p-5 text-left transition-all hover:border-accent/60 hover:shadow-xs cursor-pointer"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-muted">
                    <span className="tabular-nums">
                      Lesson {lesson.id} · {lesson.category}
                    </span>
                    {done ? (
                      <span className="inline-flex items-center gap-1 font-medium text-success">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Done
                      </span>
                    ) : started ? (
                      <span className="font-medium text-accent">In progress</span>
                    ) : null}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-navy group-hover:text-accent transition-colors">
                    {lesson.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink">{lesson.description}</p>
                </div>

                <div className="flex items-center justify-between border-t border-hairline pt-3 text-xs text-muted">
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {lesson.estimatedMinutes} min
                  </span>
                  <span className="font-medium text-accent group-hover:underline">
                    {done ? 'Review lesson' : started ? 'Continue' : 'Open lesson'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
