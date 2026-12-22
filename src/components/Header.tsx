import {
  Globe,
  Zap,
  Scale,
  ShieldCheck,
  Compass,
  Users,
  GraduationCap,
  HeartHandshake,
  Orbit,
} from 'lucide-react';
import { SUBJECTS, type SubjectId, type SubjectMeta } from '../data/earthSpaceData';

interface HeaderProps {
  activeSubject: SubjectMeta;
  onSelectSubject: (id: SubjectId) => void;
  onStartUnitOne: () => void;
}

const SUBJECT_ICON_MAP: Record<SubjectId, typeof Globe> = {
  'earth-space': Globe,
  physics: Zap,
  'civic-duty': Scale,
  'anti-corruption': ShieldCheck,
  guidance: Compass,
  'community-service': Users,
  'academic-clubs': GraduationCap,
  'public-service': HeartHandshake,
};

export function Header({
  activeSubject,
  onSelectSubject,
  onStartUnitOne,
}: HeaderProps) {
  const isEarthSpace = activeSubject.id === 'earth-space';

  return (
    <header className="relative md:sticky md:top-0 z-30 bg-surface border-b border-outline-variant">
      {/* Primary Row: Brand — Nav Links — Primary CTA */}
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between gap-6">
        <button
          type="button"
          onClick={() => {
            onSelectSubject('earth-space');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2.5 text-on-surface cursor-pointer shrink-0 text-left"
        >
          <span
            className={`inline-flex items-center justify-center w-9 h-9 rounded-lg text-on-primary shrink-0 ${activeSubject.accentBgClass}`}
          >
            <Orbit className="w-5 h-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col">
            <span className="font-headline text-lg font-bold text-on-surface leading-none whitespace-nowrap">
              {activeSubject.brandTitle}
            </span>
            <span
              className={`font-label text-xs font-medium mt-0.5 whitespace-nowrap ${activeSubject.accentTextClass}`}
            >
              {activeSubject.brandSubtitle}
            </span>
          </span>
        </button>

        {isEarthSpace ? (
          <nav
            aria-label="เมนูลัดบทเรียน"
            className="hidden lg:flex items-center gap-6"
          >
            <a
              href="#simulator-lab"
              className="font-label text-sm font-medium text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap shrink-0"
            >
              ภาพจำลองอวกาศ
            </a>
            <a
              href="#cosmic-timeline"
              className="font-label text-sm font-medium text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap shrink-0"
            >
              เส้นเวลาเอกภพ
            </a>
            <a
              href="#syllabus"
              className="font-label text-sm font-medium text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap shrink-0"
            >
              บทเรียน (4)
            </a>
          </nav>
        ) : (
          <div className="hidden lg:flex items-center gap-6">
            <button
              type="button"
              onClick={() => onSelectSubject('earth-space')}
              className="font-label text-sm font-medium text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              กลับหน้าโลกและอวกาศ ม.6
            </button>
          </div>
        )}

        <div className="flex items-center gap-3 shrink-0">
          {isEarthSpace ? (
            <button
              type="button"
              onClick={onStartUnitOne}
              className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-primary text-on-primary hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors font-label text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              เริ่มเรียนบทที่ 1
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onSelectSubject('earth-space')}
              className={`inline-flex items-center justify-center px-4 py-2 rounded-lg text-on-primary transition-colors font-label text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer ${activeSubject.accentBgClass} ${activeSubject.accentHoverBgClass}`}
            >
              เปิดดาราวิทย์ ม.6
            </button>
          )}
        </div>
      </div>

      {/* Dedicated Subject Switcher Row */}
      <div className="border-t border-outline-variant/70 bg-surface-container-low/80">
        <div className="max-w-7xl mx-auto px-6 py-2">
          <nav
            aria-label="สลับรายวิชา"
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar"
          >
            {SUBJECTS.map((subject) => {
              const Icon = SUBJECT_ICON_MAP[subject.id];
              const isActive = subject.id === activeSubject.id;
              return (
                <button
                  key={subject.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => {
                    onSelectSubject(subject.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-label text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? `${subject.accentBgClass} text-on-primary`
                      : `text-on-surface-variant hover:bg-surface-container hover:text-on-surface`
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{subject.shortLabel}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
