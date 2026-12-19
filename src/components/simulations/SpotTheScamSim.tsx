import { useState } from 'react';
import { Mail, MessageSquare, Monitor, CheckCircle2, AlertTriangle } from 'lucide-react';

interface SimProps {
  onComplete?: () => void;
}

interface ScamItem {
  id: string;
  kind: 'Email' | 'Text Message' | 'Website Pop-up';
  Icon: typeof Mail;
  header: string;
  body: string;
  isScam: boolean;
  clues: string[];
  explanation: string;
}

const ITEMS: ScamItem[] = [
  {
    id: 's1',
    kind: 'Text Message',
    Icon: MessageSquare,
    header: 'From: +1 (555) 014-8892',
    body: 'FINAL NOTICE: Unpaid highway toll of $4.20. Avoid $85 penalty today by paying at https://ez-toll-pay-fast-now.com',
    isScam: true,
    clues: [
      'Urgent threat of an $85 penalty today',
      'Tiny surprise fee to lower your guard',
      'Unofficial web address instead of a real .gov or state toll site',
    ],
    explanation:
      'State toll agencies do not send sudden threatening texts from random phone numbers pointing to hyphenated .com links.',
  },
  {
    id: 's2',
    kind: 'Website Pop-up',
    Icon: Monitor,
    header: 'Flashing Browser Alert',
    body: 'WARNING! 19 VIRUSES FOUND ON YOUR COMPUTER! Do NOT close this window. Call Microsoft Support immediately at 1-800-555-0199.',
    isScam: true,
    clues: [
      'Scary all-caps urgency trying to panic you',
      'Commands you not to close the browser window',
      'Lists a phone number for fake “tech support”',
    ],
    explanation:
      'Real tech companies never display virus warnings inside a random website pop-up asking you to call a toll-free number. Simply close the tab.',
  },
  {
    id: 's3',
    kind: 'Email',
    Icon: Mail,
    header: 'From: appointments@oakwoodclinic.example',
    body: 'Hello Sam, this is a friendly reminder of your routine checkup on Tuesday, May 12 at 2:30 PM. To reschedule, please call our office directly or sign into our patient portal.',
    isScam: false,
    clues: [
      'Calm, polite tone with zero panic or threats',
      'Does not ask for passwords, verification codes, or credit cards',
      'Invites you to call the clinic or visit the portal directly',
    ],
    explanation:
      'This looks legitimate! Notice it never pressures you to click a suspicious link or share private banking details.',
  },
  {
    id: 's4',
    kind: 'Email',
    Icon: Mail,
    header: 'From: security@bank-help-center.net',
    body: 'Someone tried logging into your account. Please reply to this email immediately with the 6-digit verification code we just texted you so we can stop them.',
    isScam: true,
    clues: [
      'Asks you to share a 6-digit verification code',
      'Sender domain is generic (.net) instead of your real bank',
      'Creates panic about an unauthorized login',
    ],
    explanation:
      'Scammers ask for your 6-digit code so they can break into your real account. Never share verification codes with anyone!',
  },
];

export function SpotTheScamSim({ onComplete }: SimProps) {
  const [judgments, setJudgments] = useState<Record<string, boolean>>({});
  const [checkedClues, setCheckedClues] = useState<Record<string, string[]>>({});

  const judge = (id: string, guessIsScam: boolean) => {
    const next = { ...judgments, [id]: guessIsScam };
    setJudgments(next);
    if (Object.keys(next).length === ITEMS.length) {
      onComplete?.();
    }
  };

  const toggleClue = (itemId: string, clue: string) => {
    setCheckedClues((prev) => {
      const current = prev[itemId] ?? [];
      return {
        ...prev,
        [itemId]: current.includes(clue)
          ? current.filter((c) => c !== clue)
          : [...current, clue],
      };
    });
  };

  return (
    <div className="space-y-6 rounded-2xl border border-hairline bg-surface p-5 sm:p-7">
      <div>
        <h3 className="font-display text-xl font-semibold text-navy">
          Spot the Scam
        </h3>
        <p className="text-sm text-muted">
          Examine each fictional message, tap the clues you notice, then decide whether it looks
          legitimate or like a scam.
        </p>
      </div>

      <div className="space-y-5">
        {ITEMS.map((item) => {
          const Icon = item.Icon;
          const guess = judgments[item.id];
          const answered = guess !== undefined;
          const isRight = answered && guess === item.isScam;

          return (
            <div key={item.id} className="space-y-4 rounded-xl border border-hairline bg-canvas p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-accent">
                <Icon className="h-4 w-4" aria-hidden="true" />
                {item.kind} · {item.header}
              </div>

              <div className="rounded-lg border border-hairline bg-surface p-4 text-sm text-navy">
                {item.body}
              </div>

              <div className="space-y-2">
                <p className="text-xs font-medium text-muted">
                  Tap any clues you notice in this message:
                </p>
                <div className="flex flex-wrap gap-2">
                  {item.clues.map((clue) => {
                    const checked = (checkedClues[item.id] ?? []).includes(clue);
                    return (
                      <button
                        key={clue}
                        type="button"
                        onClick={() => toggleClue(item.id, clue)}
                        className={`rounded-lg border px-3 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                          checked
                            ? 'border-accent bg-accent-soft font-medium text-navy'
                            : 'border-hairline bg-surface text-muted hover:text-navy'
                        }`}
                      >
                        {checked ? '✓ ' : ''}
                        {clue}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => judge(item.id, true)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-semibold cursor-pointer ${
                    guess === true
                      ? item.isScam
                        ? 'border-success bg-success text-white'
                        : 'border-danger bg-danger text-white'
                      : 'border-hairline bg-surface text-navy hover:bg-danger-soft'
                  }`}
                >
                  <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                  Likely a Scam
                </button>
                <button
                  type="button"
                  onClick={() => judge(item.id, false)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-semibold cursor-pointer ${
                    guess === false
                      ? !item.isScam
                        ? 'border-success bg-success text-white'
                        : 'border-danger bg-danger text-white'
                      : 'border-hairline bg-surface text-navy hover:bg-success-soft'
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Looks Legitimate
                </button>
              </div>

              {answered && (
                <p
                  className={`rounded-lg p-3 text-sm ${
                    isRight ? 'bg-success-soft text-navy' : 'bg-danger-soft text-navy'
                  }`}
                >
                  <strong className={isRight ? 'text-success' : 'text-danger'}>
                    {isRight
                      ? 'Great catch! '
                      : `Good pause — this one is actually ${item.isScam ? 'a scam' : 'legitimate'}. `}
                  </strong>
                  {item.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
