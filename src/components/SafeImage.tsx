import { useState } from 'react';
import { Globe, Cloud, ShieldCheck, Network } from 'lucide-react';
import { ILLUSTRATIONS } from '../utils/assets';

interface SafeImageProps {
  illustrationKey: keyof typeof ILLUSTRATIONS;
  alt: string;
  className?: string;
  aspectClass?: string;
}

const FALLBACK_META: Record<
  keyof typeof ILLUSTRATIONS,
  { label: string; Icon: typeof Globe }
> = {
  hero: { label: 'Connected devices across the global internet', Icon: Globe },
  undersea: { label: 'Undersea cables linking homes and servers', Icon: Network },
  cloud: { label: 'Devices syncing files through cloud storage', Icon: Cloud },
  safe: { label: 'Calm everyday browsing and online safety', Icon: ShieldCheck },
};

export function SafeImage({
  illustrationKey,
  alt,
  className = '',
  aspectClass = 'aspect-video',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const src = ILLUSTRATIONS[illustrationKey];
  const { label, Icon } = FALLBACK_META[illustrationKey];

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 rounded-xl border border-hairline bg-gradient-to-br from-accent-soft via-canvas to-surface-subtle p-6 text-center ${aspectClass} ${className}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-surface text-accent shadow-xs">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="max-w-xs text-sm font-medium text-navy">{label}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full rounded-xl object-cover ${aspectClass} ${className}`}
    />
  );
}
