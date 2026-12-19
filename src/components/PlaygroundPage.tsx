import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  KeyRound,
  UserPlus,
  Mail,
  SearchCheck,
  Compass,
  Smartphone,
  Sparkles,
  Cloud,
  ShieldAlert,
  FolderOpen,
  ShoppingCart,
  Wrench,
} from 'lucide-react';
import { PLAYGROUND_CARDS } from '../data/lessons';
import { ProgressState, SimulationId } from '../types';
import { SimulationRouter } from './simulations/SimulationRouter';

interface PlaygroundPageProps {
  progress: ProgressState;
  onSimulationComplete: (id: SimulationId) => void;
}

const ICONS: Record<string, typeof KeyRound> = {
  KeyRound,
  UserPlus,
  Mail,
  SearchCheck,
  Compass,
  Smartphone,
  Sparkles,
  Cloud,
  ShieldAlert,
  FolderOpen,
  ShoppingCart,
  Wrench,
};

export function PlaygroundPage({ progress, onSimulationComplete }: PlaygroundPageProps) {
  const [activeId, setActiveId] = useState<SimulationId | null>(null);
  const activeCard = PLAYGROUND_CARDS.find((c) => c.id === activeId);

  if (activeId && activeCard) {
    return (
      <div className="space-y-6">
        <button
          type="button"
          onClick={() => setActiveId(null)}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-accent cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Practice Playground
        </button>

        <div className="space-y-1">
          <p className="text-xs text-muted">
            Practice Activity · From Lesson {activeCard.lessonId} · {activeCard.difficulty}
          </p>
          <h1 className="font-display text-3xl font-semibold text-navy">
            {activeCard.title}
          </h1>
          <p className="max-w-2xl text-base text-ink">{activeCard.description}</p>
        </div>

        <SimulationRouter
          id={activeId}
          onComplete={() => onSimulationComplete(activeId)}
        />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="font-display text-3xl font-semibold text-navy sm:text-4xl">
          Practice Playground
        </h1>
        <p className="max-w-2xl text-base text-muted">
          Revisit any hands-on simulation whenever you like—no need to re-read the whole lesson.
          Every activity uses safe fictional data locally inside your browser.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {PLAYGROUND_CARDS.map((card) => {
          const Icon = ICONS[card.iconName] ?? KeyRound;
          const tried = progress.completedSimulations.includes(card.id);
          return (
            <div
              key={card.id}
              className="flex flex-col justify-between gap-5 rounded-2xl border border-hairline bg-surface p-5 transition-all hover:border-accent/50 hover:shadow-xs"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  {tried && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-success">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Practiced
                    </span>
                  )}
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted tabular-nums">
                    {card.difficulty} · {card.estimatedMinutes} min · Lesson {card.lessonId}
                  </p>
                  <h2 className="font-display text-xl font-semibold text-navy">
                    {card.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-ink">{card.description}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveId(card.id)}
                className="w-full rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover cursor-pointer"
              >
                Start Practice
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
