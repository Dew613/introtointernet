import { useMemo, useState } from 'react';
import {
  Search,
  UserCheck,
  Lightbulb,
  Smartphone,
  Paperclip,
  Compass,
  Layers,
  Cloud,
  Cookie,
  BookOpen,
  Globe,
  Download,
  Mail,
  Shield,
  Lock,
  MapPin,
  Wifi,
  AlertTriangle,
  KeyRound,
  Key,
  ShieldAlert,
  Router,
  Server,
  MessageSquare,
  Link2,
  Upload,
  ShieldCheck,
  FileText,
} from 'lucide-react';
import { GLOSSARY_ENTRIES } from '../data/glossaryAndFacts';

const ICON_MAP: Record<string, typeof Globe> = {
  UserCheck,
  Lightbulb,
  Smartphone,
  Paperclip,
  Compass,
  Layers,
  Cloud,
  Cookie,
  BookOpen,
  Globe,
  Download,
  Mail,
  Shield,
  Lock,
  MapPin,
  Wifi,
  AlertTriangle,
  KeyRound,
  Key,
  ShieldAlert,
  Router,
  Search,
  Server,
  MessageSquare,
  Link2,
  Upload,
  ShieldCheck,
  FileText,
};

export function GlossaryPage() {
  const [query, setQuery] = useState('');
  const [activeLetter, setActiveLetter] = useState<string>('All');

  const sorted = useMemo(
    () => [...GLOSSARY_ENTRIES].sort((a, b) => a.term.localeCompare(b.term)),
    []
  );

  const letters = useMemo(() => {
    const set = new Set(sorted.map((e) => e.term[0].toUpperCase()));
    return ['All', ...Array.from(set).sort()];
  }, [sorted]);

  const filtered = sorted.filter((entry) => {
    const matchesLetter =
      activeLetter === 'All' || entry.term[0].toUpperCase() === activeLetter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      entry.term.toLowerCase().includes(q) ||
      entry.definition.toLowerCase().includes(q) ||
      entry.example.toLowerCase().includes(q);
    return matchesLetter && matchesQuery;
  });

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="font-display text-3xl font-semibold text-navy sm:text-4xl">
          Plain-English Glossary
        </h1>
        <p className="max-w-2xl text-base text-muted">
          Look up everyday internet words anytime—with clear definitions and real-world examples.
        </p>
      </div>

      {/* Search + Letter Filter */}
      <div className="space-y-4">
        <div className="relative max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveLetter('All');
            }}
            placeholder="Search terms (e.g., DNS, cookie, phishing)..."
            aria-label="Search glossary terms"
            className="w-full rounded-lg border border-hairline bg-surface py-2.5 pl-10 pr-4 text-sm text-navy placeholder:text-muted/70"
          />
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by starting letter">
          {letters.map((ltr) => (
            <button
              key={ltr}
              type="button"
              onClick={() => setActiveLetter(ltr)}
              className={`min-w-[34px] rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                activeLetter === ltr
                  ? 'bg-accent text-white'
                  : 'bg-surface-subtle text-navy hover:bg-accent-soft'
              }`}
            >
              {ltr}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-hairline bg-surface p-10 text-center text-sm text-muted">
          No glossary entries match “{query}”. Try a shorter word or clear the search box.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((entry) => {
            const Icon = ICON_MAP[entry.iconName] ?? Globe;
            return (
              <div
                key={entry.term}
                className="space-y-2.5 rounded-2xl border border-hairline bg-surface p-5"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-xl font-semibold text-navy">{entry.term}</h2>
                </div>
                <p className="text-sm leading-relaxed text-ink">{entry.definition}</p>
                <p className="border-t border-hairline pt-2.5 text-xs text-muted">
                  <strong className="text-navy">Real-world example:</strong> {entry.example}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
