import { useState } from 'react';
import { Lightbulb } from 'lucide-react';
import { INTERNET_FACTS } from '../data/glossaryAndFacts';

interface FactsPageProps {
  onOpenLesson: (lessonId: number) => void;
}

export function FactsPage({ onOpenLesson }: FactsPageProps) {
  const categories = ['All', ...Array.from(new Set(INTERNET_FACTS.map((f) => f.category)))];
  const [cat, setCat] = useState('All');

  const visible =
    cat === 'All' ? INTERNET_FACTS : INTERNET_FACTS.filter((f) => f.category === cat);

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="font-display text-3xl font-semibold text-navy sm:text-4xl">
          Did You Know?
        </h1>
        <p className="max-w-2xl text-base text-muted">
          Surprising, approachable facts about the hidden history, physical cables, and clever
          design behind the internet you use every day.
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter internet facts">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              cat === c
                ? 'bg-accent text-white'
                : 'bg-surface-subtle text-navy hover:bg-accent-soft'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {visible.map((fact) => (
          <article
            key={fact.id}
            className="flex flex-col justify-between gap-4 rounded-2xl border border-hairline bg-surface p-6"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-xs text-muted">
                <span>{fact.category}</span>
                <Lightbulb className="h-4 w-4 text-warm" aria-hidden="true" />
              </div>
              <h2 className="font-display text-xl font-semibold text-navy">{fact.title}</h2>
              <p className="text-sm leading-relaxed text-ink">{fact.body}</p>
            </div>

            {fact.relatedLessonId && (
              <button
                type="button"
                onClick={() => onOpenLesson(fact.relatedLessonId!)}
                className="self-start text-xs font-medium text-accent hover:underline cursor-pointer"
              >
                Read more in Lesson {fact.relatedLessonId} →
              </button>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
