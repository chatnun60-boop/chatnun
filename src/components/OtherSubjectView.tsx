import { ArrowLeft, BookOpen } from 'lucide-react';
import type { SubjectMeta } from '../data/earthSpaceData';

interface OtherSubjectViewProps {
  subject: SubjectMeta;
  checkedTopics: Record<string, boolean>;
  onToggleTopic: (storageKey: string, topicId: string) => void;
  onBackToEarthSpace: () => void;
}

export function OtherSubjectView({
  subject,
  checkedTopics,
  onToggleTopic,
  onBackToEarthSpace,
}: OtherSubjectViewProps) {
  const units = subject.units ?? [];
  const allTopicIds = units.flatMap((u) => u.topics.map((t) => t.id));
  const completedTotal = allTopicIds.filter((id) => checkedTopics[id]).length;
  const percent =
    allTopicIds.length > 0 ? Math.round((completedTotal / allTopicIds.length) * 100) : 0;

  return (
    <div className="flex-1 flex flex-col">
      <section className="border-b border-outline-variant bg-surface-container-low/50">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col gap-6">
          <button
            type="button"
            onClick={onBackToEarthSpace}
            className="self-start inline-flex items-center gap-1.5 font-label text-sm font-medium text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>กลับไปหน้าหลักโลก ดาราศาสตร์ และอวกาศ ม.6</span>
          </button>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className={`font-label text-xs font-medium ${subject.accentTextClass}`}>
                หมวดวิชา: {subject.fullTitle} · {units.length} หน่วย · {allTopicIds.length} หัวข้อ
              </span>
              <h1 className="font-display text-3xl md:text-4xl font-bold text-on-surface">
                {subject.fullTitle}
              </h1>
              <p className="font-body text-base text-on-surface-variant leading-relaxed">
                {subject.description}
              </p>
            </div>

            <div
              className={`bg-surface-container-lowest border rounded-xl p-4 w-full lg:w-80 flex flex-col gap-2.5 shadow-sm ${subject.accentBorderClass}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-sm font-semibold text-on-surface">
                  ความคืบหน้ารายวิชานี้
                </span>
                <span
                  className={`font-mono text-sm font-medium tabular-nums ${subject.accentTextClass}`}
                >
                  {completedTotal} / {allTopicIds.length} หัวข้อ
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-surface-container-highest overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${subject.accentBgClass}`}
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl w-full mx-auto px-6 py-12 flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {units.map((unit) => {
            const unitDone = unit.topics.filter((t) => checkedTopics[t.id]).length;
            return (
              <article
                key={unit.id}
                className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm flex flex-col justify-between gap-5"
              >
                <div className="flex flex-col gap-3">
                  <header className="flex items-start justify-between gap-3">
                    <div className="flex flex-col gap-1">
                      <span
                        className={`font-mono text-xs font-medium ${subject.accentTextClass}`}
                      >
                        {unit.eyebrow}
                      </span>
                      <h2 className="font-headline text-xl font-semibold text-on-surface">
                        {unit.title}
                      </h2>
                    </div>
                    <span className="font-mono text-xs font-medium text-on-surface-variant tabular-nums pt-0.5">
                      {unitDone}/{unit.topics.length}
                    </span>
                  </header>

                  <p className="font-body text-[14px] text-on-surface-variant leading-relaxed">
                    {unit.description}
                  </p>

                  <ul className="flex flex-col gap-2.5 pt-1">
                    {unit.topics.map((topic) => {
                      const isChecked = Boolean(checkedTopics[topic.id]);
                      return (
                        <li key={topic.id}>
                          <label className="flex items-start gap-2.5 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() =>
                                onToggleTopic(subject.progressStorageKey, topic.id)
                              }
                              className="mt-1 w-4 h-4 rounded border-outline accent-primary cursor-pointer shrink-0"
                            />
                            <span
                              className={`font-body text-[14px] leading-snug ${
                                isChecked
                                  ? 'text-on-surface-variant line-through'
                                  : 'text-on-surface'
                              }`}
                            >
                              {topic.label}
                            </span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="pt-4 border-t border-outline-variant flex flex-col gap-2">
                  <div className="flex items-start gap-2 text-on-surface-variant">
                    <BookOpen className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                    <p className="font-body text-[13px] leading-relaxed">
                      {unit.keyTakeaway}
                    </p>
                  </div>
                  {unit.formula && (
                    <div className="bg-surface-container-low rounded-lg px-3 py-2 border border-outline-variant font-mono text-xs font-medium text-on-surface tabular-nums text-center">
                      {unit.formula}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
