import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  RotateCw,
  Star,
  Plus,
  X,
  Undo2,
  History,
  CheckCircle2,
  Circle,
} from 'lucide-react';

interface SimProps {
  onComplete?: () => void;
  challengeMode?: boolean;
}

interface DemoSite {
  url: string;
  title: string;
  summary: string;
  links: string[];
}

const DEMO_SITES: Record<string, DemoSite> = {
  'oakwood-library.org': {
    url: 'oakwood-library.org',
    title: 'Oakwood Public Library',
    summary:
      'Welcome! Open Monday–Saturday, 9 AM to 7 PM. Browse free e-books, reserve meeting rooms, or view our Saturday gardening talk.',
    links: ['city-weather.gov', 'simple-recipes.example', 'community-news.org'],
  },
  'city-weather.gov': {
    url: 'city-weather.gov',
    title: 'Local Weather Forecast',
    summary:
      'Partly sunny today with a high of 68°F and a gentle breeze. Tonight: clear skies, low of 51°F.',
    links: ['oakwood-library.org', 'community-news.org'],
  },
  'simple-recipes.example': {
    url: 'simple-recipes.example',
    title: 'Everyday Kitchen Recipes',
    summary:
      'Try our 25-minute roasted tomato soup, warm garlic flatbread, or crisp apple oat muffins.',
    links: ['oakwood-library.org', 'city-weather.gov'],
  },
  'community-news.org': {
    url: 'community-news.org',
    title: 'Neighborhood Daily News',
    summary:
      'Farmers market reopens this Sunday on Main Street with fresh produce, local honey, and live acoustic music.',
    links: ['oakwood-library.org', 'simple-recipes.example'],
  },
};

const SHORTCUTS = [
  { action: 'New tab', win: 'Ctrl + T', mac: 'Cmd + T' },
  { action: 'Close current tab', win: 'Ctrl + W', mac: 'Cmd + W' },
  { action: 'Reopen closed tab', win: 'Ctrl + Shift + T', mac: 'Cmd + Shift + T' },
  { action: 'Select address bar', win: 'Ctrl + L', mac: 'Cmd + L' },
  { action: 'Find text on page', win: 'Ctrl + F', mac: 'Cmd + F' },
  { action: 'Refresh page', win: 'Ctrl + R', mac: 'Cmd + R' },
  { action: 'Zoom in / out', win: 'Ctrl + Plus / Minus', mac: 'Cmd + Plus / Minus' },
];

interface BrowserTab {
  id: string;
  history: string[];
  historyIndex: number;
}

export function BrowserPracticeSim({ onComplete, challengeMode = false }: SimProps) {
  const [tabs, setTabs] = useState<BrowserTab[]>([
    { id: 't1', history: ['oakwood-library.org'], historyIndex: 0 },
  ]);
  const [activeTabId, setActiveTabId] = useState('t1');
  const [closedTabs, setClosedTabs] = useState<BrowserTab[]>([]);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [globalHistory, setGlobalHistory] = useState<string[]>(['oakwood-library.org']);
  const [showHistory, setShowHistory] = useState(false);
  const [addressInput, setAddressInput] = useState('oakwood-library.org');
  const [flashMsg, setFlashMsg] = useState('');

  // Track challenge goals
  const [visitedSecond, setVisitedSecond] = useState(false);
  const [openedNewTab, setOpenedNewTab] = useState(false);
  const [returnedBack, setReturnedBack] = useState(false);
  const [didBookmark, setDidBookmark] = useState(false);
  const [didClose, setDidClose] = useState(false);
  const [didReopen, setDidReopen] = useState(false);

  const activeTab = tabs.find((t) => t.id === activeTabId) ?? tabs[0];
  const currentUrl = activeTab.history[activeTab.historyIndex];
  const site = DEMO_SITES[currentUrl] ?? DEMO_SITES['oakwood-library.org'];

  const notify = (text: string) => {
    setFlashMsg(text);
    window.setTimeout(() => setFlashMsg(''), 2800);
  };

  const navigateTab = (url: string) => {
    const clean = url.replace(/^https?:\/\//, '').replace(/^www\./, '').trim();
    const target = DEMO_SITES[clean] ? clean : 'community-news.org';
    setTabs((prev) =>
      prev.map((t) => {
        if (t.id !== activeTab.id) return t;
        const sliced = t.history.slice(0, t.historyIndex + 1);
        return {
          ...t,
          history: [...sliced, target],
          historyIndex: sliced.length,
        };
      })
    );
    setAddressInput(target);
    setGlobalHistory((prev) => [target, ...prev.slice(0, 11)]);
    setShowHistory(false);
    if (target !== 'oakwood-library.org') setVisitedSecond(true);
  };

  const goBack = () => {
    if (activeTab.historyIndex <= 0) return;
    const nextIdx = activeTab.historyIndex - 1;
    setTabs((prev) =>
      prev.map((t) => (t.id === activeTab.id ? { ...t, historyIndex: nextIdx } : t))
    );
    setAddressInput(activeTab.history[nextIdx]);
    setReturnedBack(true);
  };

  const goForward = () => {
    if (activeTab.historyIndex >= activeTab.history.length - 1) return;
    const nextIdx = activeTab.historyIndex + 1;
    setTabs((prev) =>
      prev.map((t) => (t.id === activeTab.id ? { ...t, historyIndex: nextIdx } : t))
    );
    setAddressInput(activeTab.history[nextIdx]);
  };

  const addTab = () => {
    const newTab: BrowserTab = {
      id: `t-${Date.now()}`,
      history: ['city-weather.gov'],
      historyIndex: 0,
    };
    setTabs((prev) => [...prev, newTab]);
    setActiveTabId(newTab.id);
    setAddressInput('city-weather.gov');
    setGlobalHistory((prev) => ['city-weather.gov', ...prev.slice(0, 11)]);
    setOpenedNewTab(true);
    setVisitedSecond(true);
    notify('Opened a new tab!');
  };

  const closeTab = (id: string) => {
    if (tabs.length === 1) {
      notify('Keep at least one tab open—or open a second tab to practice closing.');
      return;
    }
    const target = tabs.find((t) => t.id === id);
    if (!target) return;
    const remaining = tabs.filter((t) => t.id !== id);
    setClosedTabs((prev) => [target, ...prev]);
    setTabs(remaining);
    if (activeTabId === id) {
      const fallback = remaining[remaining.length - 1];
      setActiveTabId(fallback.id);
      setAddressInput(fallback.history[fallback.historyIndex]);
    }
    setDidClose(true);
    notify('Tab closed! Click “Reopen Tab” to bring it back.');
  };

  const reopenTab = () => {
    if (closedTabs.length === 0) return;
    const [restored, ...rest] = closedTabs;
    setClosedTabs(rest);
    setTabs((prev) => [...prev, restored]);
    setActiveTabId(restored.id);
    setAddressInput(restored.history[restored.historyIndex]);
    setDidReopen(true);
    notify('Reopened your last closed tab!');
    onComplete?.();
  };

  const toggleBookmark = () => {
    if (bookmarks.includes(currentUrl)) {
      setBookmarks((prev) => prev.filter((b) => b !== currentUrl));
      notify(`Removed ${currentUrl} from bookmarks.`);
    } else {
      setBookmarks((prev) => [...prev, currentUrl]);
      setDidBookmark(true);
      notify(`Bookmarked ${currentUrl}!`);
      onComplete?.();
    }
  };

  const tasks = [
    { done: visitedSecond, label: 'Visit a second website' },
    { done: openedNewTab, label: 'Open a new tab (+)' },
    { done: returnedBack, label: 'Use Back arrow (or switch back to first site)' },
    { done: didBookmark, label: 'Bookmark a website (star icon)' },
    { done: didClose, label: 'Close a tab (×)' },
    { done: didReopen, label: 'Reopen the closed tab' },
  ];

  const allTasksDone = tasks.every((t) => t.done);

  return (
    <div className="space-y-6 rounded-2xl border border-hairline bg-surface p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-xl font-semibold text-navy">
            {challengeMode ? 'Browser Navigation Challenge' : 'Simulated Browser Practice'}
          </h3>
          <p className="text-sm text-muted">
            Click links, switch tabs, bookmark sites, check History, and practice reopening closed tabs.
          </p>
        </div>
        {flashMsg && (
          <span className="rounded-lg bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
            {flashMsg}
          </span>
        )}
      </div>

      {/* Challenge Checklist */}
      {challengeMode && (
        <div className="rounded-xl bg-surface-subtle p-4">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm font-semibold text-navy">Navigation Tasks</p>
            {allTasksDone && (
              <span className="text-xs font-semibold text-success">
                All challenges complete!
              </span>
            )}
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {tasks.map((task) => (
              <div key={task.label} className="flex items-center gap-2 text-xs">
                {task.done ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                ) : (
                  <Circle className="h-4 w-4 shrink-0 text-muted/60" aria-hidden="true" />
                )}
                <span className={task.done ? 'font-medium text-success' : 'text-ink'}>
                  {task.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Simulated Browser Window */}
      <div className="overflow-hidden rounded-xl border border-hairline bg-canvas shadow-xs">
        {/* Tab Bar */}
        <div className="flex items-center gap-1 overflow-x-auto bg-surface-subtle px-2 pt-2">
          {tabs.map((tab) => {
            const tabSite = DEMO_SITES[tab.history[tab.historyIndex]];
            const active = tab.id === activeTab.id;
            return (
              <div
                key={tab.id}
                className={`flex items-center gap-2 rounded-t-lg border border-b-0 px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-hairline bg-surface text-navy'
                    : 'border-transparent bg-transparent text-muted hover:bg-surface/60'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    setActiveTabId(tab.id);
                    setAddressInput(tab.history[tab.historyIndex]);
                    setReturnedBack(true);
                  }}
                  className="max-w-[130px] truncate cursor-pointer"
                >
                  {tabSite?.title ?? tab.history[tab.historyIndex]}
                </button>
                <button
                  type="button"
                  onClick={() => closeTab(tab.id)}
                  aria-label="Close tab"
                  className="rounded p-0.5 text-muted hover:bg-surface-subtle hover:text-navy cursor-pointer"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            );
          })}
          <button
            type="button"
            onClick={addTab}
            aria-label="Open new tab"
            className="mb-1 inline-flex h-7 w-7 items-center justify-center rounded-md text-navy hover:bg-surface cursor-pointer shrink-0"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-2 border-b border-hairline bg-surface px-3 py-2">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={goBack}
              disabled={activeTab.historyIndex === 0}
              aria-label="Back"
              className="rounded-md p-1.5 text-navy hover:bg-surface-subtle disabled:opacity-35 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goForward}
              disabled={activeTab.historyIndex >= activeTab.history.length - 1}
              aria-label="Forward"
              className="rounded-md p-1.5 text-navy hover:bg-surface-subtle disabled:opacity-35 cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => notify('Page refreshed with latest copy!')}
              aria-label="Refresh"
              className="rounded-md p-1.5 text-navy hover:bg-surface-subtle cursor-pointer"
            >
              <RotateCw className="h-4 w-4" />
            </button>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              navigateTab(addressInput);
            }}
            className="flex min-w-[180px] flex-1 items-center rounded-lg border border-hairline bg-canvas px-3 py-1"
          >
            <input
              type="text"
              value={addressInput}
              onChange={(e) => setAddressInput(e.target.value)}
              aria-label="Simulated address bar"
              className="w-full bg-transparent font-mono text-xs text-navy outline-none"
            />
          </form>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleBookmark}
              aria-label="Bookmark current page"
              className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium cursor-pointer ${
                bookmarks.includes(currentUrl)
                  ? 'border-warm/40 bg-warm-soft text-warm'
                  : 'border-hairline text-navy hover:bg-surface-subtle'
              }`}
            >
              <Star className="h-3.5 w-3.5" aria-hidden="true" />
              {bookmarks.includes(currentUrl) ? 'Saved' : 'Bookmark'}
            </button>
            <button
              type="button"
              onClick={reopenTab}
              disabled={closedTabs.length === 0}
              className="inline-flex items-center gap-1 rounded-md border border-hairline px-2.5 py-1 text-xs font-medium text-navy hover:bg-surface-subtle disabled:opacity-40 cursor-pointer"
            >
              <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
              Reopen Tab
            </button>
            <button
              type="button"
              onClick={() => setShowHistory((s) => !s)}
              className="inline-flex items-center gap-1 rounded-md border border-hairline px-2.5 py-1 text-xs font-medium text-navy hover:bg-surface-subtle cursor-pointer"
            >
              <History className="h-3.5 w-3.5" aria-hidden="true" />
              History
            </button>
          </div>
        </div>

        {/* Bookmarks bar */}
        {bookmarks.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 border-b border-hairline bg-surface-subtle/60 px-3 py-1.5 text-xs">
            <span className="font-medium text-muted">Bookmarks:</span>
            {bookmarks.map((bm) => (
              <button
                key={bm}
                type="button"
                onClick={() => navigateTab(bm)}
                className="rounded px-2 py-0.5 font-medium text-accent hover:bg-surface cursor-pointer"
              >
                {DEMO_SITES[bm]?.title ?? bm}
              </button>
            ))}
          </div>
        )}

        {/* Viewport */}
        <div className="min-h-[170px] bg-surface p-5">
          {showHistory ? (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-navy">Recently Visited History</h4>
                <button
                  type="button"
                  onClick={() => setShowHistory(false)}
                  className="text-xs font-medium text-accent hover:underline cursor-pointer"
                >
                  Close History
                </button>
              </div>
              <ul className="divide-y divide-hairline">
                {globalHistory.map((h, i) => (
                  <li key={`${h}-${i}`}>
                    <button
                      type="button"
                      onClick={() => navigateTab(h)}
                      className="flex w-full items-center justify-between py-2 text-left text-sm hover:text-accent cursor-pointer"
                    >
                      <span className="font-medium text-navy">{DEMO_SITES[h]?.title ?? h}</span>
                      <span className="font-mono text-xs text-muted">{h}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="space-y-3">
              <h4 className="font-display text-2xl font-semibold text-navy">{site.title}</h4>
              <p className="max-w-xl text-sm text-ink">{site.summary}</p>
              <div className="pt-2">
                <p className="mb-2 text-xs font-medium text-muted">
                  Try clicking a link to visit another site:
                </p>
                <div className="flex flex-wrap gap-2">
                  {site.links.map((lk) => (
                    <button
                      key={lk}
                      type="button"
                      onClick={() => navigateTab(lk)}
                      className="text-sm font-medium text-accent underline underline-offset-4 hover:text-navy cursor-pointer"
                    >
                      {DEMO_SITES[lk]?.title ?? lk}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Keyboard shortcuts reference */}
      <div className="space-y-3 border-t border-hairline pt-4">
        <h4 className="font-display text-lg font-semibold text-navy">
          Everyday Keyboard Shortcuts
        </h4>
        <div className="overflow-x-auto rounded-xl border border-hairline">
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead className="bg-surface-subtle text-navy">
              <tr>
                <th className="px-4 py-2 font-semibold">Action</th>
                <th className="px-4 py-2 font-semibold">Windows / Chromebook</th>
                <th className="px-4 py-2 font-semibold">Mac</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {SHORTCUTS.map((sc) => (
                <tr key={sc.action}>
                  <td className="px-4 py-2 text-ink">{sc.action}</td>
                  <td className="px-4 py-2 font-mono text-xs text-navy">{sc.win}</td>
                  <td className="px-4 py-2 font-mono text-xs text-navy">{sc.mac}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
