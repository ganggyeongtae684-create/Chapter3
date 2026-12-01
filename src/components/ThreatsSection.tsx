import { useEffect, useRef, useState } from 'react';
import { Flame, Eye } from 'lucide-react';
import type { CursorHandMode } from './GrabPackCursor';
import { soundEngine } from '../utils/soundEngine';

const DELIGHT_HORROR_RAW_SRC = '/assets/aistudio/images_8612ef26.jpeg';

interface ThreatsSectionProps {
  onCursorModeChange: (mode: CursorHandMode) => void;
}

export function ThreatsSection({ onCursorModeChange }: ThreatsSectionProps) {
  // CatNap Spotlight & Flare State
  const catnapRef = useRef<HTMLDivElement | null>(null);
  const [catnapSpot, setCatnapSpot] = useState<{ x: number; y: number; hovering: boolean }>({
    x: 50,
    y: 45,
    hovering: false,
  });
  const [catnapFlareActive, setCatnapFlareActive] = useState(false);

  // Miss Delight Glitch & Inversion State
  const [delightHovered, setDelightHovered] = useState(false);
  const [delightLocked, setDelightLocked] = useState(false);
  const [delightGlitching, setDelightGlitching] = useState(false);
  const [delightHorrorSrc, setDelightHorrorSrc] = useState<string>(DELIGHT_HORROR_RAW_SRC);

  const isDelightRevealed = delightHovered || delightLocked;

  // Strip exterior white background from the Miss Delight horror JPEG while preserving teeth/eyes
  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        if (!w || !h) return;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;
        const visited = new Uint8Array(w * h);
        const queue = new Int32Array(w * h);
        let head = 0;
        let tail = 0;

        const isNearWhite = (idx: number) => {
          const p = idx * 4;
          const r = data[p];
          const g = data[p + 1];
          const b = data[p + 2];
          return r >= 228 && g >= 228 && b >= 228;
        };

        const enqueue = (x: number, y: number) => {
          if (x < 0 || x >= w || y < 0 || y >= h) return;
          const idx = y * w + x;
          if (visited[idx]) return;
          if (!isNearWhite(idx)) return;
          visited[idx] = 1;
          queue[tail++] = idx;
        };

        // Seed BFS from all 4 outer edges
        for (let x = 0; x < w; x++) {
          enqueue(x, 0);
          enqueue(x, h - 1);
        }
        for (let y = 0; y < h; y++) {
          enqueue(0, y);
          enqueue(w - 1, y);
        }

        while (head < tail) {
          const idx = queue[head++];
          data[idx * 4 + 3] = 0;
          const x = idx % w;
          const y = (idx - x) / w;
          enqueue(x + 1, y);
          enqueue(x - 1, y);
          enqueue(x, y + 1);
          enqueue(x, y - 1);
        }

        // Soften 1px fringe adjacent to removed background
        for (let y = 1; y < h - 1; y++) {
          for (let x = 1; x < w - 1; x++) {
            const idx = y * w + x;
            if (visited[idx]) continue;
            const hasBgNeighbor =
              visited[idx - 1] || visited[idx + 1] || visited[idx - w] || visited[idx + w];
            if (hasBgNeighbor) {
              const p = idx * 4;
              const lum = (data[p] + data[p + 1] + data[p + 2]) / 3;
              if (lum > 200) {
                data[p + 3] = Math.round(data[p + 3] * 0.45);
              }
            }
          }
        }

        ctx.putImageData(imageData, 0, 0);
        const resultUrl = canvas.toDataURL('image/png');
        if (!cancelled) {
          setDelightHorrorSrc(resultUrl);
        }
      } catch {
        // Fallback to raw image if canvas access fails
      }
    };
    img.src = DELIGHT_HORROR_RAW_SRC;
    return () => {
      cancelled = true;
    };
  }, []);

  const handleCatnapPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = catnapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCatnapSpot({ x, y, hovering: true });
  };

  const triggerCatnapFlare = () => {
    soundEngine.playFlareLaunch();
    setCatnapFlareActive(true);
    setTimeout(() => {
      setCatnapFlareActive(false);
    }, 1800);
  };

  const triggerDelightReveal = (enter: boolean) => {
    setDelightHovered(enter);
    if (enter) {
      soundEngine.playVhsGlitch();
      setDelightGlitching(true);
      setTimeout(() => setDelightGlitching(false), 320);
    }
  };

  const handleDelightClick = () => {
    soundEngine.playFlareLaunch();
    soundEngine.playVhsGlitch();
    setDelightGlitching(true);
    setDelightLocked((prev) => !prev);
    setTimeout(() => setDelightGlitching(false), 360);
  };

  return (
    <section
      id="threats"
      onMouseEnter={() => onCursorModeChange('flare')}
      onMouseLeave={() => onCursorModeChange('green')}
      className="relative z-20 border-b border-[#9333EA]/15 bg-[#07050E] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest text-[#FB923C]">
              03. THREATS IN THE DARK
            </p>
            <h2
              className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F3E8FF] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              붉은 연기와 어둠 속에 숨은 위협
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#F3E8FF]/75">
              이 구역에 진입하면 커서가 주황색 Flare Hand로 전환됩니다. 실루엣 위로 마우스를
              비추어 제한된 영역을 조명하거나, 클릭으로 조명탄을 발사해 감춰진 본모습을 드러내세요.
            </p>
          </div>

          <div className="text-xs text-[#FB923C]">
            <span>Flare Hand 자동 활성화 구역</span>
            <span className="mx-2 text-[#F3E8FF]/40" aria-hidden="true">·</span>
            <span className="text-[#F3E8FF]/70">호버 조명 및 클릭 조명탄 발사</span>
          </div>
        </div>

        {/* Two Interactive Boss Chambers */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2">
          {/* Chamber 1: Main Boss - CatNap */}
          <article className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#9333EA]/25 bg-[#141024]">
            <div
              ref={catnapRef}
              data-flare-fire="true"
              onPointerMove={handleCatnapPointerMove}
              onPointerLeave={() => setCatnapSpot((prev) => ({ ...prev, hovering: false }))}
              onClick={triggerCatnapFlare}
              className="relative h-[420px] w-full overflow-hidden bg-[#05030A]"
            >
              {/* Layer 1 (Default): Pitch-Dark Shadow + Faintly Glowing White Eyes */}
              <div className="absolute inset-0 flex items-end justify-center bg-[radial-gradient(circle_at_50%_64%,rgba(69,10,10,0.16),rgba(8,5,14,0.94)_56%,#030206_100%)] pt-4">
                <div className="relative h-full w-fit mx-auto flex items-end justify-center">
                  {/* Pitch-black Blurred Silhouette barely visible in darkness */}
                  <img
                    src="/assets/aistudio/R1liyJbmS2BA3Um9TBC0kcH8fC9u8ZYKr2OgNXt6UABasLTzFeEYsDCNSf824if7pbhEMF6SNc819yPvVdnwkA_49140921.webp"
                    alt="짙은 어둠과 붉은 연기 속에 눈동자만 희미하게 빛나는 캣냅 실루엣"
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className="h-full w-auto max-w-none select-none object-contain blur-md brightness-0 opacity-20"
                  />

                  {/* Faintly Glowing Blurred White Ring Pupils Piercing the Darkness */}
                  <img
                    src="/assets/aistudio/R1liyJbmS2BA3Um9TBC0kcH8fC9u8ZYKr2OgNXt6UABasLTzFeEYsDCNSf824if7pbhEMF6SNc819yPvVdnwkA_49140921.webp"
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className="animate-catnap-blink pointer-events-none absolute inset-0 h-full w-full select-none object-contain blur-[1.5px] opacity-50 brightness-110 contrast-150"
                    style={{
                      WebkitMaskImage:
                        'radial-gradient(circle 6.5% at 20% 18.5%, rgba(0,0,0,1) 20%, rgba(0,0,0,0) 100%), radial-gradient(circle 6.5% at 32% 16.5%, rgba(0,0,0,1) 20%, rgba(0,0,0,0) 100%)',
                      maskImage:
                        'radial-gradient(circle 6.5% at 20% 18.5%, rgba(0,0,0,1) 20%, rgba(0,0,0,0) 100%), radial-gradient(circle 6.5% at 32% 16.5%, rgba(0,0,0,1) 20%, rgba(0,0,0,0) 100%)',
                    }}
                  />
                </div>
              </div>

              {/* Subtle Low-Key Red Smoke Mist at Floor */}
              <svg
                viewBox="0 0 600 460"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              >
                <g className="animate-smoke-drift" opacity="0.28">
                  <ellipse cx="180" cy="410" rx="185" ry="64" fill="#450A0A" />
                  <ellipse cx="420" cy="422" rx="195" ry="68" fill="#7F1D1D" />
                  <ellipse cx="300" cy="448" rx="270" ry="48" fill="#991B1B" opacity="0.45" />
                </g>
              </svg>

              {/* Layer 2 (Barely Visible Blur on Hover Before Flare -> Sharp Full-Detail on Flare Hit) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-end justify-center pt-4 transition-opacity duration-300"
                style={{
                  opacity: catnapFlareActive || catnapSpot.hovering ? 1 : 0,
                  background: catnapFlareActive
                    ? 'radial-gradient(circle at 50% 45%, rgba(251, 146, 60, 0.34), rgba(59, 7, 100, 0.45) 60%, rgba(9, 6, 18, 0.96) 100%)'
                    : 'radial-gradient(circle at 50% 45%, rgba(147, 51, 234, 0.14), rgba(15, 10, 26, 0.5) 60%, rgba(5, 3, 10, 0.96) 100%)',
                  WebkitMaskImage: catnapFlareActive
                    ? 'none'
                    : `radial-gradient(circle 165px at ${catnapSpot.x}% ${catnapSpot.y}%, rgba(0,0,0,1) 25%, rgba(0,0,0,0.45) 60%, rgba(0,0,0,0) 100%)`,
                  maskImage: catnapFlareActive
                    ? 'none'
                    : `radial-gradient(circle 165px at ${catnapSpot.x}% ${catnapSpot.y}%, rgba(0,0,0,1) 25%, rgba(0,0,0,0.45) 60%, rgba(0,0,0,0) 100%)`,
                }}
              >
                <img
                  src="/assets/aistudio/R1liyJbmS2BA3Um9TBC0kcH8fC9u8ZYKr2OgNXt6UABasLTzFeEYsDCNSf824if7pbhEMF6SNc819yPvVdnwkA_49140921.webp"
                  alt=""
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className={`h-full w-auto max-w-none select-none object-contain transition-all duration-300 ${
                    catnapFlareActive
                      ? 'blur-none opacity-100 brightness-110 contrast-110 drop-shadow-[0_0_24px_rgba(251,146,60,0.45)]'
                      : 'blur-md opacity-20 brightness-[0.4] contrast-110'
                  }`}
                />
              </div>

              {/* Orange Flare Full-Chamber Flash Overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-500"
                style={{
                  opacity: catnapFlareActive ? 0.35 : 0,
                  background: 'radial-gradient(circle at 50% 42%, #FB923C, transparent 78%)',
                }}
              />

              <div className="vhs-scanlines absolute inset-0 opacity-50" />

              {/* Bottom Chamber Caption */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#05030A] via-[#05030A]/80 to-transparent px-5 py-4 text-xs">
                <span className="font-mono text-[#FB923C]">
                  {catnapFlareActive ? 'FLARE HIT · FULL SILHOUETTE EXPOSED' : 'HOVER TO ILLUMINATE · CLICK TO FLARE'}
                </span>
                <span className="text-[#F3E8FF]/65">MAIN BOSS</span>
              </div>
            </div>

            {/* Card Footer Info & Accessible Button */}
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-medium tracking-wider text-[#C084FC]">
                    EXPERIMENT 1188 · 메인 보스
                  </span>
                  <span className="font-mono text-xs text-[#FCA5A5]">RED SMOKE CARRIER</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#F3E8FF]">
                  캣냅 (CatNap)
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#F3E8FF]/75">
                  짙은 붉은 연기 속에서 거대한 실루엣과 빛나는 하얀 눈동자만 드러냅니다. Flare Hand로
                  가까이 비추면 기괴한 입매와 뼈대 일부가 드러나며, 클릭으로 조명탄을 발사하면 전체 윤곽이
                  일시적으로 노출됩니다.
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#9333EA]/15 pt-4">
                <span className="text-xs text-[#F3E8FF]/55">
                  실루엣 영역 클릭 시 조명탄 섬광 연출
                </span>
                <button
                  type="button"
                  data-flare-fire="true"
                  onClick={triggerCatnapFlare}
                  className="inline-flex items-center gap-2 rounded-md border border-[#FB923C]/50 bg-[#7C2D12]/35 px-4 py-2 text-xs font-semibold text-[#FFEDD5] transition-colors hover:bg-[#9A3412]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FB923C] whitespace-nowrap shrink-0"
                >
                  <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>조명탄 발사</span>
                </button>
              </div>
            </div>
          </article>

          {/* Chamber 2: Sub Boss - Miss Delight */}
          <article className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#9333EA]/25 bg-[#141024]">
            <div
              onMouseEnter={() => triggerDelightReveal(true)}
              onMouseLeave={() => triggerDelightReveal(false)}
              onClick={handleDelightClick}
              className="relative h-[420px] w-full overflow-hidden bg-[#05030A]"
            >
              {/* Layer 1 (Default): Gentle 1990s Schoolteacher Poster */}
              <div
                className={`absolute inset-0 flex items-center justify-center bg-gradient-to-b from-[#1E1B4B] to-[#0F0B1E] p-6 transition-opacity duration-150 ${
                  isDelightRevealed ? 'opacity-0' : 'opacity-100'
                }`}
              >
                <div className="relative flex h-full w-full max-w-[360px] flex-col items-center justify-between overflow-hidden rounded-md border-2 border-[#FDE68A]/35 bg-[#171329] px-4 pt-3 pb-2 shadow-inner">
                  <p className="font-display text-sm tracking-[0.22em] text-[#FDE68A]/85">
                    PLAYCARE SCHOOL · CLASSROOM
                  </p>
                  <div className="relative flex-1 w-full flex items-end justify-center overflow-hidden pt-2">
                    <img
                      src="/assets/aistudio/hB9p930cuej18CQarvlsBnlYx1in2ixPaRqTi3xP7ieYddIpDCaLX7e0saijnxnFeh1IUT121ds9MvTGRt5p6w_a2bdf47d.webp"
                      alt="온화하고 단정한 보육원 선생님 포스터로 위장한 미스 딜라이트"
                      referrerPolicy="no-referrer"
                      draggable={false}
                      className="h-full w-auto max-w-full select-none object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.45)]"
                    />
                  </div>
                </div>
              </div>

              {/* Layer 2 (Inverted on Hover / Click Lock): Broken Face & Weapon "Barb" */}
              <div
                className={`absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_50%_42%,rgba(153,27,27,0.45),rgba(20,16,36,0.92)_55%,#05030A_100%)] p-6 transition-opacity duration-150 ${
                  isDelightRevealed ? 'opacity-100' : 'opacity-0'
                } ${delightGlitching ? 'animate-vhs-glitch' : ''}`}
              >
                <div className="relative flex h-full w-full max-w-[360px] flex-col items-center justify-between overflow-hidden rounded-md border-2 border-[#DC2626]/55 bg-[#0B0814]/90 px-4 pt-3 pb-2">
                  <p className="font-display text-sm tracking-[0.22em] text-[#FCA5A5]/85">
                    PLAYCARE SCHOOL · LOCKDOWN
                  </p>
                  <div className="relative flex-1 w-full flex items-end justify-center overflow-hidden pt-2">
                    <img
                      src={delightHorrorSrc}
                      alt="얼굴이 깨지고 무기 Barb를 든 미스 딜라이트의 본모습"
                      referrerPolicy="no-referrer"
                      draggable={false}
                      className="h-full w-auto max-w-full select-none object-contain brightness-95 contrast-115 drop-shadow-[0_0_20px_rgba(220,38,38,0.4)]"
                    />
                  </div>
                </div>
              </div>

              {/* VHS Glitch Horizontal Distortion Bars when inverting */}
              {delightGlitching && (
                <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                  <div className="absolute top-[22%] inset-x-0 h-3 bg-[#FB923C]/45" />
                  <div className="absolute top-[54%] inset-x-0 h-5 bg-[#9333EA]/55" />
                  <div className="absolute top-[78%] inset-x-0 h-2 bg-white/40" />
                </div>
              )}

              <div className="vhs-scanlines absolute inset-0 opacity-60" />

              {/* Bottom Chamber Caption */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#05030A] via-[#05030A]/80 to-transparent px-5 py-4 text-xs">
                <span className={`font-mono ${isDelightRevealed ? 'text-[#FCA5A5]' : 'text-[#FDE68A]'}`}>
                  {isDelightRevealed ? 'VHS GLITCH · TRUE FORM & BARB' : 'HOVER OR CLICK TO DISTORT POSTER'}
                </span>
                <span className="text-[#F3E8FF]/65">SUB BOSS</span>
              </div>
            </div>

            {/* Card Footer Info & Accessible Button */}
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-medium tracking-wider text-[#C084FC]">
                    PLAYCARE SCHOOL · 서브 보스
                  </span>
                  <span className="font-mono text-xs text-[#FDE68A]">WEAPON: BARB</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#F3E8FF]">
                  미스 딜라이트 (Miss Delight)
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#F3E8FF]/75">
                  평소에는 보육원 학교의 온화하고 단정한 선생님 포스터 모습으로 위장하고 있습니다.
                  마우스 호버 또는 플레어 조명 시 지직거리는 VHS 노이즈와 함께 얼굴이 깨지고 무기 Barb를
                  든 기괴한 본모습으로 반전됩니다.
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#9333EA]/15 pt-4">
                <span className="text-xs text-[#F3E8FF]/55">
                  클릭 시 본모습 고정 상태 전환
                </span>
                <button
                  type="button"
                  onClick={handleDelightClick}
                  aria-pressed={delightLocked}
                  className="inline-flex items-center gap-2 rounded-md border border-[#9333EA]/50 bg-[#1E1633] px-4 py-2 text-xs font-semibold text-[#F3E8FF] transition-colors hover:bg-[#9333EA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C084FC] whitespace-nowrap shrink-0"
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{delightLocked ? '포스터 상태로 복원' : '본모습 반전 고정'}</span>
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
