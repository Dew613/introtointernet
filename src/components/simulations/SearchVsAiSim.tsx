import { useState } from 'react';
import { Search, MessageSquare, Send } from 'lucide-react';

interface SimProps {
  onComplete?: () => void;
}

const PRESET_PROMPTS = [
  {
    id: 'simpler',
    label: 'Explain it even simpler',
    reply:
      'Think of your internet connection like water coming into your home. Your Internet Service Provider is the water utility. Your router is the faucet splitting that water into every room—your phone, laptop, and TV.',
  },
  {
    id: 'example',
    label: 'Give me an everyday example',
    reply:
      'Suppose you search “how to keep basil alive indoors.” Traditional search shows ten gardening articles you can pick from. An AI summary reads common tips and hands you one short checklist—sunny window, moist soil, pinch top leaves.',
  },
  {
    id: 'summary',
    label: 'Summarize in 2 bullets',
    reply:
      '• Traditional search points you directly to original websites so you can check the source yourself.\n• AI tools write friendly explanations and answer follow-ups—but always verify important facts (health, money, legal rules).',
  },
];

export function SearchVsAiSim({ onComplete }: SimProps) {
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'ai'; text: string }>>([
    {
      role: 'user',
      text: 'Why do I need both a browser and a search engine?',
    },
    {
      role: 'ai',
      text: 'A browser (like Chrome, Safari, or Edge) is the app that opens webpages. A search engine (like Google or Bing) is a website you visit inside your browser to find pages across the internet.',
    },
  ]);
  const [customInput, setCustomInput] = useState('');

  const addExchange = (userText: string, aiText: string) => {
    setMessages((prev) => [...prev, { role: 'user', text: userText }, { role: 'ai', text: aiText }]);
    onComplete?.();
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = customInput.trim();
    if (!text) return;
    addExchange(
      text,
      'This is a local educational simulation showing how conversational follow-ups work. On a live AI tool, you would receive a tailored reply based on your wording—and it is always smart to double-check important dates, numbers, or health advice against an official website.'
    );
    setCustomInput('');
  };

  return (
    <div className="space-y-6 rounded-2xl border border-hairline bg-surface p-5 sm:p-7">
      <div>
        <h3 className="font-display text-xl font-semibold text-navy">
          Traditional Search vs. AI Explanation
        </h3>
        <p className="text-sm text-muted">
          Compare how a classic search engine answers{' '}
          <strong className="text-navy">“How do I back up phone photos?”</strong> versus an AI
          summary.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Classic Search */}
        <div className="space-y-3 rounded-xl border border-hairline bg-canvas p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-navy">
            <Search className="h-4 w-4 text-accent" aria-hidden="true" />
            Simulated Search Results
          </div>
          <div className="space-y-3 text-sm">
            <div className="rounded-lg bg-surface p-3 border border-hairline">
              <p className="text-xs font-medium text-muted">Sponsored · Advertisement</p>
              <p className="font-semibold text-accent">Extra Storage Plans — 50% Off First Year</p>
              <p className="text-xs text-ink">Paid ad appearing above regular results.</p>
            </div>
            <div className="rounded-lg bg-surface p-3 border border-hairline">
              <p className="text-xs font-mono text-muted">support.apple.com</p>
              <p className="font-semibold text-accent">Set up iCloud Photos on iPhone</p>
              <p className="text-xs text-ink">Official step-by-step instructions straight from Apple.</p>
            </div>
            <div className="rounded-lg bg-surface p-3 border border-hairline">
              <p className="text-xs font-mono text-muted">support.google.com</p>
              <p className="font-semibold text-accent">Back up photos &amp; videos with Google Photos</p>
              <p className="text-xs text-ink">Official guide for Android and iPhone backup settings.</p>
            </div>
          </div>
          <p className="text-xs text-muted">
            Strength: You see the exact official source and publication context before reading.
          </p>
        </div>

        {/* AI Summary */}
        <div className="space-y-3 rounded-xl border border-hairline bg-accent-soft/50 p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-navy">
            <MessageSquare className="h-4 w-4 text-accent" aria-hidden="true" />
            Simulated AI Summary (Practice Example)
          </div>
          <div className="space-y-2 rounded-lg bg-surface p-4 text-sm text-ink border border-hairline">
            <p>
              The easiest way to back up photos is to turn on automatic cloud sync:
            </p>
            <ul className="list-disc space-y-1 pl-5">
              <li>On iPhone: open Settings → your name → iCloud → Photos.</li>
              <li>On Android: open Google Photos → tap your profile → Backup.</li>
            </ul>
            <p className="text-xs text-muted pt-1">
              Wait for Wi-Fi the first time so you do not burn through mobile data.
            </p>
          </div>
          <p className="text-xs text-muted">
            Strength: Clear plain-English summary with follow-up questions—just verify steps if
            menus change on newer phone versions.
          </p>
        </div>
      </div>

      {/* Simulated AI Assistant Chat */}
      <div className="space-y-3 border-t border-hairline pt-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-display text-lg font-semibold text-navy">
            Practice Asking Follow-Up Questions
          </h4>
          <span className="text-xs font-medium text-warm">
            Simulated practice chat (no live AI connected)
          </span>
        </div>

        <div className="space-y-2.5 rounded-xl bg-surface-subtle p-4">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`max-w-[90%] rounded-xl px-4 py-2.5 text-sm whitespace-pre-line ${
                m.role === 'user'
                  ? 'ml-auto bg-navy text-white'
                  : 'bg-surface text-ink border border-hairline'
              }`}
            >
              {m.text}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {PRESET_PROMPTS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => addExchange(p.label, p.reply)}
              className="rounded-lg border border-hairline bg-surface px-3 py-1.5 text-xs font-medium text-accent hover:bg-accent-soft cursor-pointer"
            >
              {p.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleCustomSubmit} className="flex gap-2">
          <input
            type="text"
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            placeholder="Try typing a follow-up question..."
            className="flex-1 rounded-lg border border-hairline bg-canvas px-3.5 py-2 text-sm text-navy"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover cursor-pointer"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            Ask
          </button>
        </form>
      </div>
    </div>
  );
}
