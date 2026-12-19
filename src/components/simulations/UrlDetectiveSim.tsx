import { useState } from 'react';
import { CheckCircle2, AlertTriangle, HelpCircle, Lock } from 'lucide-react';

interface SimProps {
  onComplete?: () => void;
}

type Verdict = 'legitimate' | 'suspicious' | 'verify';

interface UrlCase {
  id: string;
  url: string;
  domain: string;
  subdomain: string;
  path: string;
  protocol: string;
  verdict: Verdict;
  explanation: string;
}

const URL_CASES: UrlCase[] = [
  {
    id: 'u1',
    url: 'https://www.weather.gov/forecast',
    domain: 'weather.gov',
    subdomain: 'www',
    path: '/forecast',
    protocol: 'https://',
    verdict: 'legitimate',
    explanation:
      'Official .gov domain belonging to the U.S. government, clear HTTPS connection, and a straightforward /forecast page path.',
  },
  {
    id: 'u2',
    url: 'https://login.yourbank.account-check-44.com/verify',
    domain: 'account-check-44.com',
    subdomain: 'login.yourbank',
    path: '/verify',
    protocol: 'https://',
    verdict: 'suspicious',
    explanation:
      'Watch that trick! Even though it uses https:// and puts “yourbank” up front, the real domain controlling the page is account-check-44.com.',
  },
  {
    id: 'u3',
    url: 'https://bit.ly/3xSample',
    domain: 'bit.ly',
    subdomain: '(none)',
    path: '/3xSample',
    protocol: 'https://',
    verdict: 'verify',
    explanation:
      'This is a shortened link. It hides the true destination—only open it if you fully trust the sender, or double-check where it came from first.',
  },
  {
    id: 'u4',
    url: 'http://oakwood-pharmacy-deals.net/free-refill',
    domain: 'oakwood-pharmacy-deals.net',
    subdomain: '(none)',
    path: '/free-refill',
    protocol: 'http://',
    verdict: 'suspicious',
    explanation:
      'Uses unencrypted http:// (no “s”), an unusual hyphenated domain, and promises a “free refill”—always visit your pharmacy through its known official site or phone number.',
  },
  {
    id: 'u5',
    url: 'https://library.oakwood.org/hours',
    domain: 'oakwood.org',
    subdomain: 'library',
    path: '/hours',
    protocol: 'https://',
    verdict: 'legitimate',
    explanation:
      'A clean .org domain with a logical “library” subdomain and simple /hours path.',
  },
];

const VERDICT_META: Record<Verdict, { label: string; Icon: typeof CheckCircle2; colorClass: string }> = {
  legitimate: { label: 'Looks legitimate', Icon: CheckCircle2, colorClass: 'text-success' },
  suspicious: { label: 'Suspicious', Icon: AlertTriangle, colorClass: 'text-danger' },
  verify: { label: 'Needs verification', Icon: HelpCircle, colorClass: 'text-warm' },
};

export function UrlDetectiveSim({ onComplete }: SimProps) {
  const [answers, setAnswers] = useState<Record<string, Verdict>>({});

  const choose = (id: string, verdict: Verdict) => {
    const next = { ...answers, [id]: verdict };
    setAnswers(next);
    if (Object.keys(next).length === URL_CASES.length) {
      onComplete?.();
    }
  };

  const correctCount = URL_CASES.filter((c) => answers[c.id] === c.verdict).length;

  return (
    <div className="space-y-6 rounded-2xl border border-hairline bg-surface p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-xl font-semibold text-navy">
            URL Detective
          </h3>
          <p className="text-sm text-muted">
            Inspect each fictional web address and classify it. Remember: HTTPS alone does not
            prove a website is trustworthy!
          </p>
        </div>
        <span className="text-sm font-medium tabular-nums text-navy">
          {Object.keys(answers).length} / {URL_CASES.length} inspected
          {Object.keys(answers).length === URL_CASES.length && ` · ${correctCount} spot-on`}
        </span>
      </div>

      <div className="space-y-4">
        {URL_CASES.map((item) => {
          const picked = answers[item.id];
          const isRight = picked === item.verdict;
          return (
            <div key={item.id} className="space-y-3 rounded-xl border border-hairline bg-canvas p-4">
              <div className="flex items-center gap-2 overflow-x-auto rounded-lg border border-hairline bg-surface px-3 py-2 font-mono text-sm text-navy">
                {item.protocol === 'https://' && (
                  <Lock className="h-3.5 w-3.5 shrink-0 text-success" aria-hidden="true" />
                )}
                <span className="whitespace-nowrap">{item.url}</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {(Object.keys(VERDICT_META) as Verdict[]).map((v) => {
                  const meta = VERDICT_META[v];
                  const active = picked === v;
                  return (
                    <button
                      key={v}
                      type="button"
                      onClick={() => choose(item.id, v)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? v === item.verdict
                            ? 'border-success bg-success text-white'
                            : 'border-danger bg-danger text-white'
                          : 'border-hairline bg-surface text-navy hover:bg-surface-subtle'
                      }`}
                    >
                      <meta.Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      {meta.label}
                    </button>
                  );
                })}
              </div>

              {picked && (
                <div className="space-y-2 border-t border-hairline pt-3 text-sm">
                  <p className={`font-semibold ${isRight ? 'text-success' : 'text-danger'}`}>
                    {isRight
                      ? 'Great eye!'
                      : `Good try — best rating: ${VERDICT_META[item.verdict].label}.`}
                  </p>
                  <p className="text-ink">{item.explanation}</p>
                  <p className="text-xs text-muted">
                    Protocol: <span className="font-mono text-navy">{item.protocol}</span> ·
                    Subdomain: <span className="font-mono text-navy">{item.subdomain}</span> · Real
                    domain: <span className="font-mono font-semibold text-navy">{item.domain}</span>{' '}
                    · Path: <span className="font-mono text-navy">{item.path}</span>
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
