import { useState } from 'react';
import { Smartphone, Cloud, Laptop, UploadCloud, DownloadCloud, AlertTriangle, CheckCircle2, RotateCcw } from 'lucide-react';

interface SimProps {
  onComplete?: () => void;
}

export function CloudStorageSim({ onComplete }: SimProps) {
  const [inCloud, setInCloud] = useState(false);
  const [onLaptop, setOnLaptop] = useState(false);
  const [phoneLost, setPhoneLost] = useState(false);
  const [status, setStatus] = useState(
    'Right now, “Family_Picnic.jpg” lives ONLY inside the smartphone’s local storage.'
  );

  const uploadToCloud = () => {
    setInCloud(true);
    setStatus(
      'Uploaded! A safe backup copy now sits in cloud storage (servers in a secure data center). Your phone keeps its copy too.'
    );
    onComplete?.();
  };

  const openOnLaptop = () => {
    if (!inCloud) {
      setStatus(
        'Not yet! Because the photo is only on the phone, the laptop cannot see it. Upload it to the cloud first.'
      );
      return;
    }
    setOnLaptop(true);
    setStatus(
      'Success! You signed into your account on your laptop and opened “Family_Picnic.jpg” straight from the cloud.'
    );
    onComplete?.();
  };

  const toggleLostPhone = () => {
    const nextLost = !phoneLost;
    setPhoneLost(nextLost);
    if (nextLost) {
      setStatus(
        inCloud
          ? 'Oh no, the phone is lost—but because you uploaded to the cloud, your photo is completely safe and still viewable on your laptop!'
          : 'Oh no, the phone is lost! Because the photo was only saved locally on the phone with no cloud backup, it would be lost along with the device.'
      );
      onComplete?.();
    } else {
      setStatus('Phone restored! Reset anytime to try again.');
    }
  };

  const reset = () => {
    setInCloud(false);
    setOnLaptop(false);
    setPhoneLost(false);
    setStatus('Right now, “Family_Picnic.jpg” lives ONLY inside the smartphone’s local storage.');
  };

  return (
    <div className="space-y-6 rounded-2xl border border-hairline bg-surface p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-xl font-semibold text-navy">
            Interactive Cloud Storage Sync Demo
          </h3>
          <p className="text-sm text-muted">
            Move the fictional photo from your phone into the cloud, open it on your laptop, and
            test what happens if the phone disappears.
          </p>
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-navy cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset
        </button>
      </div>

      {/* 3-Node Visual Diagram */}
      <div className="grid gap-4 rounded-xl bg-surface-subtle p-5 md:grid-cols-3">
        {/* Phone */}
        <div
          className={`flex flex-col items-center gap-2 rounded-xl border p-5 text-center transition-all ${
            phoneLost
              ? 'border-danger/50 bg-danger-soft/60 opacity-75'
              : 'border-hairline bg-surface'
          }`}
        >
          <Smartphone
            className={`h-9 w-9 ${phoneLost ? 'text-danger' : 'text-accent'}`}
            aria-hidden="true"
          />
          <p className="font-semibold text-navy">Your Smartphone</p>
          {phoneLost ? (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-danger">
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" /> Lost or broken
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-success">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> Family_Picnic.jpg
            </span>
          )}
        </div>

        {/* Cloud */}
        <div
          className={`flex flex-col items-center gap-2 rounded-xl border p-5 text-center transition-all ${
            inCloud
              ? 'border-accent bg-accent-soft/80 ring-2 ring-accent/20'
              : 'border-dashed border-hairline bg-surface/60'
          }`}
        >
          <Cloud
            className={`h-9 w-9 ${inCloud ? 'text-accent' : 'text-muted/60'}`}
            aria-hidden="true"
          />
          <p className="font-semibold text-navy">Cloud Storage</p>
          {inCloud ? (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-success">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> Family_Picnic.jpg backed up
            </span>
          ) : (
            <span className="text-xs text-muted">Empty — waiting for backup</span>
          )}
        </div>

        {/* Laptop */}
        <div
          className={`flex flex-col items-center gap-2 rounded-xl border p-5 text-center transition-all ${
            onLaptop
              ? 'border-success/50 bg-success-soft/50'
              : 'border-hairline bg-surface'
          }`}
        >
          <Laptop
            className={`h-9 w-9 ${onLaptop ? 'text-success' : 'text-navy/70'}`}
            aria-hidden="true"
          />
          <p className="font-semibold text-navy">Your Laptop</p>
          {onLaptop ? (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-success">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> Family_Picnic.jpg synced!
            </span>
          ) : (
            <span className="text-xs text-muted">File not opened here yet</span>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={uploadToCloud}
          disabled={inCloud || phoneLost}
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white hover:bg-accent-hover disabled:opacity-45 cursor-pointer"
        >
          <UploadCloud className="h-4 w-4" aria-hidden="true" />
          1. Back Up Photo to Cloud
        </button>
        <button
          type="button"
          onClick={openOnLaptop}
          className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-surface px-4 py-2.5 text-sm font-medium text-navy hover:bg-surface-subtle cursor-pointer"
        >
          <DownloadCloud className="h-4 w-4" aria-hidden="true" />
          2. Open Photo on Laptop
        </button>
        <button
          type="button"
          onClick={toggleLostPhone}
          className="inline-flex items-center gap-2 rounded-lg border border-danger/40 bg-danger-soft/60 px-4 py-2.5 text-sm font-medium text-danger hover:bg-danger-soft cursor-pointer"
        >
          <AlertTriangle className="h-4 w-4" aria-hidden="true" />
          {phoneLost ? 'Restore Phone' : '3. Test: What If Phone Is Lost?'}
        </button>
      </div>

      <p className="rounded-xl bg-canvas border border-hairline p-4 text-sm text-ink">
        {status}
      </p>
    </div>
  );
}
