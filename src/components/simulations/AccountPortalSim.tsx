import { useEffect, useState } from 'react';
import { CheckCircle2, LogOut, Settings, UserCheck, AlertCircle } from 'lucide-react';

interface SimProps {
  onComplete?: () => void;
}

type Stage = 'register' | 'registered' | 'login' | 'dashboard';

export function AccountPortalSim({ onComplete }: SimProps) {
  const [stage, setStage] = useState<Stage>('register');

  // Strictly in-memory fictional account for this session only (never persisted or logged)
  const [savedUser, setSavedUser] = useState<{ username: string; password: string } | null>(null);

  // Form states
  const [regUser, setRegUser] = useState('');
  const [regPw, setRegPw] = useState('');
  const [regConfirm, setRegConfirm] = useState('');
  const [regError, setRegError] = useState('');

  const [loginUser, setLoginUser] = useState('');
  const [loginPw, setLoginPw] = useState('');
  const [loginError, setLoginError] = useState('');

  // Clear temporary credentials when unmounting
  useEffect(() => {
    return () => {
      setSavedUser(null);
      setRegPw('');
      setRegConfirm('');
      setLoginPw('');
    };
  }, []);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setRegError('');
    if (!regUser.trim()) {
      setRegError('Please enter a fictional username.');
      return;
    }
    if (!regPw) {
      setRegError('Please create a fictional password.');
      return;
    }
    if (regPw.length < 8) {
      setRegError('For this practice exercise, use at least 8 characters.');
      return;
    }
    if (regPw !== regConfirm) {
      setRegError('Your two password entries do not match yet.');
      return;
    }
    setSavedUser({ username: regUser.trim(), password: regPw });
    setRegPw('');
    setRegConfirm('');
    setStage('registered');
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    if (!loginUser.trim() || !loginPw) {
      setLoginError('Please complete both fields.');
      return;
    }
    if (!savedUser || loginUser.trim().toLowerCase() !== savedUser.username.toLowerCase()) {
      setLoginError('Account not found. Double-check the fictional username you registered.');
      return;
    }
    if (loginPw !== savedUser.password) {
      setLoginError('Incorrect password. Remember that passwords are case-sensitive.');
      return;
    }
    setLoginPw('');
    setStage('dashboard');
    onComplete?.();
  };

  const handleReset = () => {
    setSavedUser(null);
    setRegUser('');
    setRegPw('');
    setRegConfirm('');
    setLoginUser('');
    setLoginPw('');
    setRegError('');
    setLoginError('');
    setStage('register');
  };

  return (
    <div className="space-y-5 rounded-2xl border border-hairline bg-surface p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-4">
        <div>
          <p className="text-xs font-medium text-accent">Fictional Practice Website</p>
          <h3 className="font-display text-xl font-semibold text-navy">MyLearningPortal</h3>
        </div>
        <span className="text-xs text-muted">
          Local simulation · Nothing is saved or sent online
        </span>
      </div>

      {stage === 'register' && (
        <form onSubmit={handleRegister} className="mx-auto max-w-md space-y-4" autoComplete="off">
          <div className="space-y-1">
            <h4 className="font-display text-lg font-semibold text-navy">
              Step 1: Create a practice account
            </h4>
            <p className="text-sm text-muted">
              Make up a fictional username and password (at least 8 characters). Do not use a real
              account password.
            </p>
          </div>

          <div>
            <label htmlFor="mlp-reg-user" className="mb-1 block text-sm font-medium text-navy">
              Create username
            </label>
            <input
              id="mlp-reg-user"
              type="text"
              value={regUser}
              onChange={(e) => setRegUser(e.target.value)}
              placeholder="e.g., garden_reader"
              className="w-full rounded-lg border border-hairline bg-canvas px-4 py-2.5 text-base text-navy"
            />
          </div>

          <div>
            <label htmlFor="mlp-reg-pw" className="mb-1 block text-sm font-medium text-navy">
              Create password (fictional)
            </label>
            <input
              id="mlp-reg-pw"
              type="password"
              value={regPw}
              onChange={(e) => setRegPw(e.target.value)}
              autoComplete="new-password"
              className="w-full rounded-lg border border-hairline bg-canvas px-4 py-2.5 text-base text-navy"
            />
          </div>

          <div>
            <label htmlFor="mlp-reg-confirm" className="mb-1 block text-sm font-medium text-navy">
              Confirm password
            </label>
            <input
              id="mlp-reg-confirm"
              type="password"
              value={regConfirm}
              onChange={(e) => setRegConfirm(e.target.value)}
              autoComplete="new-password"
              className="w-full rounded-lg border border-hairline bg-canvas px-4 py-2.5 text-base text-navy"
            />
          </div>

          {regError && (
            <p className="flex items-start gap-2 rounded-lg bg-danger-soft p-3 text-sm text-danger">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              {regError}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover cursor-pointer"
          >
            Create Account
          </button>
        </form>
      )}

      {stage === 'registered' && (
        <div className="mx-auto max-w-md space-y-4 rounded-xl bg-success-soft p-6 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-surface text-success">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <h4 className="font-display text-xl font-semibold text-navy">
            Your account has been created successfully!
          </h4>
          <p className="text-sm text-ink">
            Notice how registering only happens once. Next, try signing in using the username{' '}
            <strong className="font-mono">{savedUser?.username}</strong>.
          </p>
          <button
            type="button"
            onClick={() => setStage('login')}
            className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover cursor-pointer"
          >
            Go to Sign In Screen
          </button>
        </div>
      )}

      {stage === 'login' && (
        <form onSubmit={handleLogin} className="mx-auto max-w-md space-y-4" autoComplete="off">
          <div className="space-y-1">
            <h4 className="font-display text-lg font-semibold text-navy">
              Step 2: Sign in to MyLearningPortal
            </h4>
            <p className="text-sm text-muted">
              Try entering a wrong password or blank field first to see helpful error messages,
              then sign in with your matching fictional credentials.
            </p>
          </div>

          <div>
            <label htmlFor="mlp-login-user" className="mb-1 block text-sm font-medium text-navy">
              Username
            </label>
            <input
              id="mlp-login-user"
              type="text"
              value={loginUser}
              onChange={(e) => setLoginUser(e.target.value)}
              className="w-full rounded-lg border border-hairline bg-canvas px-4 py-2.5 text-base text-navy"
            />
          </div>

          <div>
            <label htmlFor="mlp-login-pw" className="mb-1 block text-sm font-medium text-navy">
              Password
            </label>
            <input
              id="mlp-login-pw"
              type="password"
              value={loginPw}
              onChange={(e) => setLoginPw(e.target.value)}
              autoComplete="off"
              className="w-full rounded-lg border border-hairline bg-canvas px-4 py-2.5 text-base text-navy"
            />
          </div>

          {loginError && (
            <p className="flex items-start gap-2 rounded-lg bg-danger-soft p-3 text-sm text-danger">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              {loginError}
            </p>
          )}

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className="flex-1 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover cursor-pointer"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="rounded-lg border border-hairline bg-surface px-4 py-2.5 text-sm font-medium text-muted hover:text-navy cursor-pointer"
            >
              Start Over
            </button>
          </div>
        </form>
      )}

      {stage === 'dashboard' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-accent-soft p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-surface text-accent">
                <UserCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h4 className="font-display text-lg font-semibold text-navy">
                  Welcome back, {savedUser?.username}!
                </h4>
                <p className="text-sm text-ink">You are signed into your fictional account dashboard.</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setLoginUser(savedUser?.username ?? '');
                setLoginPw('');
                setLoginError('');
                setStage('login');
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-surface px-4 py-2 text-sm font-medium text-navy hover:bg-surface-subtle cursor-pointer"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Log Out
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-hairline p-4">
              <p className="text-xs font-medium text-muted">Account Username</p>
              <p className="mt-1 font-mono text-base font-medium text-navy">
                {savedUser?.username}
              </p>
              <p className="mt-2 text-xs text-muted">
                Tip: Log out and try logging back in to practice the everyday sign-in cycle.
              </p>
            </div>
            <div className="rounded-xl border border-hairline p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-navy">
                <Settings className="h-4 w-4 text-accent" aria-hidden="true" />
                Account Settings (Practice Preview)
              </div>
              <p className="mt-1.5 text-sm text-ink">
                Real websites never store your password as readable text—they convert it into a
                scrambled mathematical fingerprint (“hash”) so even site staff cannot read it.
              </p>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleReset}
              className="text-xs font-medium text-muted underline hover:text-navy cursor-pointer"
            >
              Clear fictional account &amp; start fresh
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
