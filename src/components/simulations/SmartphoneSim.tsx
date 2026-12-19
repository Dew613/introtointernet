import { useState } from 'react';
import { Wifi, WifiOff, Signal, BatteryFull, Camera, Mic, MapPin } from 'lucide-react';

interface SimProps {
  onComplete?: () => void;
}

export function SmartphoneSim({ onComplete }: SimProps) {
  const [wifiOn, setWifiOn] = useState(true);
  const [cellOn, setCellOn] = useState(true);
  const [netGen, setNetGen] = useState<'4G' | '5G'>('5G');

  const [perms, setPerms] = useState({
    camera: false,
    mic: false,
    location: true,
  });

  const handleToggle = (kind: 'wifi' | 'cell') => {
    if (kind === 'wifi') setWifiOn((v) => !v);
    if (kind === 'cell') setCellOn((v) => !v);
    onComplete?.();
  };

  let statusTitle = 'No internet connection';
  let statusBody =
    'Both Wi-Fi and cellular data are switched off. You can still open saved photos or use SMS texting if you have phone signal, but websites and apps cannot refresh.';
  let statusTone = 'bg-danger-soft text-danger';

  if (wifiOn && cellOn) {
    statusTitle = 'Connected via Home Wi-Fi';
    statusBody =
      'Your phone prefers Wi-Fi when available so you save your monthly mobile data plan. Cellular remains ready as a backup if you leave the house.';
    statusTone = 'bg-success-soft text-success';
  } else if (wifiOn && !cellOn) {
    statusTitle = 'Connected via Wi-Fi only';
    statusBody =
      'Great for browsing, email, and video calls indoors without touching mobile data. If you walk out of router range, internet stops until Wi-Fi or data turns back on.';
    statusTone = 'bg-success-soft text-success';
  } else if (!wifiOn && cellOn) {
    statusTitle = `Connected via Cellular Data (${netGen})`;
    statusBody = `You are reaching the same internet through nearby cell towers using ${netGen}. Keep an eye on large video downloads if you have a limited monthly data plan.`;
    statusTone = 'bg-accent-soft text-accent';
  }

  return (
    <div className="grid gap-6 rounded-2xl border border-hairline bg-surface p-5 sm:p-7 lg:grid-cols-12">
      {/* Phone Frame */}
      <div className="flex justify-center lg:col-span-5">
        <div className="w-full max-w-[270px] rounded-[2rem] border-4 border-navy bg-canvas p-3 shadow-sm">
          {/* Status Bar */}
          <div className="flex items-center justify-between px-2 pb-3 text-xs font-semibold text-navy">
            <span className="tabular-nums">9:41</span>
            <div className="flex items-center gap-1.5">
              {wifiOn ? (
                <Wifi className="h-3.5 w-3.5 text-accent" aria-label="Wi-Fi on" />
              ) : (
                <WifiOff className="h-3.5 w-3.5 text-muted/50" aria-label="Wi-Fi off" />
              )}
              {cellOn ? (
                <span className="inline-flex items-center gap-0.5 text-[11px]">
                  <Signal className="h-3.5 w-3.5 text-navy" aria-hidden="true" />
                  {netGen}
                </span>
              ) : (
                <span className="text-[11px] text-muted/60">No data</span>
              )}
              <BatteryFull className="h-4 w-4 text-navy" aria-label="Battery full" />
            </div>
          </div>

          {/* Screen Content */}
          <div className="space-y-3 rounded-2xl border border-hairline bg-surface p-4">
            <div className={`rounded-xl p-3 text-xs font-semibold ${statusTone}`}>
              {statusTitle}
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() => handleToggle('wifi')}
                className={`flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                  wifiOn
                    ? 'border-accent bg-accent text-white'
                    : 'border-hairline bg-canvas text-navy'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <Wifi className="h-4 w-4" aria-hidden="true" />
                  Wi-Fi
                </span>
                <span className="text-xs">{wifiOn ? 'ON' : 'OFF'}</span>
              </button>

              <button
                type="button"
                onClick={() => handleToggle('cell')}
                className={`flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                  cellOn
                    ? 'border-navy bg-navy text-white'
                    : 'border-hairline bg-canvas text-navy'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <Signal className="h-4 w-4" aria-hidden="true" />
                  Cellular Data
                </span>
                <span className="text-xs">{cellOn ? 'ON' : 'OFF'}</span>
              </button>

              {cellOn && (
                <div className="flex items-center justify-between rounded-xl bg-surface-subtle px-3 py-2 text-xs">
                  <span className="font-medium text-muted">Network speed</span>
                  <div className="flex gap-1">
                    {(['4G', '5G'] as const).map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setNetGen(g)}
                        className={`rounded px-2 py-0.5 font-semibold cursor-pointer ${
                          netGen === g ? 'bg-surface text-accent shadow-xs' : 'text-muted'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Explanations & Permissions */}
      <div className="space-y-5 lg:col-span-7">
        <div>
          <h3 className="font-display text-xl font-semibold text-navy">
            Smartphone Connectivity Simulator
          </h3>
          <p className="mt-1 text-sm text-ink">{statusBody}</p>
        </div>

        <div className="space-y-3 border-t border-hairline pt-4">
          <h4 className="font-display text-base font-semibold text-navy">
            Practice Checking App Permissions (Example: Weather App)
          </h4>
          <p className="text-sm text-muted">
            Toggle each permission to see whether a simple weather app truly needs it.
          </p>

          <div className="space-y-2">
            {(
              [
                {
                  key: 'location',
                  label: 'Location (While Using App)',
                  Icon: MapPin,
                  adviceOn: 'Makes sense! A weather app uses your area to show your local forecast.',
                  adviceOff: 'Turning this off simply means you will type your city name manually.',
                },
                {
                  key: 'camera',
                  label: 'Camera',
                  Icon: Camera,
                  adviceOn: 'Usually unnecessary—only turn on if you plan to scan or share sky photos.',
                  adviceOff: 'Smart choice. Most weather apps work perfectly without camera access.',
                },
                {
                  key: 'mic',
                  label: 'Microphone',
                  Icon: Mic,
                  adviceOn: 'Usually unnecessary unless the app offers voice commands you actually use.',
                  adviceOff: 'Smart choice—keeps your microphone private until truly needed.',
                },
              ] as const
            ).map(({ key, label, Icon, adviceOn, adviceOff }) => {
              const enabled = perms[key];
              return (
                <div
                  key={key}
                  className="flex flex-col gap-1.5 rounded-xl border border-hairline bg-canvas p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-navy">
                      <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                      {label}
                    </span>
                    <button
                      type="button"
                      onClick={() => setPerms((prev) => ({ ...prev, [key]: !prev[key] }))}
                      className={`rounded-lg px-3 py-1 text-xs font-medium cursor-pointer ${
                        enabled
                          ? 'bg-accent text-white'
                          : 'bg-surface-subtle text-navy border border-hairline'
                      }`}
                    >
                      {enabled ? 'Allowed' : 'Denied'}
                    </button>
                  </div>
                  <p className="text-xs text-muted">{enabled ? adviceOn : adviceOff}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
