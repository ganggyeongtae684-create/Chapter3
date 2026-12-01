import { useState } from 'react';
import { Film, Radio } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

interface SectorTape {
  id: string;
  tapeCode: string;
  title: string;
  subtitle: string;
  recordedAt: string;
  summary: string;
  fieldNote: string;
  accentHex: string;
}

const SECTOR_TAPES: SectorTape[] = [
  {
    id: 'home-sweet-home',
    tapeCode: 'TAPE 01',
    title: 'Home Sweet Home',
    subtitle: '아이들의 거주 구역',
    recordedAt: '1994.08.14 · 22:40:12',
    summary:
      '보육원 아이들이 잠들던 기숙사 건물. 현재는 캣냅의 수면 가스 Red Smoke가 가장 짙게 깔려 있어 방독면 없이는 호흡조차 불가능합니다.',
    fieldNote: '취침 시간마다 환기구에서 붉은 연기가 분사되었으며, 아이들은 반복적인 악몽을 호소했습니다.',
    accentHex: '#DC2626',
  },
  {
    id: 'school',
    tapeCode: 'TAPE 02',
    title: 'The School',
    subtitle: '미스 딜라이트의 교실',
    recordedAt: '1995.01.09 · 14:18:45',
    summary:
      'Playcare 내부의 폐쇄된 학교 구역. 복도와 칠판에는 급하게 남긴 경고 문구가 남아 있으며, 빛이 닿지 않는 시선 밖에서 움직이는 존재가 도사립니다.',
    fieldNote: '전력이 끊긴 뒤 고립된 교사 인형들 중 단 하나만이 끝까지 살아남아 복도를 배회합니다.',
    accentHex: '#F59E0B',
  },
  {
    id: 'playhouse',
    tapeCode: 'TAPE 03',
    title: 'The Playhouse',
    subtitle: '스마일링 크리터즈 놀이터',
    recordedAt: '1995.03.22 · 19:05:03',
    summary:
      '거대한 성곽 형태의 실내 놀이터. 무너진 인형극 무대와 감옥처럼 잠긴 지하 통로 아래에는 버려진 소형 장난감들의 울음소리가 메아리칩니다.',
    fieldNote: '해피 데이 시절의 포스터 뒤편으로 지하 하수도와 발전실로 이어지는 비밀 배관이 연결되어 있습니다.',
    accentHex: '#9333EA',
  },
  {
    id: 'counselor',
    tapeCode: 'TAPE 04',
    title: "Counselor's Office",
    subtitle: '상담실 및 기밀 기록 보관소',
    recordedAt: '1995.07.30 · 03:51:19',
    summary:
      '아이들의 심리 상태와 실험 적합성을 평가하던 행정 구역. 부서진 유리창 너머로 Playtime Co.가 숨겨온 "Hour of Joy"의 실마리가 남아 있습니다.',
    fieldNote: '상담 기록 테이프에는 아이들이 거대한 보라색 고양이 그림자에 대해 증언한 음성이 수록되어 있습니다.',
    accentHex: '#4ADE80',
  },
];

export function AboutPlaycareSection() {
  const [selectedId, setSelectedId] = useState<string>(SECTOR_TAPES[0].id);
  const [isGlitching, setIsGlitching] = useState(false);

  const activeTape = SECTOR_TAPES.find((t) => t.id === selectedId) ?? SECTOR_TAPES[0];

  const handleSelectTape = (id: string) => {
    if (id === selectedId) return;
    soundEngine.playVhsGlitch();
    setIsGlitching(true);
    setSelectedId(id);
    setTimeout(() => {
      setIsGlitching(false);
    }, 260);
  };

  return (
    <section id="about" className="relative z-20 border-b border-[#9333EA]/15 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-widest text-[#C084FC]">
            01. ABOUT PLAYCARE
          </p>
          <h2
            className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F3E8FF] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            빛이 닿지 않는 지하 보육원의 기록
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#F3E8FF]/75">
            Playtime Co. 공장 지하 깊숙한 곳에 건설된 Playcare는 겉으로는 완벽한 보육 시설이었으나,
            실상은 실험체 선별과 Red Smoke 통제가 이루어지던 폐쇄 구역이었습니다. 1990년대 VHS 감시
            테이프를 전환해 주요 공간의 흔적을 확인하세요.
          </p>
        </div>

        {/* VHS Archive Split */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left: 4 Tape Switcher List */}
          <div className="flex flex-col gap-3 lg:col-span-5">
            {SECTOR_TAPES.map((tape) => {
              const isSelected = tape.id === activeTape.id;
              return (
                <button
                  key={tape.id}
                  type="button"
                  onClick={() => handleSelectTape(tape.id)}
                  aria-pressed={isSelected}
                  className={`group flex w-full flex-col items-start rounded-lg border p-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C084FC] ${
                    isSelected
                      ? 'border-[#9333EA] bg-[#141024]'
                      : 'border-[#9333EA]/15 bg-[#141024]/40 hover:border-[#9333EA]/45 hover:bg-[#141024]/75'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-4">
                    <span className="font-mono text-xs tabular-nums text-[#C084FC]">
                      {tape.tapeCode} · {tape.subtitle}
                    </span>
                    <span className="text-xs text-[#F3E8FF]/50">
                      {isSelected ? '재생 중' : '재생'}
                    </span>
                  </div>
                  <span className="mt-1.5 font-display text-xl font-semibold tracking-wide text-[#F3E8FF]">
                    {tape.title}
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-[#F3E8FF]/70">
                    {tape.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Retro 1990s VHS CRT Monitor */}
          <div className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-[#9333EA]/25 bg-[#141024] p-5 sm:p-6">
              {/* CRT Screen Viewport */}
              <div className="relative flex-1 min-h-[280px] overflow-hidden rounded-lg border border-[#9333EA]/20 bg-[#07050E]">
                <div
                  className={`h-full w-full transition-transform duration-150 ${
                    isGlitching ? 'animate-vhs-glitch' : ''
                  }`}
                >
                  <SectorSceneIllustration sectorId={activeTape.id} accentHex={activeTape.accentHex} />
                </div>

                {/* VHS Scanlines & Vignette */}
                <div className="vhs-scanlines absolute inset-0" />
                <div className="vhs-vignette absolute inset-0" />

                {/* Top OSD Overlay (Authentic Camcorder Style, No Decorative Pulsing Dots) */}
                <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between px-4 py-3 font-mono text-xs text-[#F3E8FF]/85">
                  <span className="inline-flex items-center gap-1.5">
                    <Film className="h-3.5 w-3.5 text-[#FCA5A5]" aria-hidden="true" />
                    <span>PLAY · {activeTape.tapeCode}</span>
                  </span>
                  <span className="tabular-nums text-[#F3E8FF]/70">{activeTape.recordedAt}</span>
                </div>

                {/* Bottom OSD Overlay */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#0A0812]/90 to-transparent px-4 py-3 font-mono text-xs text-[#F3E8FF]/70">
                  <span>CAM-04 // {activeTape.title.toUpperCase()}</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Radio className="h-3.5 w-3.5 text-[#C084FC]" aria-hidden="true" />
                    <span>VHS SP MODE</span>
                  </span>
                </div>
              </div>

              {/* Archival Field Note */}
              <div className="mt-5 border-t border-[#9333EA]/15 pt-4">
                <div className="flex items-center justify-between gap-4 text-xs text-[#C084FC]">
                  <span>현장 기록 메모</span>
                  <span className="font-mono tabular-nums text-[#F3E8FF]/50">ARCHIVE LOG</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#F3E8FF]/85">
                  {activeTape.fieldNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectorSceneIllustration({ sectorId, accentHex }: { sectorId: string; accentHex: string }) {
  return (
    <svg viewBox="0 0 720 420" className="h-full w-full object-cover" aria-hidden="true">
      <defs>
        <radialGradient id={`sector-bg-${sectorId}`} cx="50%" cy="45%" r="65%">
          <stop offset="0%" stopColor={accentHex} stopOpacity="0.22" />
          <stop offset="65%" stopColor="#141024" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#07050E" stopOpacity="1" />
        </radialGradient>
      </defs>
      <rect width="720" height="420" fill={`url(#sector-bg-${sectorId})`} />

      {sectorId === 'home-sweet-home' && (
        <g>
          {/* Dormitory Corridor & Bunk Beds Silhouette */}
          <rect x="70" y="70" width="580" height="290" fill="#0B0815" stroke="#4C1D95" strokeOpacity="0.4" />
          <path d="M70 70 L210 135 H510 L650 70" fill="none" stroke="#9333EA" strokeOpacity="0.3" />
          <path d="M70 360 L210 295 H510 L650 360" fill="none" stroke="#9333EA" strokeOpacity="0.3" />
          {/* Bunk bed frames */}
          <rect x="115" y="185" width="90" height="110" fill="#141024" stroke="#7F1D1D" strokeWidth="2" />
          <line x1="115" y1="240" x2="205" y2="240" stroke="#7F1D1D" strokeWidth="2" />
          <rect x="515" y="185" width="90" height="110" fill="#141024" stroke="#7F1D1D" strokeWidth="2" />
          <line x1="515" y1="240" x2="605" y2="240" stroke="#7F1D1D" strokeWidth="2" />
          {/* Vent emitting Red Smoke */}
          <rect x="320" y="150" width="80" height="36" rx="2" fill="#1E1633" stroke="#DC2626" strokeOpacity="0.6" />
          <ellipse cx="360" cy="275" rx="190" ry="65" fill="#DC2626" opacity="0.24" />
          <ellipse cx="360" cy="325" rx="260" ry="50" fill="#991B1B" opacity="0.35" />
        </g>
      )}

      {sectorId === 'school' && (
        <g>
          {/* Abandoned Classroom & Chalkboard */}
          <rect x="140" y="85" width="440" height="165" rx="4" fill="#0F172A" stroke="#78350F" strokeWidth="4" />
          <text
            x="360"
            y="165"
            textAnchor="middle"
            fill="#FDE68A"
            opacity="0.7"
            fontFamily="Oswald, sans-serif"
            fontSize="26"
            letterSpacing="4"
          >
            DO NOT BLINK
          </text>
          {/* Desks in foreground */}
          <rect x="130" y="295" width="110" height="58" fill="#141024" stroke="#F59E0B" strokeOpacity="0.35" />
          <rect x="305" y="295" width="110" height="58" fill="#141024" stroke="#F59E0B" strokeOpacity="0.35" />
          <rect x="480" y="295" width="110" height="58" fill="#141024" stroke="#F59E0B" strokeOpacity="0.35" />
        </g>
      )}

      {sectorId === 'playhouse' && (
        <g>
          {/* Castle Towers & Archway */}
          <rect x="150" y="130" width="110" height="230" fill="#120E20" stroke="#9333EA" strokeOpacity="0.45" />
          <polygon points="140,130 205,65 270,130" fill="#1C1433" stroke="#9333EA" strokeOpacity="0.5" />
          <rect x="460" y="130" width="110" height="230" fill="#120E20" stroke="#9333EA" strokeOpacity="0.45" />
          <polygon points="450,130 515,65 580,130" fill="#1C1433" stroke="#9333EA" strokeOpacity="0.5" />
          <path d="M295 360 V225 C295 180 425 180 425 225 V360 Z" fill="#080610" stroke="#9333EA" strokeWidth="2" />
          <circle cx="360" cy="245" r="26" fill="none" stroke="#9333EA" strokeOpacity="0.4" strokeDasharray="4 4" />
        </g>
      )}

      {sectorId === 'counselor' && (
        <g>
          {/* Desk, Reel-to-Reel Tape Recorder & Shattered Glass */}
          <rect x="180" y="90" width="360" height="140" fill="#0B0815" stroke="#4ADE80" strokeOpacity="0.3" />
          <path d="M260 90 L315 170 L285 230" fill="none" stroke="#86EFAC" strokeOpacity="0.45" strokeWidth="1.5" />
          <path d="M460 90 L410 155 L445 230" fill="none" stroke="#86EFAC" strokeOpacity="0.35" strokeWidth="1.5" />
          {/* Tape Reels */}
          <rect x="275" y="255" width="170" height="82" rx="4" fill="#141024" stroke="#4ADE80" strokeOpacity="0.5" />
          <circle cx="325" cy="296" r="22" fill="#0A0812" stroke="#4ADE80" strokeWidth="2" />
          <circle cx="395" cy="296" r="22" fill="#0A0812" stroke="#4ADE80" strokeWidth="2" />
          <circle cx="325" cy="296" r="5" fill="#4ADE80" />
          <circle cx="395" cy="296" r="5" fill="#4ADE80" />
        </g>
      )}
    </svg>
  );
}
