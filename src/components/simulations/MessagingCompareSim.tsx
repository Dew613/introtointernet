import { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';

interface SimProps {
  onComplete?: () => void;
}

const COMPARISON = [
  { method: 'SMS', network: 'Cellular carrier', media: 'Plain text only', bestFor: 'Quick notes when data is weak' },
  { method: 'MMS', network: 'Cellular carrier', media: 'Low-res photos & short clips', bestFor: 'Older phones without RCS' },
  { method: 'iMessage (Blue)', network: 'Internet (Wi-Fi / Data)', media: 'HD photos, videos, audio', bestFor: 'Apple-to-Apple chats' },
  { method: 'RCS', network: 'Internet (Wi-Fi / Data)', media: 'HD photos, typing dots', bestFor: 'Modern Android & iPhone texts' },
  { method: 'WhatsApp / Messenger', network: 'Internet (Wi-Fi / Data)', media: 'Photos, calls, voice notes', bestFor: 'International & cross-brand groups' },
  { method: 'Email', network: 'Internet (Wi-Fi / Data)', media: 'Formal notes & large PDFs', bestFor: 'Receipts, work, records' },
];

const SCENARIOS = [
  {
    prompt: 'You send a crisp video to your sister who also uses an iPhone. The message bubble turns blue.',
    options: ['SMS', 'iMessage', 'Email'],
    correct: 'iMessage',
    explanation: 'Blue bubbles on Apple devices indicate iMessage running over Wi-Fi or mobile data.',
  },
  {
    prompt: 'You need to send a signed 4-page PDF lease agreement to your landlord so both of you can file it cleanly.',
    options: ['SMS', 'MMS', 'Email'],
    correct: 'Email',
    explanation: 'Email handles formal subjects, attachments, and long-term filing far better than texting.',
  },
  {
    prompt: 'You are in a spot with weak data, and your phone sends a plain 1-sentence text without Wi-Fi (green bubble).',
    options: ['SMS', 'WhatsApp', 'Facebook Messenger'],
    correct: 'SMS',
    explanation: 'SMS uses your mobile carrier’s basic cellular network rather than requiring internet data.',
  },
];

export function MessagingCompareSim({ onComplete }: SimProps) {
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const pick = (idx: number, choice: string) => {
    const next = { ...answers, [idx]: choice };
    setAnswers(next);
    if (Object.keys(next).length === SCENARIOS.length) {
      onComplete?.();
    }
  };

  return (
    <div className="space-y-6 rounded-2xl border border-hairline bg-surface p-5 sm:p-7">
      <div>
        <h3 className="font-display text-xl font-semibold text-navy">
          Side-by-Side Messaging Comparison
        </h3>
        <p className="text-sm text-muted">
          See how traditional texting, modern bubbles, chat apps, and email compare at a glance.
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-hairline">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="bg-surface-subtle text-navy">
            <tr>
              <th className="px-4 py-3 font-semibold">Method</th>
              <th className="px-4 py-3 font-semibold">How It Travels</th>
              <th className="px-4 py-3 font-semibold">Supports</th>
              <th className="px-4 py-3 font-semibold">Best For</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {COMPARISON.map((row) => (
              <tr key={row.method} className="bg-surface">
                <td className="px-4 py-3 font-semibold text-navy">{row.method}</td>
                <td className="px-4 py-3 text-ink">{row.network}</td>
                <td className="px-4 py-3 text-ink">{row.media}</td>
                <td className="px-4 py-3 text-muted">{row.bestFor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-4 border-t border-hairline pt-5">
        <h4 className="font-display text-lg font-semibold text-navy">
          Which method is being used?
        </h4>
        {SCENARIOS.map((sc, idx) => {
          const picked = answers[idx];
          const isRight = picked === sc.correct;
          return (
            <div key={sc.prompt} className="space-y-2.5 rounded-xl bg-surface-subtle p-4">
              <p className="text-sm font-medium text-navy">{sc.prompt}</p>
              <div className="flex flex-wrap gap-2">
                {sc.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => pick(idx, opt)}
                    className={`rounded-lg border px-3.5 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                      picked === opt
                        ? isRight
                          ? 'border-success bg-success text-white'
                          : 'border-danger bg-danger text-white'
                        : 'border-hairline bg-surface text-navy hover:bg-accent-soft'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {picked && (
                <p
                  className={`flex items-start gap-2 text-sm ${
                    isRight ? 'text-success' : 'text-danger'
                  }`}
                >
                  {isRight ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span className="text-ink">
                    {isRight ? 'Correct! ' : `Not quite — the best match is ${sc.correct}. `}
                    {sc.explanation}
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
