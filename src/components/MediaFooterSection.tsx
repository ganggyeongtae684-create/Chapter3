import { useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

interface MediaReel {
  id: string;
  label: string;
  title: string;
  duration: string;
  description: string;
  quote: string;
  youtubeUrl: string;
}

const MEDIA_REELS: MediaReel[] = [
  {
    id: 'launch-trailer',
    label: 'REEL 01 · 공식 런칭 트레일러',
    title: 'Poppy Playtime: Chapter 3 — Deep Sleep Launch Trailer',
    duration: '02:34',
    description:
      'Playcare 보육원 입구에서 시작해 붉은 연기 속으로 빨려 들어가는 주인공과, 어둠 속에서 모습을 드러내는 캣냅의 첫 등장을 확인할 수 있습니다.',
    quote: '"Leave Playcare, or I\'m coming for you."',
    youtubeUrl: 'https://www.youtube.com/watch?v=csD8OYxl2Cs',
  },
  {
    id: 'catnap-teaser',
    label: 'REEL 02 · 스마일링 크리터즈 회수 테이프',
    title: 'Smiling Critters Recall & Red Smoke Warning',
    duration: '01:48',
    description:
      '1990년대 Playtime Co.가 캣냅 인형을 리콜하며 배포한 기밀 안내 영상. 붉은 라벤더 향 수면 가스의 위험성이 기록되어 있습니다.',
    quote: '"Breath in the soothing scent of crimson lavender."',
    youtubeUrl: 'https://www.youtube.com/watch?v=s3_k03RC668',
  },
  {
    id: 'gameplay-preview',
    label: 'REEL 03 · GrabPack 2.0 실전 프리뷰',
    title: 'Playcare Power Grid & Flare Navigation',
    duration: '03:12',
    description:
      'Green Hand의 전류 전송 퍼즐과 Flare Hand를 활용한 보스 구역 시야 확보 메커니즘을 집약한 하이라이트 시퀀스입니다.',
    quote: '"In the dark, every spark buys another breath."',
    youtubeUrl: 'https://www.youtube.com/watch?v=csD8OYxl2Cs',
  },
];

export function MediaFooterSection() {
  const [activeReelId, setActiveReelId] = useState(MEDIA_REELS[0].id);

  const activeReel = MEDIA_REELS.find((r) => r.id === activeReelId) ?? MEDIA_REELS[0];

  const handleReelChange = (id: string) => {
    soundEngine.playVhsGlitch();
    setActiveReelId(id);
  };

  return (
    <>
      <section id="media" className="relative z-20 border-b border-[#9333EA]/15 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-widest text-[#C084FC]">
                04. OFFICIAL MEDIA & STORE
              </p>
              <h2
                className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F3E8FF] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                공식 트레일러 및 플레이 링크
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#F3E8FF]/75">
                탐색 구역으로 복귀하면서 커서가 다시 Green Hand로 전환되었습니다. Chapter 3의 공식
                영상 기록과 Steam 스토어 페이지를 통해 본편을 확인하세요.
              </p>
            </div>

            <a
              href="https://store.steampowered.com/app/2555190/Poppy_Playtime__Chapter_3/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[#9333EA] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7E22CE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C084FC] whitespace-nowrap shrink-0"
            >
              <span>STEAM 스토어에서 플레이</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Trailer Reel Viewport */}
            <div className="lg:col-span-7">
              <div className="relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden rounded-xl border border-[#9333EA]/25 bg-[#141024] p-6 sm:p-8">
                {/* Atmospheric Film Still Background */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(circle at 75% 25%, rgba(147, 51, 234, 0.28), rgba(20, 16, 36, 0.92) 55%, rgba(10, 8, 18, 1) 100%)',
                  }}
                />
                <div className="vhs-scanlines absolute inset-0 opacity-50" />

                <div className="relative z-10 flex items-center justify-between gap-4 font-mono text-xs text-[#C084FC]">
                  <span>{activeReel.label}</span>
                  <span className="tabular-nums text-[#F3E8FF]/70">{activeReel.duration}</span>
                </div>

                <div className="relative z-10 my-8">
                  <h3 className="font-display text-2xl font-bold text-[#F3E8FF] sm:text-3xl">
                    {activeReel.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#F3E8FF]/80">
                    {activeReel.description}
                  </p>
                  <p className="mt-5 font-mono text-xs italic text-[#FCA5A5]">
                    {activeReel.quote}
                  </p>
                </div>

                <div className="relative z-10 flex flex-wrap items-center gap-4 border-t border-[#9333EA]/20 pt-5">
                  <a
                    href={activeReel.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundEngine.playElectricSpark()}
                    className="inline-flex items-center gap-2 rounded-md border border-[#9333EA]/50 bg-[#0A0812] px-4 py-2 text-xs font-semibold text-[#F3E8FF] transition-colors hover:border-[#9333EA] hover:bg-[#1E1633] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C084FC] whitespace-nowrap shrink-0"
                  >
                    <Play className="h-3.5 w-3.5 text-[#C084FC]" aria-hidden="true" />
                    <span>공식 유튜브 영상 보러가기</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#C084FC]" aria-hidden="true" />
                  </a>

                  <a
                    href="https://www.youtube.com/@MobEntertainment"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C084FC] hover:text-[#F3E8FF] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Mob Entertainment 공식 채널</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Reel Selector & Release Facts */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              <div className="flex flex-col gap-3">
                {MEDIA_REELS.map((reel) => {
                  const selected = reel.id === activeReel.id;
                  return (
                    <button
                      key={reel.id}
                      type="button"
                      onClick={() => handleReelChange(reel.id)}
                      aria-pressed={selected}
                      className={`rounded-lg border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C084FC] ${
                        selected
                          ? 'border-[#9333EA] bg-[#141024]'
                          : 'border-[#9333EA]/15 bg-[#141024]/40 hover:border-[#9333EA]/45'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4 font-mono text-xs">
                        <span className="text-[#C084FC]">{reel.label}</span>
                        <span className="tabular-nums text-[#F3E8FF]/55">{reel.duration}</span>
                      </div>
                      <p className="mt-1.5 text-sm font-semibold text-[#F3E8FF]">
                        {reel.title}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Release Specifications Table */}
              <div className="rounded-lg border border-[#9333EA]/20 bg-[#141024]/70 p-5">
                <dl className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <dt className="text-[#F3E8FF]/50">원작 개발사</dt>
                    <dd className="mt-1 font-medium text-[#F3E8FF]">Mob Entertainment</dd>
                  </div>
                  <div>
                    <dt className="text-[#F3E8FF]/50">챕터 부제</dt>
                    <dd className="mt-1 font-medium text-[#F3E8FF]">Chapter 3: Deep Sleep</dd>
                  </div>
                  <div>
                    <dt className="text-[#F3E8FF]/50">플랫폼</dt>
                    <dd className="mt-1 font-medium text-[#F3E8FF]">PC (Steam) · Console</dd>
                  </div>
                  <div>
                    <dt className="text-[#F3E8FF]/50">장르</dt>
                    <dd className="mt-1 font-medium text-[#F3E8FF]">1인칭 호러 어드벤처</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Attribution & Unofficial Fan-Made Disclaimer Footer */}
      <footer className="relative z-20 bg-[#0A0812] py-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 md:flex-row md:items-center">
          <div>
            <p className="font-display text-lg font-bold tracking-wider text-[#F3E8FF]">
              POPPY PLAYTIME: CHAPTER 3 - DEEP SLEEP
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#F3E8FF]/60">
              본 웹사이트는 교양 과제 콘셉트 기획을 바탕으로 제작된 비공식 팬 메이드 프로모션
              사이트입니다. 원작 게임 및 캐릭터 저작권은 Mob Entertainment에 있습니다.
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#F3E8FF]/50">
              위 웹페이지는 &apos;Google Gemini&apos; 와 &apos;Google AI Studio&apos;의 도움으로
              생성되었습니다.
            </p>
            <p className="mt-0.5 text-xs leading-relaxed text-[#F3E8FF]/50">
              Google Gemini(기획 구체화 및 기획안 생성) Google AI Studio(웹페이지 생성)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#F3E8FF]/65">
            <a href="#top" className="hover:text-[#F3E8FF] transition-colors whitespace-nowrap shrink-0">
              맨 위로
            </a>
            <a href="#about" className="hover:text-[#F3E8FF] transition-colors whitespace-nowrap shrink-0">
              세계관
            </a>
            <a href="#grabpack" className="hover:text-[#F3E8FF] transition-colors whitespace-nowrap shrink-0">
              신규 장비
            </a>
            <a href="#threats" className="hover:text-[#F3E8FF] transition-colors whitespace-nowrap shrink-0">
              어둠 속 위협
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
