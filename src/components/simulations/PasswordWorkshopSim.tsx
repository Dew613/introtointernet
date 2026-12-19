import { useEffect, useState } from 'react';
import { Eye, EyeOff, CheckCircle2, AlertCircle, Circle, ShieldCheck } from 'lucide-react';

interface SimProps {
  onComplete?: () => void;
}

const COMMON_PATTERNS = [
  'password',
  '123456',
  'qwerty',
  'hello123',
  'abc123',
  'letmein',
  'welcome',
  'admin',
  'iloveyou',
  'summer',
  'winter',
  'p@ss',
];

function evaluatePassword(pw: string) {
  const lower = pw.toLowerCase();
  const hasLength = pw.length >= 12;
  const hasUpper = /[A-Z]/.test(pw);
  const hasLower = /[a-z]/.test(pw);
  const hasNumber = /\d/.test(pw);
  const hasSpecial = /[^A-Za-z0-9]/.test(pw);
  const hasCommonPattern =
    pw.length > 0 &&
    (COMMON_PATTERNS.some((pat) => lower.includes(pat)) ||
      /(.)\1{2,}/.test(pw) ||
      /1234|2345|3456|4567|5678|6789/.test(pw));

  const rules = [
    {
      id: 'length',
      label: 'At least 12 characters',
      status: pw.length === 0 ? 'idle' : hasLength ? 'pass' : 'fail',
    },
    {
      id: 'upper',
      label: 'Contains uppercase letters (A–Z)',
      status: pw.length === 0 ? 'idle' : hasUpper ? 'pass' : 'fail',
    },
    {
      id: 'lower',
      label: 'Contains lowercase letters (a–z)',
      status: pw.length === 0 ? 'idle' : hasLower ? 'pass' : 'fail',
    },
    {
      id: 'number',
      label: 'Contains numbers (0–9)',
      status: pw.length === 0 ? 'idle' : hasNumber ? 'pass' : 'fail',
    },
    {
      id: 'special',
      label: 'Contains special characters (! @ # $ % & *)',
      status: pw.length === 0 ? 'idle' : hasSpecial ? 'pass' : 'fail',
    },
    {
      id: 'pattern',
      label: 'Avoids obvious or commonly used patterns',
      status: pw.length === 0 ? 'idle' : hasCommonPattern ? 'fail' : 'pass',
    },
  ] as const;

  let score = 0;
  if (pw.length >= 8) score += 1;
  if (hasLength) score += 1;
  if (pw.length >= 16) score += 1;
  if (hasUpper && hasLower) score += 1;
  if (hasNumber) score += 1;
  if (hasSpecial) score += 1;
  if (hasCommonPattern) score = Math.max(0, score - 2);

  let label = 'Enter a fictional password';
  let barPct = 0;
  let barClass = 'bg-hairline';
  if (pw.length > 0) {
    if (score <= 1) {
      label = 'Very weak';
      barPct = 18;
      barClass = 'bg-danger';
    } else if (score === 2) {
      label = 'Weak';
      barPct = 36;
      barClass = 'bg-danger';
    } else if (score === 3 || score === 4) {
      label = 'Moderate';
      barPct = 62;
      barClass = 'bg-warm';
    } else if (score === 5) {
      label = 'Strong';
      barPct = 82;
      barClass = 'bg-accent';
    } else {
      label = 'Very strong';
      barPct = 100;
      barClass = 'bg-success';
    }
  }

  const meetsBasic =
    hasLength && hasUpper && hasLower && hasNumber && hasSpecial && !hasCommonPattern;

  const tips: string[] = [];
  if (pw.length > 0 && !hasLength) tips.push('Too short—try combining three or four unrelated words.');
  if (pw.length > 0 && !hasUpper) tips.push('No uppercase letters yet.');
  if (pw.length > 0 && !hasLower) tips.push('Add lowercase letters.');
  if (pw.length > 0 && !hasNumber) tips.push('Add at least one number.');
  if (pw.length > 0 && !hasSpecial) tips.push('No special characters yet (like ! or #).');
  if (hasCommonPattern) tips.push('Contains an easily guessed pattern or repeated characters.');

  return { rules, label, barPct, barClass, meetsBasic, tips };
}

export function PasswordWorkshopSim({ onComplete }: SimProps) {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Clear local temporary values whenever the user leaves the activity
  useEffect(() => {
    return () => {
      setPassword('');
      setConfirm('');
    };
  }, []);

  const result = evaluatePassword(password);
  const matches = confirm.length > 0 && confirm === password;
  const canSubmit = result.meetsBasic && matches;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setSubmitted(true);
    // Immediately clear fields after completion per security rules
    setPassword('');
    setConfirm('');
    setShowPw(false);
    onComplete?.();
  };

  return (
    <div className="space-y-6 rounded-2xl border border-hairline bg-surface p-5 sm:p-7">
      <div className="rounded-xl bg-warm-soft p-4 text-sm text-navy">
        <p className="font-semibold">Fictional practice exercise — never type a real password</p>
        <p className="mt-0.5 text-ink">
          Everything here runs strictly inside your browser screen. Nothing is sent, saved, or
          logged, and all fields automatically clear when you finish.
        </p>
      </div>

      {submitted ? (
        <div className="space-y-4 rounded-xl bg-success-soft p-6 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-surface text-success">
            <ShieldCheck className="h-6 w-6" aria-hidden="true" />
          </div>
          <h3 className="font-display text-2xl font-semibold text-navy">
            Great job building a strong practice passphrase
          </h3>
          <p className="mx-auto max-w-lg text-sm text-ink">
            For your safety, both password boxes have been cleared automatically. Remember: this
            strength meter is an educational estimate—real safety also relies on keeping every
            important password unique and turning on two-factor authentication.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="rounded-lg border border-hairline bg-surface px-4 py-2 text-sm font-medium text-navy hover:bg-surface-subtle cursor-pointer"
          >
            Try Another Fictional Password
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-12" autoComplete="off">
          <div className="space-y-4 lg:col-span-7">
            <div>
              <h3 className="font-display text-xl font-semibold text-navy">
                Password Workshop
              </h3>
              <p className="mt-1 text-sm text-muted">
                Try typing a weak phrase like <span className="font-mono">hello123</span> first,
                then build a strong fictional passphrase like{' '}
                <span className="font-mono">Coffee!River7Bicycle#</span>.
              </p>
            </div>

            <div>
              <label
                htmlFor="practice-pw-input"
                className="mb-1.5 block text-sm font-medium text-navy"
              >
                Create a fictional password
              </label>
              <div className="relative">
                <input
                  id="practice-pw-input"
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                  placeholder="Try a fictional passphrase..."
                  className="w-full rounded-lg border border-hairline bg-canvas px-4 py-2.5 pr-24 text-base text-navy placeholder:text-muted/70"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((s) => !s)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium text-accent hover:bg-accent-soft cursor-pointer"
                >
                  {showPw ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  {showPw ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {/* Live Strength Meter */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted">Estimated strength</span>
                <span className="font-semibold text-navy">{result.label}</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface-subtle">
                <div
                  className={`h-full transition-all duration-200 ${result.barClass}`}
                  style={{ width: `${result.barPct}%` }}
                />
              </div>
            </div>

            {result.tips.length > 0 && (
              <div className="rounded-lg bg-danger-soft/70 p-3 text-sm text-danger">
                <p className="font-medium">Suggestions to strengthen it:</p>
                <ul className="mt-1 list-disc space-y-0.5 pl-5 text-ink">
                  {result.tips.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <label
                htmlFor="practice-pw-confirm"
                className="mb-1.5 block text-sm font-medium text-navy"
              >
                Confirm fictional password
              </label>
              <input
                id="practice-pw-confirm"
                type={showPw ? 'text' : 'password'}
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                autoComplete="new-password"
                placeholder="Type it a second time to match"
                className="w-full rounded-lg border border-hairline bg-canvas px-4 py-2.5 text-base text-navy placeholder:text-muted/70"
              />
              {confirm.length > 0 && (
                <p
                  className={`mt-1.5 flex items-center gap-1.5 text-xs font-medium ${
                    matches ? 'text-success' : 'text-danger'
                  }`}
                >
                  {matches ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> Passwords match
                    </>
                  ) : (
                    <>
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" /> Does not match yet
                    </>
                  )}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={!canSubmit}
              className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:bg-hairline disabled:text-muted cursor-pointer"
            >
              Complete Practice Check
            </button>
          </div>

          <div className="space-y-4 rounded-xl bg-surface-subtle p-5 lg:col-span-5">
            <h4 className="font-display text-base font-semibold text-navy">
              Password Requirements
            </h4>
            <ul className="space-y-2.5">
              {result.rules.map((rule) => (
                <li key={rule.id} className="flex items-start gap-2.5 text-sm">
                  {rule.status === 'pass' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                  ) : rule.status === 'fail' ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-danger" aria-hidden="true" />
                  ) : (
                    <Circle className="mt-0.5 h-4 w-4 shrink-0 text-muted/60" aria-hidden="true" />
                  )}
                  <span
                    className={
                      rule.status === 'pass'
                        ? 'font-medium text-success'
                        : rule.status === 'fail'
                          ? 'font-medium text-danger'
                          : 'text-muted'
                    }
                  >
                    {rule.label}
                  </span>
                </li>
              ))}
            </ul>
            <p className="border-t border-hairline pt-3 text-xs text-muted">
              Note: This strength meter is an educational estimate only, not a guarantee of security.
              Real security also means never reusing passwords across different websites.
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
