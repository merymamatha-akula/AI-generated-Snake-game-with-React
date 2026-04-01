import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Music, Volume2 } from 'lucide-react';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  color: string;
}

const TRACKS: Track[] = [
  {
    id: 1,
    title: "Neon Horizon",
    artist: "SynthWave AI",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "text-neon-cyan"
  },
  {
    id: 2,
    title: "Cyber City",
    artist: "Neural Beats",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "text-neon-magenta"
  },
  {
    id: 3,
    title: "Digital Rain",
    artist: "Binary Soul",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "text-neon-lime"
  }
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play();
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      setProgress((current / duration) * 100);
    }
  };

  return (
    <div className="w-full max-w-md glass-panel p-6 neon-border flex flex-col gap-6 font-pixel animate-tear">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={nextTrack}
      />

      <div className="flex items-center gap-4">
        <div className={`w-16 h-16 bg-black flex items-center justify-center border-2 border-neon-cyan shadow-[4px_4px_0px_#ff00ff] ${isPlaying ? 'animate-pulse' : ''}`}>
          <Music className={`w-8 h-8 neon-text-cyan`} />
        </div>
        <div className="flex flex-col overflow-hidden">
          <h3 className="text-[10px] font-bold truncate text-neon-cyan animate-glitch-heavy" data-text={currentTrack.title}>{currentTrack.title}</h3>
          <p className="text-[8px] text-neon-magenta truncate">{currentTrack.artist}</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="h-4 w-full bg-black border-2 border-neon-cyan overflow-hidden">
          <div 
            className={`h-full transition-all duration-300 ${currentTrackIndex % 2 === 0 ? 'bg-neon-cyan' : 'bg-neon-magenta'}`}
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between text-[8px] text-neon-cyan">
          <span>00:00</span>
          <span>03:45</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between px-4">
        <button 
          onClick={prevTrack} 
          className={`p-2 transition-all hover:scale-110 text-neon-cyan`}
        >
          <SkipBack className="w-8 h-8 fill-current" />
        </button>
        
        <button 
          onClick={togglePlay}
          className={`w-16 h-16 flex items-center justify-center transition-all hover:scale-110 active:scale-95 border-2 border-neon-magenta shadow-[5px_5px_0px_#00f3ff]
            ${isPlaying ? 'bg-neon-magenta text-black' : 'bg-black text-neon-magenta'}`}
        >
          {isPlaying ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current ml-1" />}
        </button>

        <button 
          onClick={nextTrack} 
          className={`p-2 transition-all hover:scale-110 text-neon-cyan`}
        >
          <SkipForward className="w-8 h-8 fill-current" />
        </button>
      </div>

      {/* Volume Indicator */}
      <div className="flex items-center gap-3 px-2">
        <Volume2 className="w-4 h-4 text-neon-magenta" />
        <div className="h-2 flex-1 bg-black border border-neon-magenta">
          <div className="h-full w-2/3 bg-neon-magenta" />
        </div>
      </div>
    </div>
  );
};
