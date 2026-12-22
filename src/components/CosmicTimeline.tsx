import { useState } from 'react';
import { COSMIC_TIMELINE_EPOCHS } from '../data/earthSpaceData';

interface CosmicTimelineProps {
  onOpenUnit: (unitId: string) => void;
}

export function CosmicTimeline({ onOpenUnit }: CosmicTimelineProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const currentEpoch = COSMIC_TIMELINE_EPOCHS[selectedIndex];

  return (
    <section
      id="cosmic-timeline"
      className="bg-surface-container-low border-b border-outline-variant py-10 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-2xl font-semibold text-on-surface">
              เส้นเวลาวิวัฒนาการเอกภพถึงยุคปัจจุบัน
            </h2>
            <p className="font-body text-[15px] text-on-surface-variant">
              คลิกแต่ละช่วงเวลาเพื่อดูลำดับเหตุการณ์สำคัญที่ออกสอบบ่อยในระดับ ม.6
            </p>
          </div>
          <span className="font-mono text-xs font-medium text-primary tabular-nums">
            t = 0 → 13.8 Gyr
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {COSMIC_TIMELINE_EPOCHS.map((epoch, idx) => {
            const isActive = idx === selectedIndex;
            const timeColor =
              epoch.tone === 'tertiary' ? 'text-tertiary' : 'text-primary';
            return (
              <button
                key={epoch.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedIndex(idx)}
                className={`text-left bg-surface-container-lowest rounded-xl p-4 flex flex-col gap-1.5 transition-colors cursor-pointer ${
                  isActive
                    ? 'border-2 border-primary shadow-sm'
                    : 'border border-outline-variant hover:bg-surface-container'
                }`}
              >
                <span className={`font-mono text-xs font-medium tabular-nums ${timeColor}`}>
                  {epoch.timeLabel}
                </span>
                <span className="font-headline text-lg font-semibold text-on-surface">
                  {epoch.title}
                </span>
                <span className="font-body text-[13px] text-on-surface-variant leading-relaxed">
                  {epoch.summary}
                </span>
              </button>
            );
          })}
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-body text-[15px] text-on-surface leading-relaxed">
            <strong
              className={`font-semibold ${
                currentEpoch.tone === 'tertiary' ? 'text-tertiary' : 'text-primary'
              }`}
            >
              จุดเน้นออกสอบ:
            </strong>{' '}
            {currentEpoch.examFocus}
          </p>
          <button
            type="button"
            onClick={() => onOpenUnit(currentEpoch.unitId)}
            className="shrink-0 font-label text-sm font-semibold text-primary hover:underline whitespace-nowrap cursor-pointer text-left sm:text-right"
          >
            {currentEpoch.unitCtaLabel}
          </button>
        </div>
      </div>
    </section>
  );
}
