import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowRight, BookOpen, ScatterChart, Zap } from 'lucide-react';
import { AstronomyLab, type SimulatorTab } from './components/AstronomyLab';
import { CosmicTimeline } from './components/CosmicTimeline';
import { Header } from './components/Header';
import { LessonModal } from './components/LessonModal';
import { OtherSubjectView } from './components/OtherSubjectView';
import { UnitCard } from './components/UnitCard';
import {
  EARTH_SPACE_UNITS,
  SUBJECTS,
  type LessonUnit,
  type SubjectId,
  type UnitCategory,
} from './data/earthSpaceData';

const FILTER_OPTIONS: { id: UnitCategory; label: string }[] = [
  { id: 'all', label: 'ทั้งหมด (4)' },
  { id: 'cosmos', label: 'เอกภพและดาวฤกษ์' },
  { id: 'solar', label: 'ระบบสุริยะ' },
  { id: 'tech', label: 'เทคโนโลยีอวกาศ' },
];

function readProgress(key: string): Record<string, boolean> {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeProgress(key: string, data: Record<string, boolean>) {
  try {
    window.localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

export default function App() {
  const [activeSubjectId, setActiveSubjectId] = useState<SubjectId>('earth-space');
  const [activeFilter, setActiveFilter] = useState<UnitCategory>('all');
  const [simulatorTab, setSimulatorTab] = useState<SimulatorTab>('kepler');
  const [eccentricity, setEccentricity] = useState(0.45);
  const [modalUnitId, setModalUnitId] = useState<string | null>(null);

  const [progressByKey, setProgressByKey] = useState<
    Record<string, Record<string, boolean>>
  >(() => {
    const initial: Record<string, Record<string, boolean>> = {};
    SUBJECTS.forEach((s) => {
      initial[s.progressStorageKey] = readProgress(s.progressStorageKey);
    });
    return initial;
  });

  useEffect(() => {
    document.title =
      activeSubjectId === 'earth-space'
        ? 'ดาราวิทย์ ม.6 — โลก ดาราศาสตร์ และอวกาศ Subject Hub'
        : `${SUBJECTS.find((s) => s.id === activeSubjectId)?.fullTitle ?? ''} — Subject Hub`;
  }, [activeSubjectId]);

  const activeSubject = useMemo(
    () => SUBJECTS.find((s) => s.id === activeSubjectId) ?? SUBJECTS[0],
    [activeSubjectId]
  );

  const earthProgress = progressByKey['darawit_earth_space_progress'] ?? {};
  const totalEarthTopics = 16;
  const completedEarthTopics = EARTH_SPACE_UNITS.reduce(
    (sum, unit) =>
      sum + unit.topics.filter((t) => earthProgress[t.id]).length,
    0
  );
  const earthProgressPct = Math.round(
    (completedEarthTopics / totalEarthTopics) * 100
  );

  const filteredUnits = useMemo(() => {
    if (activeFilter === 'all') return EARTH_SPACE_UNITS;
    return EARTH_SPACE_UNITS.filter((unit) => unit.category === activeFilter);
  }, [activeFilter]);

  const modalUnit = useMemo(
    () => EARTH_SPACE_UNITS.find((u) => u.id === modalUnitId) ?? null,
    [modalUnitId]
  );

  const handleToggleTopic = useCallback((storageKey: string, topicId: string) => {
    setProgressByKey((prev) => {
      const current = prev[storageKey] ?? {};
      const nextSubject = {
        ...current,
        [topicId]: !current[topicId],
      };
      writeProgress(storageKey, nextSubject);
      return {
        ...prev,
        [storageKey]: nextSubject,
      };
    });
  }, []);

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSecondaryUnitAction = (
    action: LessonUnit['secondaryAction']['type']
  ) => {
    switch (action) {
      case 'timeline':
        scrollToElement('cosmic-timeline');
        break;
      case 'hr':
        setSimulatorTab('hr');
        scrollToElement('simulator-lab');
        break;
      case 'kepler':
        setSimulatorTab('kepler');
        scrollToElement('simulator-lab');
        break;
      case 'kepler-circular':
        setSimulatorTab('kepler');
        setEccentricity(0.05);
        scrollToElement('simulator-lab');
        break;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        activeSubject={activeSubject}
        onSelectSubject={setActiveSubjectId}
        onStartUnitOne={() => setModalUnitId('unit-1')}
      />

      {activeSubjectId === 'earth-space' ? (
        <main id="top" className="flex-1">
          {/* Hero + Interactive Space Simulation Lab */}
          <section className="border-b border-outline-variant bg-gradient-to-b from-primary-container/10 via-surface to-surface">
            <div className="max-w-7xl mx-auto px-6 py-10 lg:py-14">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                {/* Left: Subject Identity & Progress */}
                <div className="lg:col-span-6 flex flex-col gap-6">
                  <div className="flex flex-wrap items-center gap-2 font-label text-xs text-on-surface-variant">
                    <span className="font-semibold text-primary">
                      หมวดวิชา: โลก ดาราศาสตร์ และอวกาศ ม.6
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      4 บทเรียน · 16 หัวข้อ
                    </span>
                  </div>

                  <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-on-surface leading-[1.2] tracking-tight text-balance">
                    โลก ดาราศาสตร์ และอวกาศ ม.6
                  </h1>

                  <p className="font-body text-base text-on-surface-variant leading-relaxed max-w-prose">
                    ศูนย์รวมบทเรียนดาราศาสตร์และเอกภพวิทยา ตั้งแต่กำเนิดบิกแบง
                    วิวัฒนาการดาวฤกษ์บนแผนภาพ H-R กลศาสตร์วงโคจรของเคปเลอร์
                    ไปจนถึงเทคโนโลยีสำรวจอวกาศยุคใหม่
                  </p>

                  {/* Subject Study Progress Bar */}
                  <div className="bg-surface-container-lowest border border-primary/25 rounded-xl p-5 flex flex-col gap-2.5 shadow-sm">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-sm font-semibold text-on-surface">
                        ความคืบหน้าวิชาโลกและอวกาศ
                      </span>
                      <span className="font-mono text-sm font-medium text-primary tabular-nums">
                        {completedEarthTopics} / {totalEarthTopics} หัวข้อ
                      </span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-surface-container-highest overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary transition-all duration-300"
                        style={{ width: `${earthProgressPct}%` }}
                      />
                    </div>
                    <p className="font-body text-[13px] text-on-surface-variant">
                      ติ๊กหัวข้อในการ์ดบทเรียนด้านล่างเพื่อบันทึกความคืบหน้าเฉพาะวิชานี้
                    </p>
                  </div>

                  {/* Action Row */}
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => scrollToElement('syllabus')}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-on-primary hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors font-label text-sm font-semibold whitespace-nowrap cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4" aria-hidden="true" />
                      <span>เลือกดู 4 บทเรียน</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSimulatorTab('hr');
                        scrollToElement('simulator-lab');
                      }}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-primary/30 bg-surface-container-lowest text-primary hover:bg-primary hover:text-on-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors font-label text-sm font-semibold whitespace-nowrap cursor-pointer"
                    >
                      <ScatterChart className="w-4 h-4" aria-hidden="true" />
                      <span>ทดลองแผนภาพ H-R</span>
                    </button>
                  </div>
                </div>

                {/* Right: Interactive Space Simulation Lab */}
                <div className="lg:col-span-6 scroll-mt-24">
                  <AstronomyLab
                    activeTab={simulatorTab}
                    onTabChange={setSimulatorTab}
                    eccentricity={eccentricity}
                    onEccentricityChange={setEccentricity}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Horizontal Cosmic Scale Timeline */}
          <CosmicTimeline onOpenUnit={(id) => setModalUnitId(id)} />

          {/* Organized 4-Module Earth & Space Grid */}
          <section
            id="syllabus"
            className="max-w-7xl mx-auto px-6 py-12 lg:py-14 flex flex-col gap-8 scroll-mt-24"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex flex-col gap-1">
                <h2 className="font-headline text-2xl sm:text-3xl font-bold text-on-surface">
                  บทเรียนโลก ดาราศาสตร์ และอวกาศ (4 บท)
                </h2>
                <p className="font-body text-[15px] text-on-surface-variant">
                  จัดกลุ่มตามสาระการเรียนรู้ดาราศาสตร์ ม.6 พร้อมแบบฝึกเช็กลิสต์และสรุปเนื้อหา
                </p>
              </div>

              <div
                className="flex flex-wrap items-center gap-1.5"
                role="group"
                aria-label="ตัวกรองหมวดหมู่บทเรียน"
              >
                {FILTER_OPTIONS.map((option) => {
                  const isActive = option.id === activeFilter;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveFilter(option.id)}
                      className={`px-4 py-1.5 rounded-full font-label text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-primary text-on-primary'
                          : 'border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2x2 Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              {filteredUnits.map((unit) => (
                <UnitCard
                  key={unit.id}
                  unit={unit}
                  checkedTopics={earthProgress}
                  onToggleTopic={(topicId) =>
                    handleToggleTopic('darawit_earth_space_progress', topicId)
                  }
                  onOpenSummary={(unitId) => setModalUnitId(unitId)}
                  onSecondaryAction={handleSecondaryUnitAction}
                />
              ))}
            </div>

            {/* Cross-Subject Handoff Banner */}
            <div className="bg-secondary-container/45 border border-secondary/30 rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-secondary text-on-secondary shrink-0">
                  <Zap className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-headline text-lg font-semibold text-on-surface">
                    พร้อมทบทวนวิชาฟิสิกส์ ม.6 ต่อหรือยัง?
                  </h3>
                  <p className="font-body text-[13px] text-on-surface-variant">
                    ย้ายไปยังศูนย์รวมบทเรียนฟิสิกส์ ม.6 (แม่เหล็กไฟฟ้า ไฟฟ้ากระแสสลับ อะตอม และนิวเคลียร์)
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveSubjectId('physics');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-secondary text-on-secondary hover:opacity-90 font-label text-sm font-semibold whitespace-nowrap transition-opacity cursor-pointer"
              >
                <span>ไปที่ฟิสิกส์ ม.6</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </section>
        </main>
      ) : (
        <OtherSubjectView
          subject={activeSubject}
          checkedTopics={progressByKey[activeSubject.progressStorageKey] ?? {}}
          onToggleTopic={handleToggleTopic}
          onBackToEarthSpace={() => {
            setActiveSubjectId('earth-space');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {/* Footer Shell */}
      <footer className="bg-surface-container-low border-t border-outline-variant py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-[13px] text-on-surface-variant text-center sm:text-left">
            ดาราวิทย์ ม.6 · หมวดวิชาโลก ดาราศาสตร์ และอวกาศ (อ้างอิงหลักสูตร สสวท.)
          </p>
          <span className="font-mono text-xs font-medium text-on-surface-variant tabular-nums">
            1 AU = 1.496 × 10¹¹ m · H₀ ≈ 70 km/s/Mpc
          </span>
        </div>
      </footer>

      <LessonModal unit={modalUnit} onClose={() => setModalUnitId(null)} />
    </div>
  );
}
