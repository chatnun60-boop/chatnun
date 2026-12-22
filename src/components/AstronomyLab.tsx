import { useEffect, useRef, useState } from 'react';
import { Orbit, Pause, Play, RotateCcw } from 'lucide-react';
import { HR_STARS, type HRStar } from '../data/earthSpaceData';

export type SimulatorTab = 'kepler' | 'hr';

interface AstronomyLabProps {
  activeTab: SimulatorTab;
  onTabChange: (tab: SimulatorTab) => void;
  eccentricity: number;
  onEccentricityChange: (value: number) => void;
}

const A_PX = 150;
const CENTER_X = 210;
const CENTER_Y = 120;

export function AstronomyLab({
  activeTab,
  onTabChange,
  eccentricity,
  onEccentricityChange,
}: AstronomyLabProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [selectedStarId, setSelectedStarId] = useState<HRStar['id']>('sun');
  const [planetState, setPlanetState] = useState({
    x: CENTER_X + A_PX,
    y: CENTER_Y,
    velocity: 29.8,
  });

  const anomalyRef = useRef(0);
  const eccentricityRef = useRef(eccentricity);
  const playingRef = useRef(isPlaying);

  useEffect(() => {
    eccentricityRef.current = eccentricity;
  }, [eccentricity]);

  useEffect(() => {
    playingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    let frameId = 0;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setIsPlaying(false);
    }

    const tick = () => {
      if (playingRef.current) {
        const e = eccentricityRef.current;
        const cPx = A_PX * e;
        const bPx = A_PX * Math.sqrt(Math.max(0.01, 1 - e * e));
        const px = CENTER_X + A_PX * Math.cos(anomalyRef.current);
        const py = CENTER_Y + bPx * Math.sin(anomalyRef.current);
        const sunX = CENTER_X + cPx;
        const dx = px - sunX;
        const dy = py - CENTER_Y;
        const r = Math.sqrt(dx * dx + dy * dy) / A_PX;
        const dTheta = 0.022 / Math.max(0.25, r * r);
        anomalyRef.current = (anomalyRef.current + dTheta) % (Math.PI * 2);

        const v = 29.78 * Math.sqrt(Math.max(0.05, 2 / r - 1));
        setPlanetState({ x: px, y: py, velocity: v });
      }
      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  const bPx = A_PX * Math.sqrt(Math.max(0.01, 1 - eccentricity * eccentricity));
  const cPx = A_PX * eccentricity;
  const sunX = CENTER_X + cPx;
  const perihelion = (1 - eccentricity).toFixed(2);
  const aphelion = (1 + eccentricity).toFixed(2);

  const selectedStar = HR_STARS.find((s) => s.id === selectedStarId) ?? HR_STARS[1];

  const handleResetKepler = () => {
    anomalyRef.current = 0;
    onEccentricityChange(0.45);
    setPlanetState({
      x: CENTER_X + A_PX,
      y: CENTER_Y,
      velocity: 29.78 * Math.sqrt(2 / (1 - 0.45) - 1),
    });
  };

  return (
    <article
      id="simulator-lab"
      className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm flex flex-col gap-5"
    >
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant pb-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-primary/10 text-primary shrink-0">
            <Orbit className="w-5 h-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-headline text-xl font-semibold text-on-surface leading-tight">
              ห้องทดลองจำลองดาราศาสตร์
            </h2>
            <p className="font-body text-[13px] text-on-surface-variant">
              ปรับค่าตัวแปรวงโคจรและสเปกตรัมดาวฤกษ์
            </p>
          </div>
        </div>

        <div
          className="flex items-center gap-1 bg-surface-container-low p-1 rounded-full border border-outline-variant"
          role="tablist"
          aria-label="เลือกสื่อจำลองดาราศาสตร์"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'kepler'}
            onClick={() => onTabChange('kepler')}
            className={`px-3.5 py-1.5 rounded-full font-label text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeTab === 'kepler'
                ? 'bg-primary text-on-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            กฎเคปเลอร์
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'hr'}
            onClick={() => onTabChange('hr')}
            className={`px-3.5 py-1.5 rounded-full font-label text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeTab === 'hr'
                ? 'bg-primary text-on-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            แผนภาพ H-R
          </button>
        </div>
      </header>

      {activeTab === 'kepler' ? (
        <div className="flex flex-col gap-4">
          <div className="relative bg-surface-container-low border border-outline-variant rounded-xl p-4 flex items-center justify-center">
            <svg
              viewBox="0 0 420 240"
              className="w-full max-w-md h-auto"
              role="img"
              aria-label="ภาพจำลองวงโคจรวงรีตามกฎเคปเลอร์"
            >
              <line
                x1="20"
                y1="120"
                x2="400"
                y2="120"
                stroke="#DDD6CC"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
              <line
                x1="210"
                y1="20"
                x2="210"
                y2="220"
                stroke="#DDD6CC"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
              <ellipse
                cx={CENTER_X}
                cy={CENTER_Y}
                rx={A_PX}
                ry={bPx}
                fill="none"
                stroke="#780026"
                strokeWidth="2"
              />
              <line
                x1={sunX}
                y1={CENTER_Y}
                x2={planetState.x}
                y2={planetState.y}
                stroke="#9F1239"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              <circle cx={sunX} cy={CENTER_Y} r="12" fill="#9F1239" />
              <circle
                cx={sunX}
                cy={CENTER_Y}
                r="18"
                fill="none"
                stroke="#9F1239"
                strokeOpacity="0.25"
                strokeWidth="2"
              />
              <circle
                cx={planetState.x}
                cy={planetState.y}
                r="7"
                fill="#006399"
                stroke="#FFFFFF"
                strokeWidth="2"
              />
              <text
                x="24"
                y="34"
                fill="#574E4C"
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
              >
                a = 1.00 AU
              </text>
              <text
                x={sunX}
                y={CENTER_Y + 31}
                fill="#780026"
                fontSize="10"
                textAnchor="middle"
                fontFamily="IBM Plex Sans Thai, sans-serif"
              >
                ดวงอาทิตย์
              </text>
            </svg>

            <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleResetKepler}
                aria-label="รีเซ็ตวงโคจร"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'หยุดชั่วคราว' : 'เล่นต่อ'}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span className="font-label text-xs font-medium whitespace-nowrap">
                  {isPlaying ? 'หยุดชั่วคราว' : 'เล่นต่อ'}
                </span>
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="eccentricity-slider"
                className="font-label text-sm font-semibold text-on-surface"
              >
                ความรีของวงโคจร (Eccentricity, e)
              </label>
              <span className="font-mono text-sm font-medium text-primary tabular-nums">
                e = {eccentricity.toFixed(2)}
              </span>
            </div>
            <input
              id="eccentricity-slider"
              type="range"
              min={0}
              max={0.75}
              step={0.05}
              value={eccentricity}
              onChange={(e) => onEccentricityChange(parseFloat(e.target.value))}
              className="w-full accent-primary cursor-pointer"
            />
            <div className="flex justify-between font-mono text-[11px] text-on-surface-variant tabular-nums">
              <span>0.00 (วงกลม)</span>
              <span>0.45</span>
              <span>0.75 (รีมาก)</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <div className="bg-surface-container-low rounded-lg p-3 border border-outline-variant">
              <span className="block font-label text-xs text-on-surface-variant">
                ใกล้สุด (Perihelion)
              </span>
              <span className="font-mono text-sm font-medium text-on-surface tabular-nums">
                {perihelion} AU
              </span>
            </div>
            <div className="bg-surface-container-low rounded-lg p-3 border border-outline-variant">
              <span className="block font-label text-xs text-on-surface-variant">
                ไกลสุด (Aphelion)
              </span>
              <span className="font-mono text-sm font-medium text-on-surface tabular-nums">
                {aphelion} AU
              </span>
            </div>
            <div className="bg-surface-container-low rounded-lg p-3 border border-outline-variant">
              <span className="block font-label text-xs text-on-surface-variant">
                อัตราเร็วโคจร
              </span>
              <span className="font-mono text-sm font-medium text-primary tabular-nums">
                {planetState.velocity.toFixed(1)} km/s
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="bg-surface-container-low border border-outline-variant rounded-xl p-4">
            <svg
              viewBox="0 0 420 240"
              className="w-full max-w-md mx-auto h-auto"
              role="img"
              aria-label="แผนภาพเฮิร์ตสปรุง-รัสเซลล์"
            >
              <line x1="48" y1="20" x2="48" y2="205" stroke="#7D716E" strokeWidth="1.5" />
              <line x1="48" y1="205" x2="395" y2="205" stroke="#7D716E" strokeWidth="1.5" />

              {/* Main sequence band */}
              <path
                d="M 85 45 Q 210 115 355 185"
                fill="none"
                stroke="#DDD6CC"
                strokeWidth="22"
                strokeLinecap="round"
              />
              <path
                d="M 85 45 Q 210 115 355 185"
                fill="none"
                stroke="#780026"
                strokeWidth="1.75"
                strokeDasharray="4 4"
              />

              {/* Stellar groups */}
              <ellipse
                cx="290"
                cy="48"
                rx="68"
                ry="18"
                fill="#FFE4E8"
                stroke="#9F1239"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <ellipse
                cx="315"
                cy="95"
                rx="45"
                ry="18"
                fill="#EFEAE1"
                stroke="#7D716E"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <ellipse
                cx="145"
                cy="182"
                rx="42"
                ry="14"
                fill="#E0F2FE"
                stroke="#006399"
                strokeWidth="1"
                strokeDasharray="3 3"
              />

              {/* Axis labels */}
              <text
                x="14"
                y="115"
                fill="#574E4C"
                fontSize="10"
                fontFamily="IBM Plex Mono, monospace"
                transform="rotate(-90 14 115)"
              >
                L (L☉)
              </text>
              <text
                x="60"
                y="224"
                fill="#574E4C"
                fontSize="10"
                fontFamily="IBM Plex Mono, monospace"
              >
                30,000 K (O)
              </text>
              <text
                x="198"
                y="224"
                fill="#574E4C"
                fontSize="10"
                fontFamily="IBM Plex Mono, monospace"
              >
                5,800 K (G)
              </text>
              <text
                x="325"
                y="224"
                fill="#574E4C"
                fontSize="10"
                fontFamily="IBM Plex Mono, monospace"
              >
                3,000 K (M)
              </text>

              <text
                x="245"
                y="51"
                fill="#780026"
                fontSize="10"
                fontFamily="IBM Plex Sans Thai, sans-serif"
              >
                ดาวยักษ์ใหญ่
              </text>
              <text
                x="288"
                y="99"
                fill="#574E4C"
                fontSize="10"
                fontFamily="IBM Plex Sans Thai, sans-serif"
              >
                ดาวยักษ์แดง
              </text>
              <text
                x="115"
                y="185"
                fill="#003352"
                fontSize="10"
                fontFamily="IBM Plex Sans Thai, sans-serif"
              >
                ดาวแคระขาว
              </text>

              {/* Interactive star markers */}
              {HR_STARS.map((star) => {
                const isSelected = star.id === selectedStar.id;
                return (
                  <g
                    key={star.id}
                    onClick={() => setSelectedStarId(star.id)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`เลือก ${star.buttonLabel}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedStarId(star.id);
                      }
                    }}
                  >
                    {isSelected && (
                      <circle
                        cx={star.cx}
                        cy={star.cy}
                        r="14"
                        fill="none"
                        stroke={star.ringColor}
                        strokeWidth="2"
                      />
                    )}
                    <circle
                      cx={star.cx}
                      cy={star.cy}
                      r={isSelected ? 7.5 : 5}
                      fill={star.starColor}
                      fillOpacity={isSelected ? 1 : 0.45}
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {HR_STARS.map((star) => {
              const isSelected = star.id === selectedStar.id;
              return (
                <button
                  key={star.id}
                  type="button"
                  onClick={() => setSelectedStarId(star.id)}
                  className={`px-3 py-1.5 rounded-full font-label text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-primary text-on-primary'
                      : 'border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low'
                  }`}
                >
                  {star.buttonLabel}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <div className="bg-surface-container-low rounded-lg p-3 border border-outline-variant">
              <span className="block font-label text-xs text-on-surface-variant">
                อุณหภูมิผิว
              </span>
              <span className="font-mono text-sm font-medium text-on-surface tabular-nums">
                {selectedStar.temp}
              </span>
            </div>
            <div className="bg-surface-container-low rounded-lg p-3 border border-outline-variant">
              <span className="block font-label text-xs text-on-surface-variant">
                กำลังส่องสว่าง
              </span>
              <span className="font-mono text-sm font-medium text-primary tabular-nums">
                {selectedStar.lum}
              </span>
            </div>
            <div className="bg-surface-container-low rounded-lg p-3 border border-outline-variant">
              <span className="block font-label text-xs text-on-surface-variant">
                สเปกตรัม / สี
              </span>
              <span className="font-mono text-sm font-medium text-on-surface tabular-nums">
                {selectedStar.spec}
              </span>
            </div>
          </div>

          <p className="font-body text-[13px] text-on-surface-variant leading-relaxed">
            {selectedStar.note}
          </p>
        </div>
      )}
    </article>
  );
}
