import { useState } from 'react';
import { Flame, ShieldAlert, Zap } from 'lucide-react';
import type { CursorHandMode } from './GrabPackCursor';
import { soundEngine } from '../utils/soundEngine';

interface GrabPackSectionProps {
  onCursorModeChange: (mode: CursorHandMode) => void;
}

export function GrabPackSection({ onCursorModeChange }: GrabPackSectionProps) {
  const [greenCharged, setGreenCharged] = useState(false);
  const [flareLit, setFlareLit] = useState(false);
  const [maskEquipped, setMaskEquipped] = useState(false);

  const handleGreenTest = () => {
    soundEngine.playElectricSpark();
    setGreenCharged(true);
    setTimeout(() => setGreenCharged(false), 2600);
  };

  const handleFlareTest = () => {
    soundEngine.playFlareLaunch();
    setFlareLit(true);
    setTimeout(() => setFlareLit(false), 2400);
  };

  const handleMaskToggle = () => {
    soundEngine.playVhsGlitch();
    setMaskEquipped((prev) => !prev);
  };

  return (
    <section id="grabpack" className="relative z-20 border-b border-[#9333EA]/15 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest text-[#C084FC]">
              02. GRABPACK 2.0 EQUIPMENT
            </p>
            <h2
              className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F3E8FF] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              생존을 위한 GrabPack 2.0 신규 장비
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#F3E8FF]/75">
              Playcare의 어둠과 수면 가스를 돌파하기 위해 업그레이드된 신규 장비입니다. 웹사이트의
              인터랙션 커서 또한 탐색 구역과 위협 구역에 맞춰 Green Hand와 Flare Hand로 자동 전환됩니다.
            </p>
          </div>

          <div className="text-xs text-[#F3E8FF]/65">
            <span>일반 탐색 구역: Green Hand</span>
            <span className="mx-2.5" aria-hidden="true">·</span>
            <span>위협 보스 구역: Flare Hand</span>
          </div>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Card 1: Green Hand (Wide Feature Card) */}
          <div className="flex flex-col justify-between rounded-xl border border-[#9333EA]/20 bg-[#141024] p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-medium tracking-wider text-[#4ADE80]">
                  EXPLORATION HAND · 초록색 손
                </span>
                <Zap className="h-5 w-5 text-[#4ADE80]" aria-hidden="true" />
              </div>

              <h3 className="mt-3 font-display text-2xl font-bold text-[#F3E8FF]">
                Green Hand — 전류 충전 및 동력 전달
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#F3E8FF]/75">
                전원 콘센트에서 전기를 흡수해 일정 시간 손바닥에 저장한 뒤, 전력이 끊긴 Playcare의
                보안 문과 발전 회로에 전류를 전달합니다. 기본 탐색 구역(GNB, Hero, 세계관, 미디어)에서
                클릭 시 초록빛 전기 스파크를 방출합니다.
              </p>
            </div>

            {/* Interactive Circuit Simulation Strip */}
            <div className="mt-8 rounded-lg border border-[#4ADE80]/25 bg-[#0A0812] p-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#F3E8FF]">전류 저장 상태</p>
                  <p className="mt-0.5 font-mono text-xs tabular-nums text-[#4ADE80]">
                    {greenCharged ? 'CHARGED · 100% ACTIVE' : 'STANDBY · 0%'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleGreenTest}
                  className="inline-flex items-center gap-2 rounded-md border border-[#4ADE80]/50 bg-[#14532D]/40 px-4 py-2 text-xs font-semibold text-[#DCFCE7] transition-colors hover:bg-[#166534]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4ADE80] whitespace-nowrap shrink-0"
                >
                  <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>전류 충전 테스트</span>
                </button>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#141024]">
                <div
                  className={`h-full rounded-full bg-[#4ADE80] transition-all duration-300 ${
                    greenCharged ? 'w-full opacity-100' : 'w-0 opacity-40'
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Card 2: Flare Hand (Compact Threat Light Card — switches cursor to Flare Hand on hover) */}
          <div
            onMouseEnter={() => onCursorModeChange('flare')}
            onMouseLeave={() => onCursorModeChange('green')}
            className="flex flex-col justify-between rounded-xl border border-[#9333EA]/20 bg-[#141024] p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-medium tracking-wider text-[#FB923C]">
                  THREAT ILLUMINATION · 주황색 손
                </span>
                <Flame className="h-5 w-5 text-[#FB923C]" aria-hidden="true" />
              </div>

              <h3 className="mt-3 font-display text-2xl font-bold text-[#F3E8FF]">
                Flare Hand — 어둠 속 조명탄 발사
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#F3E8FF]/75">
                전력이 완전히 소실된 구역으로 주황색 조명탄을 발사해 어둠 속에 숨은 위협을 포착하고
                경로를 밝힙니다. 이 영역 또는 하단 위협 보스 섹션 진입 시 커서가 자동으로 전환됩니다.
              </p>
            </div>

            {/* Mini Dark Corridor Flare Test */}
            <div
              data-flare-fire="true"
              onClick={handleFlareTest}
              className="mt-8 relative overflow-hidden rounded-lg border border-[#FB923C]/25 bg-[#07050E] p-4"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-500"
                style={{
                  opacity: flareLit ? 1 : 0,
                  background:
                    'radial-gradient(circle at 80% 50%, rgba(251, 146, 60, 0.48), rgba(234, 88, 12, 0.16) 55%, transparent 80%)',
                }}
              />
              <div className="relative z-10 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#F3E8FF]">조명탄 점화</p>
                  <p className="mt-0.5 font-mono text-xs tabular-nums text-[#FB923C]">
                    {flareLit ? 'FLARE BURNING · ILLUMINATED' : 'DARKNESS · READY'}
                  </p>
                </div>
                <button
                  type="button"
                  data-flare-fire="true"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleFlareTest();
                  }}
                  className="inline-flex items-center gap-2 rounded-md border border-[#FB923C]/50 bg-[#7C2D12]/40 px-4 py-2 text-xs font-semibold text-[#FFEDD5] transition-colors hover:bg-[#9A3412]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FB923C] whitespace-nowrap shrink-0"
                >
                  <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>조명탄 발사</span>
                </button>
              </div>
            </div>
          </div>

          {/* Card 3: Gas Mask (Full-width Survival Tool Strip) */}
          <div className="rounded-xl border border-[#9333EA]/20 bg-[#141024] p-6 sm:p-8 lg:col-span-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3">
                  <ShieldAlert className="h-5 w-5 text-[#C084FC]" aria-hidden="true" />
                  <span className="text-xs font-medium tracking-wider text-[#C084FC]">
                    RESPIRATORY PROTECTION · 방독면
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#F3E8FF]">
                  Gas Mask — Red Smoke 독성 수면 가스 차단
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#F3E8FF]/75">
                  캣냅이 보육원 전역에 살포하는 붉은 수면 가스 Red Smoke는 환각과 깊은 수면을 유발합니다.
                  방독면 착용 시 붉은 안개 속에서도 의식을 유지하고 시야를 확보할 수 있습니다.
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={handleMaskToggle}
                    onMouseEnter={() => onCursorModeChange('gasmask')}
                    onMouseLeave={() => onCursorModeChange('green')}
                    aria-pressed={maskEquipped}
                    className={`inline-flex items-center gap-2 rounded-md border px-5 py-2.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C084FC] whitespace-nowrap shrink-0 ${
                      maskEquipped
                        ? 'border-[#9333EA] bg-[#9333EA] text-white'
                        : 'border-[#9333EA]/45 bg-[#0A0812] text-[#F3E8FF] hover:border-[#9333EA]'
                    }`}
                  >
                    <span>{maskEquipped ? '방독면 해제하기' : '방독면 착용 시야 확인'}</span>
                  </button>
                </div>
              </div>

              {/* Visor Preview Window */}
              <div className="lg:col-span-5">
                <div className="relative h-44 overflow-hidden rounded-lg border border-[#9333EA]/25 bg-[#0A0812]">
                  {/* Background Hallway Shapes */}
                  <svg viewBox="0 0 420 180" className="h-full w-full object-cover" aria-hidden="true">
                    <rect width="420" height="180" fill="#0B0815" />
                    <path d="M40 20 L130 60 H290 L380 20" fill="none" stroke="#4C1D95" strokeOpacity="0.45" />
                    <path d="M40 160 L130 120 H290 L380 160" fill="none" stroke="#4C1D95" strokeOpacity="0.45" />
                    <rect x="175" y="65" width="70" height="55" fill="#141024" stroke="#9333EA" strokeOpacity="0.4" />
                    <text
                      x="210"
                      y="98"
                      textAnchor="middle"
                      fill="#E9D5FF"
                      fontFamily="Oswald, sans-serif"
                      fontSize="14"
                      letterSpacing="2"
                    >
                      EXIT ROUTE
                    </text>
                  </svg>

                  {/* Red Smoke Haze Overlay (clears when mask is equipped) */}
                  <div
                    className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                      maskEquipped ? 'opacity-10' : 'opacity-90'
                    }`}
                    style={{
                      background:
                        'radial-gradient(circle at 35% 60%, rgba(220, 38, 38, 0.72), rgba(127, 29, 29, 0.65) 50%, rgba(10, 8, 18, 0.75) 100%)',
                    }}
                  />

                  {/* Mask Goggle Rim Frame when equipped */}
                  {maskEquipped && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-lg border-4 border-[#1F1A36] shadow-[inset_0_0_28px_rgba(0,0,0,0.9)]"
                    />
                  )}

                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-[#0A0812]/80 px-4 py-2 font-mono text-xs text-[#F3E8FF]/80">
                    <span>{maskEquipped ? 'FILTER ACTIVE · VISION CLEAR' : 'HAZARD · RED SMOKE DENSE'}</span>
                    <span className="tabular-nums">{maskEquipped ? 'O2 99%' : 'TOXIN HIGH'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
