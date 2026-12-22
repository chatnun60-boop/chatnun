import { useEffect, useState } from 'react';
import { CheckCircle2, X, XCircle } from 'lucide-react';
import type { LessonUnit } from '../data/earthSpaceData';

interface LessonModalProps {
  unit: LessonUnit | null;
  onClose: () => void;
}

export function LessonModal({ unit, onClose }: LessonModalProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  useEffect(() => {
    setSelectedAnswer(null);
  }, [unit?.id]);

  useEffect(() => {
    if (!unit) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [unit, onClose]);

  if (!unit) return null;

  const isCorrect =
    selectedAnswer !== null && selectedAnswer === unit.quiz.correctIndex;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-inverse-surface/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lesson-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 shadow-xl flex flex-col gap-5">
        <header className="flex items-start justify-between gap-4 border-b border-outline-variant pb-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs font-medium text-primary tabular-nums">
              {unit.numberLabel} · {unit.domainLabel}
            </span>
            <h3
              id="lesson-modal-title"
              className="font-headline text-2xl font-bold text-on-surface"
            >
              {unit.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่างสรุป"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        <div className="flex flex-col gap-5">
          <ul className="list-disc pl-5 flex flex-col gap-2.5 font-body text-[15px] text-on-surface leading-relaxed">
            {unit.summaryPoints.map((point, idx) => (
              <li key={idx}>{point}</li>
            ))}
          </ul>

          <div className="bg-surface-container-low border border-outline-variant rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="font-label text-xs font-medium text-on-surface-variant">
              {unit.formulaLabel}
            </span>
            <span className="font-mono text-base font-medium text-primary tabular-nums">
              {unit.formula}
            </span>
          </div>

          <p className="font-body text-[13px] text-on-surface-variant bg-surface-container-low/60 rounded-lg px-4 py-3 border border-outline-variant/70">
            <strong className="font-semibold text-on-surface">ข้อควรระวังในการสอบ:</strong>{' '}
            {unit.examTip}
          </p>

          {/* Interactive quick check */}
          <div className="border-t border-outline-variant pt-4 flex flex-col gap-3">
            <h4 className="font-headline text-base font-semibold text-on-surface">
              ทบทวนความเข้าใจสั้นๆ
            </h4>
            <p className="font-body text-[14px] text-on-surface leading-relaxed">
              {unit.quiz.question}
            </p>
            <div className="flex flex-col gap-2">
              {unit.quiz.options.map((opt, idx) => {
                const isSelected = selectedAnswer === idx;
                const isRightOption = idx === unit.quiz.correctIndex;
                let styleClass =
                  'border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low';
                if (selectedAnswer !== null) {
                  if (isRightOption) {
                    styleClass =
                      'border-tertiary bg-tertiary-container text-on-tertiary-container';
                  } else if (isSelected && !isRightOption) {
                    styleClass =
                      'border-error bg-error-container text-on-error-container';
                  }
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedAnswer(idx)}
                    className={`text-left px-4 py-2.5 rounded-lg border font-body text-[14px] transition-colors cursor-pointer flex items-center justify-between gap-2 ${styleClass}`}
                  >
                    <span>{opt}</span>
                    {selectedAnswer !== null && isRightOption && (
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    )}
                    {selectedAnswer !== null && isSelected && !isRightOption && (
                      <XCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>
            {selectedAnswer !== null && (
              <p
                className={`font-body text-[13px] leading-relaxed ${
                  isCorrect ? 'text-tertiary' : 'text-error'
                }`}
              >
                <strong>{isCorrect ? 'ถูกต้อง! ' : 'ลองทบทวนอีกครั้ง: '}</strong>
                {unit.quiz.explanation}
              </p>
            )}
          </div>
        </div>

        <footer className="flex items-center justify-end gap-3 pt-4 border-t border-outline-variant">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-primary text-on-primary hover:bg-primary-container font-label text-sm font-semibold transition-colors cursor-pointer"
          >
            เข้าใจแล้ว ปิดหน้าต่าง
          </button>
        </footer>
      </div>
    </div>
  );
}
