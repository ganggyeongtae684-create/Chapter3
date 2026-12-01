import { useState } from 'react';
import { AboutPlaycareSection } from './components/AboutPlaycareSection';
import { GrabPackCursor, type CursorHandMode } from './components/GrabPackCursor';
import { GrabPackSection } from './components/GrabPackSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MediaFooterSection } from './components/MediaFooterSection';
import { RedSmokeCanvas } from './components/RedSmokeCanvas';
import { ThreatsSection } from './components/ThreatsSection';
import { soundEngine } from './utils/soundEngine';

export default function App() {
  const [cursorMode, setCursorMode] = useState<CursorHandMode>('green');
  const [soundEnabled, setSoundEnabled] = useState(false);

  const handleToggleSound = () => {
    const next = soundEngine.setEnabled(!soundEnabled);
    setSoundEnabled(next);
  };

  return (
    <div className="relative min-h-screen bg-[#0A0812] text-[#F3E8FF]">
      {/* Rising Red Smoke Particle Atmosphere */}
      <RedSmokeCanvas />

      {/* Signature Chapter 3 UX: Green Hand (Explore) / Flare Hand (Threat Zone) */}
      <GrabPackCursor mode={cursorMode} />

      {/* 1. GNB (3-Zone Top Bar) */}
      <Header />

      <main>
        {/* 2. Hero Section */}
        <HeroSection soundEnabled={soundEnabled} onToggleSound={handleToggleSound} />

        {/* 3. About Playcare & 1990s VHS Surveillance Archive */}
        <AboutPlaycareSection />

        {/* 4. GrabPack 2.0 Equipment */}
        <GrabPackSection onCursorModeChange={setCursorMode} />

        {/* 5. Threats in Dark (CatNap & Miss Delight Silhouette Inversion) */}
        <ThreatsSection onCursorModeChange={setCursorMode} />

        {/* 6. Media & Footer */}
        <MediaFooterSection />
      </main>
    </div>
  );
}
