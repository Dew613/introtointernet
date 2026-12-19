import { useState } from 'react';
import { Phone, BookOpen, Server, Monitor, Play } from 'lucide-react';

interface SimProps {
  onComplete?: () => void;
}

const URL_PARTS = [
  {
    id: 'protocol',
    label: 'https://',
    name: 'Communication Protocol',
    desc: 'Tells your browser how to talk to the website. The “s” means Secure (encrypted so eavesdroppers cannot read what you type).',
  },
  {
    id: 'subdomain',
    label: 'www.',
    name: 'Subdomain',
    desc: 'A section prefix placed before the main domain. Many websites use “www.” (or words like “mail.” or “shop.”) to organize services.',
  },
  {
    id: 'domain',
    label: 'example.com',
    name: 'Domain Name',
    desc: 'The memorable main name that identifies who owns the website. Always check this part carefully when verifying a link!',
  },
  {
    id: 'path',
    label: '/about',
    name: 'Page Path',
    desc: 'Points to the exact room or page inside the website—here, the “About” page.',
  },
];

const DNS_STEPS = [
  {
    title: '1. You type a name',
    desc: 'Just like tapping “Mom” in your phone contacts, you type a friendly domain name like google.com instead of memorizing numbers.',
    Icon: Monitor,
  },
  {
    title: '2. DNS looks it up',
    desc: 'The Domain Name System (DNS) acts like a global phonebook, looking up which current numerical IP address serves that website.',
    Icon: BookOpen,
  },
  {
    title: '3. Dynamic address returned',
    desc: 'Large websites use rotating pools of numerical addresses that change automatically—so DNS hands your browser the best reachable server number right now.',
    Icon: Phone,
  },
  {
    title: '4. Page arrives smoothly',
    desc: 'Your browser connects to that server using the numerical address and displays the webpage in a blink.',
    Icon: Server,
  },
];

export function UrlBreakdownAndDnsSim({ onComplete }: SimProps) {
  const [activePart, setActivePart] = useState(URL_PARTS[2]);
  const [dnsStep, setDnsStep] = useState(0);
  const [running, setRunning] = useState(false);

  const playDns = () => {
    if (running) return;
    setRunning(true);
    setDnsStep(0);
    [0, 1, 2, 3].forEach((stepIdx) => {
      window.setTimeout(() => {
        setDnsStep(stepIdx);
        if (stepIdx === 3) {
          setRunning(false);
          onComplete?.();
        }
      }, stepIdx * 850);
    });
  };

  return (
    <div className="space-y-8 rounded-2xl border border-hairline bg-surface p-5 sm:p-7">
      {/* Clickable URL Anatomy */}
      <div className="space-y-4">
        <div>
          <h3 className="font-display text-xl font-semibold text-navy">
            Click Each Piece of a Web Address
          </h3>
          <p className="text-sm text-muted">
            Tap any colored segment below to see what it tells your browser.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-xl bg-surface-subtle p-5 font-mono text-lg sm:text-2xl">
          {URL_PARTS.map((part) => {
            const active = activePart.id === part.id;
            return (
              <button
                key={part.id}
                type="button"
                onClick={() => setActivePart(part)}
                className={`rounded-lg border px-3 py-1.5 transition-all cursor-pointer ${
                  active
                    ? 'border-accent bg-accent text-white shadow-xs'
                    : 'border-hairline bg-surface text-navy hover:border-accent'
                }`}
              >
                {part.label}
              </button>
            );
          })}
        </div>

        <div className="rounded-xl border border-hairline bg-canvas p-4">
          <p className="text-sm font-semibold text-accent">
            {activePart.name} — <span className="font-mono text-navy">{activePart.label}</span>
          </p>
          <p className="mt-1 text-sm text-ink">{activePart.desc}</p>
        </div>
      </div>

      {/* DNS Phonebook Demo */}
      <div className="space-y-4 border-t border-hairline pt-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="font-display text-lg font-semibold text-navy">
              Fun Demonstration: How DNS Works Like Phone Contacts
            </h4>
            <p className="text-sm text-muted">
              People remember names like <span className="font-mono">google.com</span>; computers
              route messages using numerical IP addresses that can change behind the scenes.
            </p>
          </div>
          <button
            type="button"
            onClick={playDns}
            disabled={running}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover disabled:opacity-60 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Play className="h-4 w-4" aria-hidden="true" />
            {running ? 'Looking up…' : 'Animate DNS Lookup'}
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {DNS_STEPS.map((st, idx) => {
            const Icon = st.Icon;
            const active = dnsStep === idx;
            const done = dnsStep > idx;
            return (
              <button
                key={st.title}
                type="button"
                onClick={() => setDnsStep(idx)}
                className={`flex flex-col items-start gap-2 rounded-xl border p-4 text-left transition-all cursor-pointer ${
                  active
                    ? 'border-accent bg-accent-soft/70 ring-2 ring-accent/20'
                    : done
                      ? 'border-success/40 bg-success-soft/40'
                      : 'border-hairline bg-surface hover:bg-surface-subtle'
                }`}
              >
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                    active ? 'bg-accent text-white' : 'bg-surface-subtle text-accent'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <p className="text-sm font-semibold text-navy">{st.title}</p>
                <p className="text-xs text-ink">{st.desc}</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
