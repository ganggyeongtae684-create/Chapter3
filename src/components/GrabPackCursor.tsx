import { useEffect, useRef, useState } from 'react';
import { soundEngine } from '../utils/soundEngine';

export type CursorHandMode = 'green' | 'flare' | 'gasmask';

interface SparkBurst {
  id: number;
  x: number;
  y: number;
  kind: 'green' | 'flare' | 'flare-shot' | 'gasmask';
}

interface GrabPackCursorProps {
  mode: CursorHandMode;
}

export function GrabPackCursor({ mode }: GrabPackCursorProps) {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const gunTimerRef = useRef<number | null>(null);
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isGunMorph, setIsGunMorph] = useState(false);
  const [bursts, setBursts] = useState<SparkBurst[]>([]);
  const [flareFlash, setFlareFlash] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine)');
    const updatePointer = () => {
      const fine = media.matches;
      setIsFinePointer(fine);
      if (fine) {
        document.body.classList.add('grabpack-cursor-active');
      } else {
        document.body.classList.remove('grabpack-cursor-active');
      }
    };
    updatePointer();
    media.addEventListener('change', updatePointer);
    return () => {
      media.removeEventListener('change', updatePointer);
      document.body.classList.remove('grabpack-cursor-active');
    };
  }, []);

  useEffect(() => {
    if (mode !== 'flare') {
      setIsGunMorph(false);
    }
  }, [mode]);

  useEffect(() => {
    let rafId = 0;
    let targetX = -100;
    let targetY = -100;

    const handleMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!isVisible) setIsVisible(true);

      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          if (cursorRef.current) {
            cursorRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
          }
          rafId = 0;
        });
      }
    };

    const handleLeave = () => setIsVisible(false);

    const handleDown = (e: PointerEvent) => {
      setIsPressed(true);
      const id = Date.now() + Math.random();
      const targetEl = e.target instanceof Element ? e.target : null;
      const isFlareFireTarget = Boolean(targetEl?.closest('[data-flare-fire="true"]'));

      if (mode === 'gasmask') {
        setBursts((prev) => [...prev.slice(-6), { id, x: e.clientX, y: e.clientY, kind: 'gasmask' }]);
      } else if (mode === 'green' && !isFlareFireTarget) {
        setBursts((prev) => [...prev.slice(-6), { id, x: e.clientX, y: e.clientY, kind: 'green' }]);
        soundEngine.playElectricSpark();
      } else {
        setBursts((prev) => [
          ...prev.slice(-6),
          { id, x: e.clientX, y: e.clientY, kind: 'flare-shot' },
        ]);

        if (gunTimerRef.current) window.clearTimeout(gunTimerRef.current);
        setIsGunMorph(false);
        requestAnimationFrame(() => {
          setIsGunMorph(true);
        });
        gunTimerRef.current = window.setTimeout(() => {
          setIsGunMorph(false);
        }, 520);

        soundEngine.playFlareLaunch();
        const pctX = (e.clientX / window.innerWidth) * 100;
        const pctY = (e.clientY / window.innerHeight) * 100;
        setFlareFlash({ x: pctX, y: pctY, active: true });
        setTimeout(() => {
          setFlareFlash((prev) => ({ ...prev, active: false }));
        }, 520);
      }

      setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 650);
    };

    const handleUp = () => setIsPressed(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerleave', handleLeave);
    window.addEventListener('pointerdown', handleDown);
    window.addEventListener('pointerup', handleUp);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerleave', handleLeave);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      if (rafId) cancelAnimationFrame(rafId);
      if (gunTimerRef.current) window.clearTimeout(gunTimerRef.current);
    };
  }, [isVisible, mode]);

  return (
    <>
      {/* Screen-wide temporary illumination when Flare Hand fires */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40 transition-opacity duration-500"
        style={{
          opacity: flareFlash.active ? 1 : 0,
          background: `radial-gradient(circle 480px at ${flareFlash.x}% ${flareFlash.y}%, rgba(251, 146, 60, 0.34), rgba(249, 115, 22, 0.12) 45%, transparent 78%)`,
        }}
      />

      {/* Click Effects: Green Electric Sparks, Flare Burst, OR Flying Flare Gun Projectile */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
        {bursts.map((burst) =>
          burst.kind === 'green' ? (
            <div
              key={burst.id}
              className="absolute -translate-x-1/2 -translate-y-1/2 animate-ping"
              style={{ left: burst.x, top: burst.y, animationDuration: '520ms' }}
            >
              <svg width="88" height="88" viewBox="0 0 88 88" fill="none">
                <circle cx="44" cy="44" r="10" fill="rgba(74, 222, 128, 0.35)" />
                <path
                  d="M44 8L48 26L62 16L52 34L76 32L56 44L74 58L52 54L56 76L44 58L30 74L36 52L12 56L32 42L14 26L36 34L32 14L44 26Z"
                  stroke="#4ADE80"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <circle cx="44" cy="44" r="4" fill="#DCFCE7" />
              </svg>
            </div>
          ) : burst.kind === 'flare-shot' ? (
            <div
              key={burst.id}
              className="absolute"
              style={{ left: burst.x, top: burst.y }}
            >
              {/* Muzzle Flash at Gun Barrel Tip */}
              <div className="absolute -left-6 -top-6 h-12 w-12 rounded-full bg-orange-400/60 blur-md animate-ping" />
              {/* Flying Flare Shell + Tracer Tail */}
              <div className="animate-flare-shot">
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none" className="-translate-x-1/2 -translate-y-1/2">
                  {/* Tracer Tail */}
                  <path
                    d="M46 46 L16 16"
                    stroke="#FB923C"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeOpacity="0.8"
                  />
                  <path
                    d="M36 36 L14 14"
                    stroke="#FFEDD5"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  {/* Glowing Flare Core */}
                  <circle cx="14" cy="14" r="11" fill="rgba(251, 146, 60, 0.45)" />
                  <circle cx="14" cy="14" r="5" fill="#FFF7ED" />
                </svg>
              </div>
              {/* Burst Halo */}
              <div className="h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/35 blur-xl animate-ping" />
            </div>
          ) : burst.kind === 'gasmask' ? (
            <div
              key={burst.id}
              className="absolute -translate-x-1/2 -translate-y-1/2 animate-ping"
              style={{ left: burst.x, top: burst.y, animationDuration: '450ms' }}
            >
              <div className="h-14 w-14 rounded-full border-2 border-[#C084FC]/70 bg-[#9333EA]/20" />
            </div>
          ) : (
            <div
              key={burst.id}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: burst.x, top: burst.y }}
            >
              <div className="h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-400/40 blur-xl animate-ping" />
              <svg
                width="104"
                height="104"
                viewBox="0 0 104 104"
                fill="none"
                className="-translate-x-1/2 -translate-y-1/2 animate-pulse"
              >
                <circle cx="52" cy="52" r="24" fill="rgba(251, 146, 60, 0.3)" />
                <circle cx="52" cy="52" r="9" fill="#FFEDD5" />
                <path
                  d="M52 4V24M52 80V100M4 52H24M80 52H100M18 18L32 32M72 72L86 86M86 18L72 32M32 72L18 86"
                  stroke="#FB923C"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          )
        )}
      </div>

      {/* Custom GrabPack Hand Cursor (desktop fine-pointer only) */}
      {isFinePointer && (
        <div
          ref={cursorRef}
          aria-hidden="true"
          className={`pointer-events-none fixed top-0 left-0 z-[60] -translate-x-2 -translate-y-2 transition-opacity duration-150 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div
            className={`transition-transform duration-100 ${isGunMorph ? 'animate-gun-recoil' : ''}`}
            style={{
              transform: !isGunMorph && isPressed ? 'scale(0.88) rotate(-6deg)' : undefined,
            }}
          >
            {mode === 'gasmask' ? (
              /* Gas Mask Cursor (Hovering Gas Mask Toggle) */
              <div className="relative -translate-x-2 -translate-y-2">
                <div className="absolute -inset-2 rounded-full bg-purple-500/25 blur-md" />
                <svg width="42" height="42" viewBox="0 0 42 42" fill="none">
                  {/* Head straps */}
                  <path
                    d="M7 16C7 9.5 13.5 5 21 5C28.5 5 35 9.5 35 16"
                    stroke="#A855F7"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  {/* Mask Main Shell */}
                  <path
                    d="M8 16C8 11.5 13 9 21 9C29 9 34 11.5 34 16V24C34 30.5 28.5 35 21 35C13.5 35 8 30.5 8 24V16Z"
                    fill="#141024"
                    stroke="#C084FC"
                    strokeWidth="1.6"
                  />
                  {/* Twin Goggle Lenses */}
                  <circle cx="15" cy="18.5" r="4.5" fill="#0A0812" stroke="#E9D5FF" strokeWidth="1.4" />
                  <circle cx="27" cy="18.5" r="4.5" fill="#0A0812" stroke="#E9D5FF" strokeWidth="1.4" />
                  <circle cx="14" cy="17.5" r="1.4" fill="#C084FC" />
                  <circle cx="26" cy="17.5" r="1.4" fill="#C084FC" />
                  {/* Side Filter Canisters */}
                  <rect x="3" y="21" width="6.5" height="9" rx="2" fill="#2E1065" stroke="#A855F7" strokeWidth="1.3" />
                  <rect x="32.5" y="21" width="6.5" height="9" rx="2" fill="#2E1065" stroke="#A855F7" strokeWidth="1.3" />
                  {/* Front Respirator Vent */}
                  <circle cx="21" cy="28.5" r="4.2" fill="#2E1065" stroke="#C084FC" strokeWidth="1.4" />
                  <line x1="18.5" y1="28.5" x2="23.5" y2="28.5" stroke="#F3E8FF" strokeWidth="1.2" />
                  <line x1="21" y1="26" x2="21" y2="31" stroke="#F3E8FF" strokeWidth="1.2" />
                </svg>
              </div>
            ) : mode === 'green' && !isGunMorph ? (
              /* Green Hand (Exploration Zones) */
              <div className="relative">
                <div className="absolute -inset-2 rounded-full bg-emerald-400/20 blur-md" />
                <svg width="36" height="40" viewBox="0 0 36 40" fill="none">
                  {/* Wrist cuff */}
                  <rect x="11" y="27" width="14" height="9" rx="2" fill="#14532D" stroke="#4ADE80" strokeWidth="1.5" />
                  {/* Palm */}
                  <path
                    d="M9 17C9 14.5 11 13 13 13H23C25.5 13 27 14.5 27 17V25C27 27.2 25.2 29 23 29H13C10.8 29 9 27.2 9 25V17Z"
                    fill="#16A34A"
                    stroke="#86EFAC"
                    strokeWidth="1.5"
                  />
                  {/* Fingers (index pointing top-left like a cursor) */}
                  <rect x="8" y="3" width="4.5" height="14" rx="2.2" fill="#22C55E" stroke="#BBF7D0" strokeWidth="1.3" />
                  <rect x="14" y="6" width="4.2" height="10" rx="2.1" fill="#16A34A" stroke="#86EFAC" strokeWidth="1.2" />
                  <rect x="19.5" y="7.5" width="4" height="9" rx="2" fill="#16A34A" stroke="#86EFAC" strokeWidth="1.2" />
                  <rect x="24.5" y="10" width="3.8" height="8" rx="1.9" fill="#15803D" stroke="#86EFAC" strokeWidth="1.2" />
                  {/* Electric bolt emblem on palm */}
                  <path
                    d="M19 16.5L15.5 21.5H18.5L17 25.5L21 20.5H18L19 16.5Z"
                    fill="#DCFCE7"
                  />
                </svg>
              </div>
            ) : isGunMorph ? (
              /* Flare Hand Pistol / Finger-Gun Shape (Firing Flare) */
              <div className="relative">
                <div className="absolute -inset-5 rounded-full bg-orange-400/50 blur-lg" />
                <svg width="46" height="46" viewBox="0 0 46 46" fill="none">
                  {/* Wrist grip / handle */}
                  <rect
                    x="22"
                    y="27"
                    width="12"
                    height="14"
                    rx="3"
                    transform="rotate(-12 22 27)"
                    fill="#7C2D12"
                    stroke="#FB923C"
                    strokeWidth="1.5"
                  />
                  {/* Cocked Thumb Hammer */}
                  <rect
                    x="25"
                    y="7"
                    width="5"
                    height="12"
                    rx="2.5"
                    transform="rotate(24 25 7)"
                    fill="#EA580C"
                    stroke="#FDBA74"
                    strokeWidth="1.4"
                  />
                  {/* Extended Gun Barrel (Index + Middle Finger) */}
                  <rect
                    x="4"
                    y="12"
                    width="22"
                    height="7"
                    rx="3.2"
                    transform="rotate(24 14 16)"
                    fill="#F97316"
                    stroke="#FED7AA"
                    strokeWidth="1.5"
                  />
                  {/* Curled Ring & Pinky Fingers (Trigger Grip) */}
                  <rect x="17" y="23" width="11" height="5.5" rx="2.7" fill="#C2410C" stroke="#FDBA74" strokeWidth="1.2" />
                  <rect x="19" y="28.5" width="9.5" height="5" rx="2.5" fill="#9A3412" stroke="#FDBA74" strokeWidth="1.2" />
                  {/* Palm Body */}
                  <path
                    d="M18 16C18 14 20 13 22.5 13H29C31 13 32.5 14.5 32.5 17V25C32.5 27 31 28.5 29 28.5H21.5C19.5 28.5 18 27 18 25V16Z"
                    fill="#EA580C"
                    stroke="#FDBA74"
                    strokeWidth="1.5"
                  />
                  {/* Muzzle Blast at Barrel Tip */}
                  <circle cx="5" cy="11" r="4.5" fill="#FFF7ED" />
                  <path
                    d="M5 3V7M1 11H4M2 5L4.5 8.5"
                    stroke="#FDBA74"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  {/* Flare Core Emblem */}
                  <circle cx="25.5" cy="20.5" r="3" fill="#FFEDD5" />
                </svg>
              </div>
            ) : (
              /* Flare Hand (Threat / Boss Zones & Flare Card Hover) */
              <div className="relative">
                <div className="absolute -inset-4 rounded-full bg-orange-500/35 blur-lg" />
                <svg width="40" height="44" viewBox="0 0 40 44" fill="none">
                  {/* Wrist cuff */}
                  <rect x="12" y="30" width="16" height="10" rx="2" fill="#7C2D12" stroke="#FB923C" strokeWidth="1.5" />
                  {/* Palm */}
                  <path
                    d="M10 18C10 15.5 12 14 14.5 14H25.5C28 14 30 15.5 30 18V27C30 29.5 28 31 25.5 31H14.5C12 31 10 29.5 10 27V18Z"
                    fill="#EA580C"
                    stroke="#FDBA74"
                    strokeWidth="1.5"
                  />
                  {/* Flare Barrel Thumb/Index */}
                  <rect x="8.5" y="4" width="5.5" height="14" rx="2" fill="#F97316" stroke="#FED7AA" strokeWidth="1.4" />
                  <circle cx="11.2" cy="4.5" r="2.8" fill="#FFEDD5" />
                  <rect x="15.5" y="7" width="4.4" height="10" rx="2.1" fill="#EA580C" stroke="#FDBA74" strokeWidth="1.2" />
                  <rect x="21.2" y="8.5" width="4.2" height="9" rx="2" fill="#EA580C" stroke="#FDBA74" strokeWidth="1.2" />
                  <rect x="26.5" y="11" width="3.8" height="8" rx="1.9" fill="#C2410C" stroke="#FDBA74" strokeWidth="1.2" />
                  {/* Flare star emblem */}
                  <circle cx="20" cy="22.5" r="3.5" fill="#FFEDD5" />
                </svg>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
