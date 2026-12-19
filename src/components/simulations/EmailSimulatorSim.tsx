import { useState } from 'react';
import {
  Inbox,
  Send,
  FileEdit,
  Paperclip,
  Reply,
  ReplyAll,
  AlertTriangle,
  CheckCircle2,
  Plus,
} from 'lucide-react';

interface SimProps {
  onComplete?: () => void;
}

interface SimEmail {
  id: string;
  folder: 'inbox' | 'sent' | 'drafts';
  from: string;
  to: string;
  cc?: string;
  subject: string;
  body: string;
  date: string;
  attachment?: string;
  suspicious?: boolean;
  suspiciousReason?: string;
}

const INITIAL_EMAILS: SimEmail[] = [
  {
    id: 'e1',
    folder: 'inbox',
    from: 'library-updates@oakwoodlibrary.org',
    to: 'you@example.com',
    cc: 'bookclub@oakwoodlibrary.org',
    subject: 'Saturday Book Club Meeting Reminder',
    body: 'Hello everyone,\n\nJust a friendly reminder that our reading group meets this Saturday at 10:00 AM in Room B. I attached the printable discussion questions for anyone who wants to glance ahead.\n\nWarmly,\nElena',
    date: '10:14 AM',
    attachment: 'Discussion_Questions.pdf',
  },
  {
    id: 'e2',
    folder: 'inbox',
    from: 'alerts@shipping-verify-urgent99.net',
    to: 'you@example.com',
    subject: 'URGENT: Package Frozen — Confirm Card Now!',
    body: 'Dear Customer,\n\nYour parcel cannot move forward. Pay a $2.95 release fee within 4 hours or it will be returned immediately. Click the link below to verify your bank card.\n\n[http://shipping-verify-urgent99.net/pay]',
    date: 'Yesterday',
    suspicious: true,
    suspiciousReason:
      'Urgent 4-hour threat, generic greeting ("Dear Customer"), unexpected small fee, and an unofficial sender domain.',
  },
  {
    id: 'e3',
    folder: 'drafts',
    from: 'you@example.com',
    to: 'marcus.chen@example.com',
    subject: 'Thanks for dinner!',
    body: 'Hi Marcus,\n\nIt was so nice catching up last night—could you share that soup recipe when you get a chance?',
    date: 'Saved Draft',
  },
];

export function EmailSimulatorSim({ onComplete }: SimProps) {
  const [emails, setEmails] = useState<SimEmail[]>(INITIAL_EMAILS);
  const [folder, setFolder] = useState<'inbox' | 'sent' | 'drafts' | 'compose'>('inbox');
  const [selectedId, setSelectedId] = useState<string>('e1');

  // Compose state
  const [to, setTo] = useState('');
  const [cc, setCc] = useState('');
  const [bcc, setBcc] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [attachedFile, setAttachedFile] = useState<string | null>(null);
  const [notice, setNotice] = useState<string>('');
  const [openedAttachment, setOpenedAttachment] = useState<string | null>(null);

  const visibleEmails = emails.filter((m) => m.folder === folder);
  const selectedEmail = emails.find((m) => m.id === selectedId);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!to.trim() || !subject.trim()) {
      setNotice('Please fill in both the To address and a Subject line before sending.');
      return;
    }
    const newMsg: SimEmail = {
      id: `sent-${Date.now()}`,
      folder: 'sent',
      from: 'you@example.com',
      to: to.trim(),
      cc: cc.trim() || undefined,
      subject: subject.trim(),
      body: body.trim() || '(No message text)',
      date: 'Just now',
      attachment: attachedFile ?? undefined,
    };
    setEmails((prev) => [newMsg, ...prev]);
    setTo('');
    setCc('');
    setBcc('');
    setSubject('');
    setBody('');
    setAttachedFile(null);
    setFolder('sent');
    setSelectedId(newMsg.id);
    setNotice('Message placed in your fictional Sent folder! No real email was sent.');
    onComplete?.();
  };

  return (
    <div className="space-y-4 rounded-2xl border border-hairline bg-surface p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
        <div>
          <h3 className="font-display text-xl font-semibold text-navy">
            Fictional Email Simulator
          </h3>
          <p className="text-xs text-muted">
            Practice reading, attaching files, comparing Reply vs. Reply All, and spotting phishing.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setFolder('compose');
            setNotice('');
          }}
          className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover cursor-pointer"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Compose
        </button>
      </div>

      {notice && (
        <div className="rounded-lg bg-accent-soft px-4 py-2.5 text-sm font-medium text-navy">
          {notice}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-12">
        {/* Sidebar folders */}
        <div className="flex gap-2 overflow-x-auto md:col-span-3 md:flex-col md:overflow-visible">
          {(
            [
              { id: 'inbox', label: 'Inbox', Icon: Inbox },
              { id: 'sent', label: 'Sent', Icon: Send },
              { id: 'drafts', label: 'Drafts', Icon: FileEdit },
            ] as const
          ).map(({ id, label, Icon }) => {
            const count = emails.filter((m) => m.folder === id).length;
            const active = folder === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setFolder(id);
                  const first = emails.find((m) => m.folder === id);
                  if (first) setSelectedId(first.id);
                  setOpenedAttachment(null);
                }}
                className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-accent-soft text-accent'
                    : 'text-ink hover:bg-surface-subtle'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {label}
                </span>
                <span className="ml-2 text-xs tabular-nums text-muted">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Main view */}
        <div className="md:col-span-9">
          {folder === 'compose' ? (
            <form onSubmit={handleSend} className="space-y-3 rounded-xl border border-hairline bg-canvas p-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="em-to" className="mb-1 block text-xs font-medium text-navy">
                    To
                  </label>
                  <input
                    id="em-to"
                    type="text"
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    placeholder="friend@example.com"
                    className="w-full rounded-lg border border-hairline bg-surface px-3 py-2 text-sm text-navy"
                  />
                </div>
                <div>
                  <label htmlFor="em-subj" className="mb-1 block text-xs font-medium text-navy">
                    Subject
                  </label>
                  <input
                    id="em-subj"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g., Recipe idea for Sunday"
                    className="w-full rounded-lg border border-hairline bg-surface px-3 py-2 text-sm text-navy"
                  />
                </div>
                <div>
                  <label htmlFor="em-cc" className="mb-1 block text-xs font-medium text-navy">
                    CC (visible to everyone)
                  </label>
                  <input
                    id="em-cc"
                    type="text"
                    value={cc}
                    onChange={(e) => setCc(e.target.value)}
                    placeholder="Optional"
                    className="w-full rounded-lg border border-hairline bg-surface px-3 py-2 text-sm text-navy"
                  />
                </div>
                <div>
                  <label htmlFor="em-bcc" className="mb-1 block text-xs font-medium text-navy">
                    BCC (hidden from others)
                  </label>
                  <input
                    id="em-bcc"
                    type="text"
                    value={bcc}
                    onChange={(e) => setBcc(e.target.value)}
                    placeholder="Optional — keeps addresses private"
                    className="w-full rounded-lg border border-hairline bg-surface px-3 py-2 text-sm text-navy"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="em-body" className="mb-1 block text-xs font-medium text-navy">
                  Message
                </label>
                <textarea
                  id="em-body"
                  rows={4}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder="Write a short fictional note..."
                  className="w-full rounded-lg border border-hairline bg-surface px-3 py-2 text-sm text-navy"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setAttachedFile(attachedFile ? null : 'Garden_Photo_Sample.jpg')
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-hairline bg-surface px-3 py-2 text-xs font-medium text-navy hover:bg-surface-subtle cursor-pointer"
                >
                  <Paperclip className="h-3.5 w-3.5" aria-hidden="true" />
                  {attachedFile ? `Remove ${attachedFile}` : 'Attach sample file'}
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2 text-sm font-medium text-white hover:bg-accent-hover cursor-pointer"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Send Fictional Email
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-3">
              {visibleEmails.length === 0 ? (
                <div className="rounded-xl border border-dashed border-hairline p-8 text-center text-sm text-muted">
                  No messages in this folder yet. Try clicking Compose to send a practice email!
                </div>
              ) : (
                <>
                  <div className="divide-y divide-hairline overflow-hidden rounded-xl border border-hairline">
                    {visibleEmails.map((mail) => (
                      <button
                        key={mail.id}
                        type="button"
                        onClick={() => {
                          setSelectedId(mail.id);
                          setOpenedAttachment(null);
                        }}
                        className={`flex w-full items-center justify-between gap-4 px-4 py-3 text-left transition-colors cursor-pointer ${
                          selectedId === mail.id
                            ? 'bg-accent-soft/70'
                            : 'bg-surface hover:bg-surface-subtle'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-navy">
                            {mail.subject}
                          </p>
                          <p className="truncate text-xs text-muted">
                            {folder === 'sent' ? `To: ${mail.to}` : `From: ${mail.from}`}
                          </p>
                        </div>
                        <span className="text-xs text-muted whitespace-nowrap shrink-0">
                          {mail.date}
                        </span>
                      </button>
                    ))}
                  </div>

                  {selectedEmail && selectedEmail.folder === folder && (
                    <div className="space-y-4 rounded-xl border border-hairline bg-canvas p-5">
                      <div className="space-y-1 border-b border-hairline pb-3">
                        <h4 className="font-display text-lg font-semibold text-navy">
                          {selectedEmail.subject}
                        </h4>
                        <p className="text-xs text-muted">
                          <strong className="text-navy">Sender:</strong>{' '}
                          <span className="font-mono">{selectedEmail.from}</span>
                        </p>
                        <p className="text-xs text-muted">
                          <strong className="text-navy">To:</strong> {selectedEmail.to}
                          {selectedEmail.cc ? ` · CC: ${selectedEmail.cc}` : ''}
                        </p>
                      </div>

                      <p className="whitespace-pre-line text-sm text-ink">
                        {selectedEmail.body}
                      </p>

                      {selectedEmail.attachment && (
                        <div>
                          <button
                            type="button"
                            onClick={() => setOpenedAttachment(selectedEmail.attachment ?? null)}
                            className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-surface px-3 py-2 text-xs font-medium text-accent hover:bg-accent-soft cursor-pointer"
                          >
                            <Paperclip className="h-3.5 w-3.5" aria-hidden="true" />
                            {selectedEmail.attachment} (Click to preview)
                          </button>
                          {openedAttachment && (
                            <p className="mt-2 rounded-lg bg-surface p-3 text-xs text-ink">
                              Previewing fictional attachment <strong>{openedAttachment}</strong>:
                              “1. Which chapter surprised you most? 2. Would you recommend this book
                              to a friend?”
                            </p>
                          )}
                        </div>
                      )}

                      {selectedEmail.folder === 'inbox' && (
                        <div className="flex flex-wrap gap-2 border-t border-hairline pt-3">
                          <button
                            type="button"
                            onClick={() =>
                              setNotice(
                                `Reply sends your answer ONLY to ${selectedEmail.from}.`
                              )
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg border border-hairline bg-surface px-3 py-1.5 text-xs font-medium text-navy hover:bg-surface-subtle cursor-pointer"
                          >
                            <Reply className="h-3.5 w-3.5" aria-hidden="true" />
                            Reply
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setNotice(
                                selectedEmail.cc
                                  ? `Reply All sends your message to BOTH ${selectedEmail.from} AND ${selectedEmail.cc}.`
                                  : 'There is only one person on this email, so Reply All works like Reply.'
                              )
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg border border-hairline bg-surface px-3 py-1.5 text-xs font-medium text-navy hover:bg-surface-subtle cursor-pointer"
                          >
                            <ReplyAll className="h-3.5 w-3.5" aria-hidden="true" />
                            Reply All
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setNotice(
                                selectedEmail.suspicious
                                  ? `Spot on! ${selectedEmail.suspiciousReason}`
                                  : 'This email looks legitimate: the sender matches the library domain, tone is calm, and no personal card data is requested.'
                              );
                              onComplete?.();
                            }}
                            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium cursor-pointer ${
                              selectedEmail.suspicious
                                ? 'bg-danger-soft text-danger hover:opacity-90'
                                : 'bg-success-soft text-success hover:opacity-90'
                            }`}
                          >
                            {selectedEmail.suspicious ? (
                              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                            Check If Suspicious
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
