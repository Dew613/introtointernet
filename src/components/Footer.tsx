import { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  fontScale: number;
  onChangeFontScale: (scale: number) => void;
}

const SCALE_OPTIONS = [
  { value: 0.95, label: 'A-', title: 'Slightly smaller text' },
  { value: 1, label: 'A', title: 'Standard text size' },
  { value: 1.12, label: 'A+', title: 'Larger text' },
  { value: 1.22, label: 'A++', title: 'Extra large text' },
];

export function Footer({ onNavigate, fontScale, onChangeFontScale }: FooterProps) {
  return (
    <footer className="mt-16 border-t border-hairline bg-surface no-print">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-md space-y-2">
          <p className="font-display text-lg font-semibold text-navy">
            Understanding the Internet
          </p>
          <p className="text-sm text-muted">
            The internet doesn&apos;t have to be confusing. Once you understand how it
            works, everything becomes a little easier.
          </p>
          <p className="pt-2 text-xs text-muted">
            All interactive exercises run locally in your browser using fictional data.
          </p>
        </div>

        <div className="flex flex-wrap gap-x-12 gap-y-6">
          <div className="space-y-2">
            <p className="text-sm font-semibold text-navy">Explore</p>
            <ul className="space-y-1.5 text-sm text-muted">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('lessons')}
                  className="hover:text-accent cursor-pointer"
                >
                  All 15 Lessons
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('playground')}
                  className="hover:text-accent cursor-pointer"
                >
                  Practice Playground
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('glossary')}
                  className="hover:text-accent cursor-pointer"
                >
                  Glossary
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('facts')}
                  className="hover:text-accent cursor-pointer"
                >
                  Did You Know?
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-semibold text-navy">Your Learning</p>
            <ul className="space-y-1.5 text-sm text-muted">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('progress')}
                  className="hover:text-accent cursor-pointer"
                >
                  My Progress
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('assessment')}
                  className="hover:text-accent cursor-pointer"
                >
                  Final Assessment
                </button>
              </li>
            </ul>

            <div className="pt-3">
              <p className="mb-1.5 text-xs font-medium text-muted">Text Size</p>
              <div
                role="group"
                aria-label="Adjust reading text size"
                className="inline-flex items-center gap-1 rounded-lg bg-surface-subtle p-1"
              >
                {SCALE_OPTIONS.map((opt) => {
                  const active = Math.abs(fontScale - opt.value) < 0.02;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      title={opt.title}
                      onClick={() => onChangeFontScale(opt.value)}
                      className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-surface text-accent shadow-xs'
                          : 'text-muted hover:text-navy'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
