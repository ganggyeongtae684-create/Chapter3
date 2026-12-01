import { ArrowDown, Volume2, VolumeX } from 'lucide-react';

interface HeroSectionProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export function HeroSection({ soundEnabled, onToggleSound }: HeroSectionProps) {
  return (
    <section id="top" className="relative z-20 border-b border-[#9333EA]/15 pt-10 pb-16 lg:pt-16 lg:pb-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Title, Core Message, Primary CTA & Sound Switch */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-medium tracking-widest text-[#C084FC]">
                POPPY PLAYTIME · SINGLE-CHAPTER PROMOTION
              </p>

              <h1
                className="mt-4 font-display font-bold tracking-tight text-[#F3E8FF] leading-[1.02]"
                style={{ fontSize: 'clamp(2.5rem, 4.8vw, 4.25rem)', textWrap: 'balance' }}
              >
                CHAPTER 3: DEEP SLEEP
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F3E8FF]/85 sm:text-lg">
                달콤한 잠의 유혹, 붉은 연기 속에 숨겨진 버려진 보육원의 끔찍한 진실을 마주하라.
              </p>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#F3E8FF]/60">
                1990년대 Playtime Co. 지하 깊숙이 세워졌던 보육원 Playcare. 아이들의 웃음이 멈춘 자리에는
                수면 가스 Red Smoke와 어둠 속 시선만이 남아 있습니다. 화면 어디든 클릭해 Green Hand의 전기
                스파크를 체험하며 어둠을 헤쳐 나가세요.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#about"
                className="inline-flex items-center gap-2.5 rounded-md bg-[#9333EA] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7E22CE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C084FC] whitespace-nowrap shrink-0"
              >
                <span>보육원 기록 탐색하기</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onToggleSound}
                aria-pressed={soundEnabled}
                className={`inline-flex items-center gap-2 rounded-md border px-5 py-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C084FC] whitespace-nowrap shrink-0 ${
                  soundEnabled
                    ? 'border-[#9333EA] bg-[#141024] text-[#F3E8FF]'
                    : 'border-[#9333EA]/30 bg-[#141024]/60 text-[#F3E8FF]/75 hover:border-[#9333EA]/60 hover:text-[#F3E8FF]'
                }`}
              >
                {soundEnabled ? (
                  <Volume2 className="h-4 w-4 text-[#C084FC]" aria-hidden="true" />
                ) : (
                  <VolumeX className="h-4 w-4 text-[#F3E8FF]/60" aria-hidden="true" />
                )}
                <span>{soundEnabled ? '배경 사운드: 켜짐' : '배경 사운드: 꺼짐'}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Playcare Orphanage Entrance Visual */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[340px] overflow-hidden rounded-xl border border-[#9333EA]/25 bg-[#141024]">
              <img
                src={`${import.meta.env.BASE_URL}assets/aistudio/_____2026-11-24_151622_2d2f32a9.png`}
                alt="붉은 연기 경보 구역 복도 어둠 속에서 눈동자만 빛나는 캣냅의 실루엣"
                referrerPolicy="no-referrer"
                draggable={false}
                className="h-full w-full object-cover object-center select-none"
              />

              {/* CRT Scanline & Vignette Overlay */}
              <div className="vhs-scanlines absolute inset-0 opacity-65" />
              <div className="vhs-vignette absolute inset-0" />

              {/* Bottom Editorial Caption inside frame */}
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 bg-gradient-to-t from-[#0A0812] via-[#0A0812]/80 to-transparent px-5 py-4 text-xs text-[#F3E8FF]/80">
                <span className="font-mono tabular-nums tracking-wide text-[#F3E8FF]/70">
                  SECTOR 00 · PLAYCARE DOME ENTRANCE
                </span>
                <span className="text-[#FCA5A5]">붉은 연기 경보 구역</span>
              </div>
            </div>
          </div>
        </div>

        {/* Unboxed Metadata Row (Zero-Pill Discipline) */}
        <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#9333EA]/15 pt-6 text-xs text-[#F3E8FF]/60">
          <span>대상 작품: Mob Entertainment — Poppy Playtime: Chapter 3</span>
          <span aria-hidden="true">·</span>
          <span>배경 무대: Playcare 지하 보육원 (1995)</span>
          <span aria-hidden="true">·</span>
          <span>인터랙션: Green Hand 탐색 및 Flare Hand 위협 조명</span>
        </div>
      </div>
    </section>
  );
}
