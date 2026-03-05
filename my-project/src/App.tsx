import { useMemo, useState } from "react";
import type { PlayResult } from "./types";
import { RISK_MAP } from "./constants";
import { expandToSegments } from "./utils";
import { useGameEngine } from "./hooks/useGameEngine";
import { ControlPanel } from "./components/ControlPanel";
import { MultiplierSidebar } from "./components/MultiplierSidebar";
import { ZoneLegend } from "./components/ZoneLegend";
import { Dartboard } from "./components/Dartboard";

export default function StakeStyleDart() {
  const engine = useGameEngine("medium");
  const [bet, setBet] = useState<number>(0);
  const [dartAngle, setDartAngle] = useState<number>(180);
  const [history, setHistory] = useState<PlayResult[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [highlighted, setHighlighted] = useState<number | null>(null);
  const [showDartIcon, setShowDartIcon] = useState(false);
  const [mode, setMode] = useState<"manual" | "auto">("manual");
  const [isAutoSpinning, setIsAutoSpinning] = useState(false);

  const segments = useMemo(() => expandToSegments(RISK_MAP[engine.risk], 24), [engine.risk]);

  function handlePlay() {
    if (isPlaying || bet <= 0) return;

    // If in Auto mode and not already auto-spinning, start auto-spin
    if (mode === "auto" && !isAutoSpinning) {
      setIsAutoSpinning(true);
    }

    spin();
  }

  function spin() {
    if (bet <= 0) return;

    setIsPlaying(true);
    setShowDartIcon(false);
    setHighlighted(null);

    const result = engine.play(bet);

    const segCount = segments.length;
    const segAngle = 360 / segCount;
    const targetSegment = result.selectedIndex;

    // Calculate the center angle of the target segment
    const targetAngle = targetSegment * segAngle + segAngle / 2;

    // Show dart icon after 1 second
    setTimeout(() => {
      setShowDartIcon(true);
    }, 1000);

    // Animate dart to target position
    setDartAngle(targetAngle);

    setTimeout(() => {
      setHighlighted(targetSegment);
      setHistory((h) => [result, ...h].slice(0, 10));
      setShowDartIcon(false);
      setIsPlaying(false);

      // If in Auto mode and auto-spinning is active, continue spinning
      if (mode === "auto" && isAutoSpinning) {
        setTimeout(() => {
          spin();
        }, 500); // Wait 500ms before next auto-spin
      }
    }, 2000);
  }

  // Stop auto-spin when switching to manual mode
  function handleModeChange(newMode: "manual" | "auto") {
    setMode(newMode);
    if (newMode === "manual") {
      setIsAutoSpinning(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#1a2c38] text-white flex flex-col">
      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4 md:px-8 py-8">
        <div className="max-w-7xl w-full flex gap-6 md:gap-10 lg:gap-12 items-center">
          {/* Left Panel */}
          <div className="w-full md:w-80 lg:w-96 flex-shrink-0">
            <ControlPanel
              bet={bet}
              setBet={setBet}
              onPlay={handlePlay}
              risk={engine.risk}
              setRisk={engine.setRisk}
              isPlaying={isPlaying}
              mode={mode}
              setMode={handleModeChange}
            />
          </div>

          {/* Center - Dartboard */}
          <div className="flex-1 flex flex-col items-center justify-center gap-10 md:gap-12 lg:gap-16">
            <Dartboard segments={segments} size={380} dartAngle={dartAngle} highlightedIndex={highlighted} showDartIcon={showDartIcon} />
            <ZoneLegend />
          </div>

          {/* Right Sidebar */}
          <div className="w-full md:w-40 lg:w-48 flex-shrink-0">
            <MultiplierSidebar zones={RISK_MAP[engine.risk]} history={history} />
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#0f212e] px-4 md:px-8 py-4 border-t border-[#2f4553]">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex gap-2">
            <button className="p-2 hover:bg-[#1a2c38] rounded-lg transition-colors text-gray-400 hover:text-white">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
            <button className="p-2 hover:bg-[#1a2c38] rounded-lg transition-colors text-gray-400 hover:text-white">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <button className="p-2 hover:bg-[#1a2c38] rounded-lg transition-colors text-gray-400 hover:text-white">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </button>
            <button className="p-2 hover:bg-[#1a2c38] rounded-lg transition-colors text-gray-400 hover:text-white">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold italic text-white">Stake</h2>
          </div>

          <button className="flex items-center gap-2 bg-[#213743] hover:bg-[#2f4553] px-4 py-2 rounded-lg transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span className="font-medium text-white">Fairness</span>
          </button>
        </div>
      </footer>
    </div>
  );
}