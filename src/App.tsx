import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { Gamepad2, Music, Zap } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4 relative overflow-hidden font-pixel selection:bg-neon-magenta selection:text-black">
      <div className="static-noise" />
      
      {/* Header */}
      <header className="mb-12 flex flex-col items-center gap-4 z-10 animate-tear">
        <div className="flex items-center gap-4">
          <Zap className="w-10 h-10 text-neon-magenta animate-glitch" />
          <h1 className="text-4xl font-black tracking-tighter animate-glitch-heavy" data-text="NEON_VOID_v2.0">
            NEON_VOID_v2.0
          </h1>
        </div>
        <div className="flex gap-4 text-[8px] text-neon-cyan/60">
          <span>STATUS: STABLE</span>
          <span>|</span>
          <span>AUTH: GRANTED</span>
          <span>|</span>
          <span>MODE: GLITCH</span>
        </div>
      </header>

      <main className="flex flex-col lg:flex-row items-start justify-center gap-12 z-10 w-full max-w-6xl">
        {/* Left Sidebar - Machine Stats */}
        <div className="hidden xl:flex flex-col gap-8 w-64">
          <div className="glass-panel p-6 border-l-8 border-l-neon-magenta">
            <h4 className="text-[10px] font-bold text-neon-magenta mb-6 animate-glitch" data-text="CORE_INPUTS">CORE_INPUTS</h4>
            <ul className="space-y-4 text-[8px] text-neon-cyan">
              <li className="flex justify-between"><span>DIR_X</span> <span className="text-white">[ARROWS]</span></li>
              <li className="flex justify-between"><span>BREAK</span> <span className="text-white">[SPACE]</span></li>
              <li className="flex justify-between"><span>REBOOT</span> <span className="text-white">[SPACE]</span></li>
            </ul>
          </div>

          <div className="glass-panel p-6 border-l-8 border-l-neon-cyan">
            <h4 className="text-[10px] font-bold text-neon-cyan mb-6">SIGNAL_STREAM</h4>
            <div className="space-y-2">
              <div className="h-4 w-full bg-black border border-neon-cyan overflow-hidden">
                <div className="h-full w-2/3 bg-neon-magenta animate-pulse" />
              </div>
              <p className="text-[6px] text-neon-magenta mt-2">ENCRYPTED_PACKETS_FLOWING...</p>
            </div>
          </div>
        </div>

        {/* Center - Snake Game */}
        <div className="flex-shrink-0">
          <SnakeGame />
        </div>

        {/* Right - Music Player */}
        <div className="flex flex-col gap-12">
          <MusicPlayer />
          
          {/* Visualizer Mockup */}
          <div className="glass-panel p-6 neon-border h-40 flex items-end justify-between gap-2 scanline-texture">
            {Array.from({ length: 16 }).map((_, i) => (
              <div 
                key={i}
                className="w-full bg-neon-magenta"
                style={{ 
                  height: `${Math.random() * 90 + 10}%`,
                  opacity: Math.random() * 0.8 + 0.2,
                  boxShadow: '0 0 10px #ff00ff'
                }}
              />
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 text-neon-magenta/40 text-[8px] font-pixel z-10">
        [SYSTEM_LOG]: SESSION_ID_0x7F2A &bull; KERNEL_LOADED &bull; 2026_VOID_OS
      </footer>

      {/* Scanline Effect Overlay (Enhanced) */}
      <div className="fixed inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.3)_50%)] bg-[length:100%_2px] z-50 opacity-30" />
    </div>
  );
}
