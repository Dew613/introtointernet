import { useState } from 'react';
import { Monitor, Router, Globe, Server, CheckCircle2, Play, RotateCcw } from 'lucide-react';

interface SimProps {
  onComplete?: () => void;
}

const NODES = [
  {
    id: 'device',
    label: 'Your Computer',
    short: 'Sends the request',
    desc: 'You open a browser and type a website address. Your device turns that click into a tiny digital message asking for the page.',
    Icon: Monitor,
  },
  {
    id: 'router',
    label: 'Home Router & ISP',
    short: 'Connects to the network',
    desc: 'Your Wi-Fi router passes the request to your Internet Service Provider (ISP), which acts like an on-ramp onto the global internet highway.',
    Icon: Router,
  },
  {
    id: 'network',
    label: 'Global Network',
    short: 'Finds the best path',
    desc: 'The request travels through fiber-optic cables—sometimes under the ocean—bouncing across smart traffic hubs called routers until it reaches its destination.',
    Icon: Globe,
  },
  {
    id: 'server',
    label: 'Website Server',
    short: 'Sends the webpage back',
    desc: 'A powerful always-on computer receives your request, grabs the webpage files, and sends them right back along the network to appear on your screen.',
    Icon: Server,
  },
];

const MATCH_PAIRS = [
  { term: 'Server', def: 'Always-on computer that stores websites and sends pages when requested.' },
  { term: 'ISP', def: 'Company you pay to connect your home or phone to the internet.' },
  { term: 'Hyperlink', def: 'Clickable text or image that jumps you to another webpage.' },
  { term: 'World Wide Web', def: 'Collection of linked webpages running on top of the internet.' },
];

export function HowInternetWorksSim({ onComplete }: SimProps) {
  const [selectedNode, setSelectedNode] = useState(NODES[0]);
  const [animStep, setAnimStep] = useState<number>(-1);
  const [isPlaying, setIsPlaying] = useState(false);

  // Matching game state
  const [selectedTerm, setSelectedTerm] = useState<string | null>(null);
  const [matchedTerms, setMatchedTerms] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<string>('');

  const runJourney = () => {
    if (isPlaying) return;
    setIsPlaying(true);
    setAnimStep(0);
    setSelectedNode(NODES[0]);
    const steps = [0, 1, 2, 3, 2, 1, 0];
    steps.forEach((nodeIdx, i) => {
      window.setTimeout(() => {
        setAnimStep(nodeIdx);
        setSelectedNode(NODES[nodeIdx]);
        if (i === steps.length - 1) {
          setIsPlaying(false);
          setAnimStep(-1);
          onComplete?.();
        }
      }, i * 650);
    });
  };

  const handleDefClick = (term: string) => {
    if (!selectedTerm) {
      setFeedback('First pick a term on the left, then click its matching plain-English meaning.');
      return;
    }
    if (selectedTerm === term) {
      const next = [...matchedTerms, term];
      setMatchedTerms(next);
      setSelectedTerm(null);
      setFeedback(`Great match! "${term}" is paired correctly.`);
      if (next.length === MATCH_PAIRS.length) {
        onComplete?.();
      }
    } else {
      setFeedback(`Not quite—try another meaning for "${selectedTerm}".`);
    }
  };

  const shuffledDefs = [
    MATCH_PAIRS[2],
    MATCH_PAIRS[0],
    MATCH_PAIRS[3],
    MATCH_PAIRS[1],
  ];

  return (
    <div className="space-y-8 rounded-2xl border border-hairline bg-surface p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-semibold text-navy">
            Interactive Diagram: How a Webpage Reaches You
          </h3>
          <p className="text-sm text-muted">
            Click any stop below to inspect its job, or press Watch Request Travel to see the round trip.
          </p>
        </div>
        <button
          type="button"
          onClick={runJourney}
          disabled={isPlaying}
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover disabled:opacity-60 cursor-pointer whitespace-nowrap shrink-0"
        >
          <Play className="h-4 w-4" aria-hidden="true" />
          {isPlaying ? 'Traveling…' : 'Watch Request Travel'}
        </button>
      </div>

      {/* Interactive Flow Diagram */}
      <div className="relative rounded-xl bg-surface-subtle p-4 sm:p-6">
        <div className="grid gap-4 md:grid-cols-4">
          {NODES.map((node, idx) => {
            const Icon = node.Icon;
            const active = selectedNode.id === node.id || animStep === idx;
            return (
              <div key={node.id} className="relative flex flex-col items-stretch">
                <button
                  type="button"
                  onClick={() => setSelectedNode(node)}
                  className={`flex flex-col items-center gap-2 rounded-xl border p-4 text-center transition-all cursor-pointer ${
                    active
                      ? 'border-accent bg-surface shadow-sm ring-2 ring-accent/20'
                      : 'border-hairline bg-surface hover:border-accent/50'
                  }`}
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full transition-colors ${
                      active ? 'bg-accent text-white' : 'bg-accent-soft text-accent'
                    }`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="text-sm font-semibold text-navy">{node.label}</span>
                  <span className="text-xs text-muted">{node.short}</span>
                </button>
                {idx < NODES.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-accent"
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M2 8H14M10 4L14 8L10 12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* SVG animated round-trip path */}
        <svg viewBox="0 0 800 32" className="mt-4 hidden w-full md:block" aria-hidden="true">
          <line x1="60" y1="12" x2="740" y2="12" stroke="#DCE4EC" strokeWidth="2" />
          <line
            x1="60"
            y1="12"
            x2="740"
            y2="12"
            stroke="#0B6E7D"
            strokeWidth="2.5"
            className="flow-line"
          />
          <text x="400" y="29" textAnchor="middle" fill="#526478" fontSize="11" fontFamily="IBM Plex Mono, monospace">
            Request travels out &amp; webpage travels back in a fraction of a second
          </text>
        </svg>

        <div className="mt-4 rounded-xl border border-hairline bg-surface p-4">
          <p className="text-sm font-semibold text-navy">{selectedNode.label}</p>
          <p className="mt-1 text-sm text-ink">{selectedNode.desc}</p>
        </div>
      </div>

      {/* Vocabulary Matching Game */}
      <div className="border-t border-hairline pt-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="font-display text-lg font-semibold text-navy">
              Quick Vocabulary Match
            </h4>
            <p className="text-sm text-muted">
              Click a term on the left, then click its matching plain-English explanation.
            </p>
          </div>
          {matchedTerms.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setMatchedTerms([]);
                setSelectedTerm(null);
                setFeedback('');
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-navy cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset game
            </button>
          )}
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            {MATCH_PAIRS.map((pair) => {
              const matched = matchedTerms.includes(pair.term);
              const selected = selectedTerm === pair.term;
              return (
                <button
                  key={pair.term}
                  type="button"
                  disabled={matched}
                  onClick={() => {
                    setSelectedTerm(pair.term);
                    setFeedback(`Now click the matching meaning for "${pair.term}".`);
                  }}
                  className={`flex w-full min-h-[46px] items-center justify-between rounded-lg border px-4 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer ${
                    matched
                      ? 'border-success/40 bg-success-soft text-success'
                      : selected
                        ? 'border-accent bg-accent-soft text-navy'
                        : 'border-hairline bg-surface text-navy hover:bg-surface-subtle'
                  }`}
                >
                  <span>{pair.term}</span>
                  {matched && <CheckCircle2 className="h-4 w-4" aria-hidden="true" />}
                </button>
              );
            })}
          </div>

          <div className="space-y-2">
            {shuffledDefs.map((pair) => {
              const matched = matchedTerms.includes(pair.term);
              return (
                <button
                  key={pair.term}
                  type="button"
                  disabled={matched}
                  onClick={() => handleDefClick(pair.term)}
                  className={`flex w-full min-h-[46px] items-center rounded-lg border px-4 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                    matched
                      ? 'border-success/40 bg-success-soft text-success'
                      : 'border-hairline bg-surface text-ink hover:border-accent/60 hover:bg-surface-subtle'
                  }`}
                >
                  {pair.def}
                </button>
              );
            })}
          </div>
        </div>

        {feedback && (
          <p className="mt-3 text-sm font-medium text-accent">
            {matchedTerms.length === MATCH_PAIRS.length
              ? 'All 4 terms matched! You now know the building blocks of the internet.'
              : feedback}
          </p>
        )}
      </div>
    </div>
  );
}
