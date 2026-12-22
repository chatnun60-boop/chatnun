import { useState } from 'react';
import {
  Clock,
  Orbit,
  Satellite,
  ScatterChart,
} from 'lucide-react';
import type { LessonUnit } from '../data/earthSpaceData';

interface UnitCardProps {
  unit: LessonUnit;
  checkedTopics: Record<string, boolean>;
  onToggleTopic: (topicId: string) => void;
  onOpenSummary: (unitId: string) => void;
  onSecondaryAction: (action: LessonUnit['secondaryAction']['type']) => void;
}

export function UnitCard({
  unit,
  checkedTopics,
  onToggleTopic,
  onOpenSummary,
  onSecondaryAction,
}: UnitCardProps) {
  const [imgError, setImgError] = useState(false);

  const completedCount = unit.topics.reduce(
    (acc, t) => acc + (checkedTopics[t.id] ? 1 : 0),
    0
  );

  const renderSecondaryIcon = () => {
    switch (unit.secondaryAction.type) {
      case 'timeline':
        return <Clock className="w-4 h-4" aria-hidden="true" />;
      case 'hr':
        return <ScatterChart className="w-4 h-4" aria-hidden="true" />;
      case 'kepler':
        return <Orbit className="w-4 h-4" aria-hidden="true" />;
      case 'kepler-circular':
        return <Satellite className="w-4 h-4" aria-hidden="true" />;
    }
  };

  return (
    <article className="h-full bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm flex flex-col justify-between">
      <div>
        <div className="aspect-video w-full overflow-hidden bg-surface-container-low border-b border-outline-variant">
          {imgError ? (
            <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-surface-container to-surface-container-high text-on-surface-variant p-6 text-center">
              <Orbit className="w-8 h-8 text-primary" aria-hidden="true" />
              <span className="font-headline text-base font-semibold text-on-surface">
                {unit.title}
              </span>
            </div>
          ) : (
            <img
              src={unit.imageUrl}
              alt={unit.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
            />
          )}
        </div>

        <div className="p-6 flex flex-col gap-4">
          <header className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <span
                className={`font-mono text-xs font-medium tabular-nums ${
                  unit.accentTone === 'tertiary' ? 'text-tertiary' : 'text-primary'
                }`}
              >
                {unit.numberLabel} · {unit.domainLabel}
              </span>
              <h3 className="font-headline text-2xl font-semibold text-on-surface leading-snug">
                {unit.title}
              </h3>
            </div>
            <span className="shrink-0 font-mono text-xs font-medium text-on-surface-variant tabular-nums pt-0.5">
              {completedCount}/{unit.topics.length}
            </span>
          </header>

          <p className="font-body text-[15px] text-on-surface-variant leading-relaxed">
            {unit.description}
          </p>

          <ul className="flex flex-col gap-2.5 pt-1">
            {unit.topics.map((topic) => {
              const isChecked = Boolean(checkedTopics[topic.id]);
              return (
                <li key={topic.id}>
                  <label className="flex items-start gap-2.5 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => onToggleTopic(topic.id)}
                      className="mt-1 w-4 h-4 rounded border-outline accent-primary cursor-pointer shrink-0"
                    />
                    <span
                      className={`font-body text-[14px] leading-snug transition-colors ${
                        isChecked
                          ? 'text-on-surface-variant line-through'
                          : 'text-on-surface group-hover:text-primary'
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
      </div>

      <footer className="px-6 py-4 bg-surface-container-low border-t border-outline-variant flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onOpenSummary(unit.id)}
          className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-primary text-on-primary hover:bg-primary-container transition-colors font-label text-sm font-semibold whitespace-nowrap cursor-pointer"
        >
          ดูสรุปเนื้อหา
        </button>

        <button
          type="button"
          onClick={() => onSecondaryAction(unit.secondaryAction.type)}
          className="inline-flex items-center gap-1.5 font-label text-sm font-semibold text-primary hover:underline whitespace-nowrap cursor-pointer"
        >
          {renderSecondaryIcon()}
          <span>{unit.secondaryAction.label}</span>
        </button>
      </footer>
    </article>
  );
}
