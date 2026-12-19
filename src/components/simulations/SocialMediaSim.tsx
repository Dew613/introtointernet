import { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';

interface SimProps {
  onComplete?: () => void;
}

const POSTS = [
  {
    id: 'p1',
    author: 'GlowHerbal Blend · Sponsored',
    content: '“Doctors HATE this one morning spice! Lose 30 pounds in 7 days guaranteed! Click below!”',
    options: ['Sponsored & Misleading Claim', 'Verified News Report', 'Private Family Update'],
    correct: 'Sponsored & Misleading Claim',
    explanation:
      'Look for the “Sponsored” label and dramatic miracle promises. Paid ads often dress up exaggerated claims to look like regular friendly posts.',
  },
  {
    id: 'p2',
    author: 'Neighbor Sam (Public Profile)',
    content: '“Flying to Spain for 2 weeks! House is empty—see you all May 18! Here’s a photo of our boarding pass.”',
    options: ['Safe Public Info', 'Overshared Private Information', 'Sponsored Advertisement'],
    correct: 'Overshared Private Information',
    explanation:
      'Boarding passes contain personal booking details, and announcing an empty house publicly creates real-world safety risks.',
  },
  {
    id: 'p3',
    author: 'Oakwood Parks Dept (Official)',
    content: '“Reminder: Oakwood Trail repair begins Monday. Use the East entrance for parking this week. #OakwoodParks”',
    options: ['Suspicious Interaction', 'Helpful Public Information', 'Paid Scam'],
    correct: 'Helpful Public Information',
    explanation:
      'Calm, practical community updates from a known local organization with zero requests for money or passwords.',
  },
];

export function SocialMediaSim({ onComplete }: SimProps) {
  const [picks, setPicks] = useState<Record<string, string>>({});

  const select = (id: string, val: string) => {
    const next = { ...picks, [id]: val };
    setPicks(next);
    if (Object.keys(next).length === POSTS.length) onComplete?.();
  };

  return (
    <div className="space-y-6 rounded-2xl border border-hairline bg-surface p-5 sm:p-7">
      <div>
        <h3 className="font-display text-xl font-semibold text-navy">
          Reading Social Media Posts Critically
        </h3>
        <p className="text-sm text-muted">
          Identify what kind of information each fictional post contains. Notice how algorithms
          favor emotional or eye-catching posts to keep people scrolling.
        </p>
      </div>

      <div className="space-y-4">
        {POSTS.map((post) => {
          const picked = picks[post.id];
          const right = picked === post.correct;
          return (
            <div key={post.id} className="space-y-3 rounded-xl border border-hairline bg-canvas p-4">
              <p className="text-xs font-semibold text-navy">{post.author}</p>
              <p className="rounded-lg bg-surface p-3.5 text-sm text-ink border border-hairline">
                {post.content}
              </p>
              <div className="flex flex-wrap gap-2">
                {post.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => select(post.id, opt)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium cursor-pointer ${
                      picked === opt
                        ? right
                          ? 'border-success bg-success text-white'
                          : 'border-danger bg-danger text-white'
                        : 'border-hairline bg-surface text-navy hover:bg-surface-subtle'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {picked && (
                <p className="flex items-start gap-2 text-sm text-ink">
                  {right ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-danger" aria-hidden="true" />
                  )}
                  <span>
                    <strong>{right ? 'Correct! ' : `Best label: ${post.correct}. `}</strong>
                    {post.explanation}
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
