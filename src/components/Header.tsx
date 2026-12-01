import { ExternalLink } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#9333EA]/20 bg-[#0A0812]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-wider text-[#F3E8FF] transition-colors hover:text-[#C084FC] whitespace-nowrap shrink-0"
        >
          PLAYCARE
        </a>

        {/* Zone 2: 4 Single-line Navigation Links */}
        <nav aria-label="주요 섹션 이동" className="hidden md:flex items-center gap-7 text-sm font-medium text-[#F3E8FF]/75">
          <a
            href="#about"
            className="py-1 border-b border-transparent hover:border-[#9333EA] hover:text-[#F3E8FF] transition-colors whitespace-nowrap shrink-0"
          >
            세계관
          </a>
          <a
            href="#grabpack"
            className="py-1 border-b border-transparent hover:border-[#9333EA] hover:text-[#F3E8FF] transition-colors whitespace-nowrap shrink-0"
          >
            신규 장비
          </a>
          <a
            href="#threats"
            className="py-1 border-b border-transparent hover:border-[#9333EA] hover:text-[#F3E8FF] transition-colors whitespace-nowrap shrink-0"
          >
            어둠 속 위협
          </a>
          <a
            href="#media"
            className="py-1 border-b border-transparent hover:border-[#9333EA] hover:text-[#F3E8FF] transition-colors whitespace-nowrap shrink-0"
          >
            미디어
          </a>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <a
            href="https://store.steampowered.com/app/2555190/Poppy_Playtime__Chapter_3/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-[#9333EA] px-4 py-2 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#7E22CE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C084FC] whitespace-nowrap shrink-0"
          >
            <span>PLAY ON STEAM</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
