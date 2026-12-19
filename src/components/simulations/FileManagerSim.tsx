import { useState } from 'react';
import { Folder, FileText, Image, Download, Paperclip, CheckCircle2, Circle } from 'lucide-react';

interface SimProps {
  onComplete?: () => void;
}

type FolderName = 'Downloads' | 'Documents' | 'Pictures';

export function FileManagerSim({ onComplete }: SimProps) {
  const [downloaded, setDownloaded] = useState(false);
  const [activeFolder, setActiveFolder] = useState<FolderName>('Documents');
  const [openedPdf, setOpenedPdf] = useState(false);
  const [extGuess, setExtGuess] = useState<string>('');
  const [attached, setAttached] = useState(false);

  const folders: Record<FolderName, Array<{ name: string; type: 'pdf' | 'doc' | 'img'; size: string }>> = {
    Downloads: downloaded
      ? [
          { name: 'Library_Card_Guide.pdf', type: 'pdf', size: '420 KB' },
          { name: 'Concert_Ticket_Sample.pdf', type: 'pdf', size: '180 KB' },
        ]
      : [{ name: 'Concert_Ticket_Sample.pdf', type: 'pdf', size: '180 KB' }],
    Documents: [
      { name: 'Grocery_List.docx', type: 'doc', size: '42 KB' },
      { name: 'Travel_Checklist.docx', type: 'doc', size: '85 KB' },
    ],
    Pictures: [
      { name: 'Sunset_Lake.jpg', type: 'img', size: '2.1 MB' },
      { name: 'Kitchen_Remodel.png', type: 'img', size: '1.4 MB' },
    ],
  };

  const steps = [
    { done: downloaded, label: 'Download Library_Card_Guide.pdf' },
    { done: downloaded && activeFolder === 'Downloads' || openedPdf, label: 'Open the Downloads folder' },
    { done: openedPdf, label: 'Click the PDF to preview it' },
    { done: extGuess === '.PDF', label: 'Identify its file extension' },
    { done: attached, label: 'Attach it to the simulated email' },
  ];

  const handleAttach = () => {
    setAttached(true);
    onComplete?.();
  };

  return (
    <div className="space-y-6 rounded-2xl border border-hairline bg-surface p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-xl font-semibold text-navy">
            Simulated Computer File Manager
          </h3>
          <p className="text-sm text-muted">
            Practice finding a downloaded file—just like on a real Windows PC or Mac.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setDownloaded(true)}
          disabled={downloaded}
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover disabled:bg-success disabled:opacity-90 cursor-pointer"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          {downloaded ? 'Downloaded!' : '1. Download Library_Card_Guide.pdf'}
        </button>
      </div>

      {/* Checklist */}
      <div className="grid gap-2 rounded-xl bg-surface-subtle p-4 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((s) => (
          <div key={s.label} className="flex items-center gap-2 text-xs">
            {s.done ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-success" aria-hidden="true" />
            ) : (
              <Circle className="h-4 w-4 shrink-0 text-muted/60" aria-hidden="true" />
            )}
            <span className={s.done ? 'font-medium text-success' : 'text-ink'}>{s.label}</span>
          </div>
        ))}
      </div>

      {/* File Explorer Window */}
      <div className="grid gap-4 rounded-xl border border-hairline bg-canvas p-4 md:grid-cols-12">
        <div className="flex gap-2 overflow-x-auto md:col-span-4 md:flex-col">
          {(['Downloads', 'Documents', 'Pictures'] as FolderName[]).map((fname) => (
            <button
              key={fname}
              type="button"
              onClick={() => setActiveFolder(fname)}
              className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                activeFolder === fname
                  ? 'bg-accent-soft text-accent'
                  : 'text-ink hover:bg-surface'
              }`}
            >
              <Folder className="h-4 w-4" aria-hidden="true" />
              {fname}
              {fname === 'Downloads' && downloaded && (
                <span className="ml-auto text-xs font-semibold text-success">New</span>
              )}
            </button>
          ))}
        </div>

        <div className="space-y-2 md:col-span-8">
          <p className="text-xs font-medium text-muted">Viewing folder: {activeFolder}</p>
          <div className="divide-y divide-hairline overflow-hidden rounded-lg border border-hairline bg-surface">
            {folders[activeFolder].map((file) => {
              const Icon = file.type === 'img' ? Image : FileText;
              const isTarget = file.name === 'Library_Card_Guide.pdf';
              return (
                <button
                  key={file.name}
                  type="button"
                  onClick={() => {
                    if (isTarget) setOpenedPdf(true);
                  }}
                  className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm transition-colors cursor-pointer ${
                    isTarget ? 'hover:bg-accent-soft' : 'hover:bg-surface-subtle'
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5 font-medium text-navy">
                    <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                    {file.name}
                  </span>
                  <span className="font-mono text-xs text-muted">{file.size}</span>
                </button>
              );
            })}
          </div>

          {openedPdf && (
            <div className="space-y-3 rounded-lg border border-hairline bg-surface p-4 text-sm">
              <p className="font-semibold text-navy">
                Preview: Library_Card_Guide.pdf
              </p>
              <p className="text-xs text-ink">
                “Bring a photo ID and local address to pick up your free Oakwood Library card and
                borrow e-books from home.”
              </p>

              <div className="flex flex-wrap items-center gap-2 border-t border-hairline pt-3">
                <span className="text-xs font-medium text-muted">
                  What is this file’s extension?
                </span>
                {['.JPG', '.PDF', '.MP4', '.DOCX'].map((ext) => (
                  <button
                    key={ext}
                    type="button"
                    onClick={() => setExtGuess(ext)}
                    className={`rounded-md border px-2.5 py-1 font-mono text-xs font-medium cursor-pointer ${
                      extGuess === ext
                        ? ext === '.PDF'
                          ? 'border-success bg-success text-white'
                          : 'border-danger bg-danger text-white'
                        : 'border-hairline bg-canvas text-navy hover:bg-surface-subtle'
                    }`}
                  >
                    {ext}
                  </button>
                ))}
              </div>
              {extGuess === '.PDF' && (
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <span className="text-xs font-medium text-success">
                    Correct! PDF files preserve exact layout across every device.
                  </span>
                  <button
                    type="button"
                    onClick={handleAttach}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-medium text-white hover:bg-accent-hover cursor-pointer"
                  >
                    <Paperclip className="h-3.5 w-3.5" aria-hidden="true" />
                    {attached ? 'Attached to Fictional Email!' : 'Attach to Fictional Email'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
