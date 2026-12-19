import { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';

interface SimProps {
  onComplete?: () => void;
}

const SCENARIOS = [
  {
    id: 'tr1',
    title: 'A website won’t load',
    symptom: 'You click your favorite news site and get an error, while you were just online 10 minutes ago.',
    options: [
      'Throw away your Wi-Fi router',
      'Try opening a second unrelated website (like weather.gov) to see if only that one site is down',
      'Reset your computer to factory settings',
    ],
    correct: 1,
    guide:
      'Testing a second website takes 3 seconds and immediately tells you whether the problem is your internet connection or that single website’s server.',
  },
  {
    id: 'tr2',
    title: 'Wi-Fi is connected, but nothing works',
    symptom: 'Your laptop shows full Wi-Fi bars, yet every browser tab says “No internet.”',
    options: [
      'Change your desktop wallpaper',
      'Unplug your modem/router for 30 seconds, plug it back in, and wait 2–3 minutes',
      'Re-type your email password repeatedly',
    ],
    correct: 1,
    guide:
      'Full Wi-Fi bars only mean your device hears the router. Restarting the router refreshes its connection out to your ISP.',
  },
  {
    id: 'tr3',
    title: 'The internet feels unusually slow',
    symptom: 'Videos keep pausing on your tablet and laptop at the same time.',
    options: [
      'Restart the router and check if large updates or backups are running on another home device',
      'Click the Refresh button 50 times in a row',
      'Delete your browser bookmarks',
    ],
    correct: 0,
    guide:
      'Shared Wi-Fi bandwidth slows down when another TV, console, or cloud backup is using it heavily—or when a router needs a fresh restart.',
  },
  {
    id: 'tr4',
    title: 'A browser keeps showing a scrambled page error',
    symptom: 'One website you visit weekly looks broken with overlapping text, though it works fine on your phone.',
    options: [
      'Clear your browser cache (or try opening it in a second browser) and refresh',
      'Call your phone company to cancel cellular service',
      'Stop using the internet forever',
    ],
    correct: 0,
    guide:
      'Old cached styling files sometimes clash with a newly updated website. Clearing cache downloads a crisp fresh copy.',
  },
  {
    id: 'tr5',
    title: 'You can’t find a file you just downloaded',
    symptom: 'You clicked “Download Receipt PDF,” saw a tiny animation, and now your desktop looks empty.',
    options: [
      'Check your Downloads folder (or press Ctrl+J / Cmd+Option+L in your browser)',
      'Unplug your monitor',
      'Check your smartphone text messages',
    ],
    correct: 0,
    guide:
      'Almost every modern browser files new downloads quietly inside the Downloads folder.',
  },
];

export function TroubleshootingSim({ onComplete }: SimProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const pick = (id: string, idx: number) => {
    const next = { ...answers, [id]: idx };
    setAnswers(next);
    if (Object.keys(next).length === SCENARIOS.length) onComplete?.();
  };

  return (
    <div className="space-y-5 rounded-2xl border border-hairline bg-surface p-5 sm:p-7">
      <div>
        <h3 className="font-display text-xl font-semibold text-navy">
          Troubleshooting Challenge
        </h3>
        <p className="text-sm text-muted">
          Choose the smartest, calmest first step for each everyday internet problem.
        </p>
      </div>

      <div className="space-y-4">
        {SCENARIOS.map((sc, sIdx) => {
          const picked = answers[sc.id];
          const right = picked === sc.correct;
          return (
            <div key={sc.id} className="space-y-3 rounded-xl border border-hairline bg-canvas p-4">
              <div>
                <p className="text-xs font-medium text-accent">Scenario {sIdx + 1}</p>
                <h4 className="font-semibold text-navy">{sc.title}</h4>
                <p className="mt-0.5 text-sm text-ink">{sc.symptom}</p>
              </div>
              <div className="space-y-2">
                {sc.options.map((opt, idx) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => pick(sc.id, idx)}
                    className={`w-full rounded-lg border px-4 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                      picked === idx
                        ? right
                          ? 'border-success bg-success-soft font-medium text-navy'
                          : 'border-danger bg-danger-soft font-medium text-navy'
                        : 'border-hairline bg-surface text-ink hover:bg-surface-subtle'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {picked !== undefined && (
                <p className="flex items-start gap-2 text-sm text-ink">
                  {right ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-danger" aria-hidden="true" />
                  )}
                  <span>
                    <strong className={right ? 'text-success' : 'text-danger'}>
                      {right ? 'Smart first step! ' : 'Try the simpler check first: '}
                    </strong>
                    {sc.guide}
                  </span>
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
