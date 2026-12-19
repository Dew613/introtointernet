import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageRoute } from '../types';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_ITEMS: Array<{ id: PageRoute; label: string; mobileLabel?: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'lessons', label: 'Lessons' },
  { id: 'progress', label: 'Progress', mobileLabel: 'My Progress' },
  { id: 'playground', label: 'Playground', mobileLabel: 'Practice Playground' },
  { id: 'glossary', label: 'Glossary' },
  { id: 'facts', label: 'Facts', mobileLabel: 'Did You Know?' },
];

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isNavActive = (id: PageRoute) =>
    currentPage === id || (id === 'lessons' && currentPage === 'lesson');

  const handleSelect = (page: PageRoute) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-surface/95 backdrop-blur-sm no-print">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="font-display text-lg font-semibold tracking-tight text-navy transition-colors hover:text-accent whitespace-nowrap shrink-0 cursor-pointer"
        >
          Understanding the Internet
        </button>

        {/* Zone 2: Clean single-line text navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'text-accent'
                    : 'text-muted hover:text-navy'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[21px] h-0.5 bg-accent"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('assessment')}
            className={`hidden rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 lg:inline-flex cursor-pointer ${
              currentPage === 'assessment'
                ? 'bg-navy text-white'
                : 'bg-accent text-white hover:bg-accent-hover'
            }`}
          >
            Final Assessment
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-hairline text-navy hover:bg-surface-subtle lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-hairline bg-surface px-5 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 py-2 text-left text-base font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-accent-soft text-accent'
                      : 'text-ink hover:bg-surface-subtle'
                  }`}
                >
                  {item.mobileLabel ?? item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleSelect('assessment')}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-lg bg-accent px-4 py-2.5 text-base font-medium text-white hover:bg-accent-hover cursor-pointer"
            >
              Final Assessment
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
