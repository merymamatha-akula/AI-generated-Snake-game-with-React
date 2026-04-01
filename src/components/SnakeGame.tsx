import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Trophy, RotateCcw, Play } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const SPEED = 150;

export const SnakeGame: React.FC = () => {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  
  const gameLoopRef = useRef<number | null>(null);
  const lastUpdateRef = useRef<number>(0);

  const generateFood = useCallback(() => {
    const newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    // Ensure food doesn't spawn on snake
    if (snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
      return generateFood();
    }
    return newFood;
  }, [snake]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(generateFood());
    setGameOver(false);
    setScore(0);
    setIsPaused(false);
  };

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      // Check collision with self
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        setIsPaused(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check if food eaten
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => {
          const newScore = s + 10;
          if (newScore > highScore) setHighScore(newScore);
          return newScore;
        });
        setFood(generateFood());
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, isPaused, generateFood, highScore]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          if (gameOver) resetGame();
          else setIsPaused(p => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, gameOver]);

  useEffect(() => {
    const tick = (time: number) => {
      if (time - lastUpdateRef.current > SPEED) {
        moveSnake();
        lastUpdateRef.current = time;
      }
      gameLoopRef.current = requestAnimationFrame(tick);
    };

    gameLoopRef.current = requestAnimationFrame(tick);
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [moveSnake]);

  return (
    <div className="flex flex-col items-center gap-6 p-8 glass-panel neon-border animate-tear">
      <div className="flex justify-between w-full px-4 font-pixel">
        <div className="flex flex-col">
          <span className="text-[8px] uppercase text-neon-magenta mb-2">DATA_SCORE</span>
          <span className="text-xl neon-text-cyan">{score}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[8px] uppercase text-neon-magenta mb-2">MAX_RECOVERY</span>
          <div className="flex items-center gap-2">
            <span className="text-xl neon-text-cyan animate-glitch">
              {highScore}
            </span>
          </div>
        </div>
      </div>

      <div 
        className="relative bg-black border-4 border-neon-magenta shadow-[0_0_30px_#ff00ff] scanline-texture"
        style={{ 
          width: GRID_SIZE * 20, 
          height: GRID_SIZE * 20,
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`
        }}
      >
        {/* Snake */}
        {snake.map((segment, i) => (
          <div
            key={i}
            className={`${i === 0 ? 'bg-neon-cyan shadow-[0_0_15px_#00f3ff]' : 'bg-neon-cyan/40 border border-neon-cyan/20'}`}
            style={{
              gridColumnStart: segment.x + 1,
              gridRowStart: segment.y + 1,
            }}
          />
        ))}

        {/* Food */}
        <div
          className="bg-neon-magenta shadow-[0_0_20px_#ff00ff] animate-pulse"
          style={{
            gridColumnStart: food.x + 1,
            gridRowStart: food.y + 1,
          }}
        />

        {/* Overlays */}
        {(gameOver || isPaused) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 z-10 font-pixel">
            {gameOver ? (
              <>
                <h2 className="text-2xl neon-text-magenta mb-4 animate-glitch-heavy" data-text="SYSTEM_FAILURE">SYSTEM_FAILURE</h2>
                <p className="text-[10px] text-neon-cyan mb-8">RECOVERY_FAILED: {score}</p>
                <button 
                  onClick={resetGame}
                  className="px-6 py-4 bg-neon-magenta text-black font-bold hover:bg-neon-cyan transition-colors shadow-[5px_5px_0px_#00f3ff]"
                >
                  REBOOT_CORE
                </button>
              </>
            ) : (
              <>
                <h2 className="text-2xl neon-text-cyan mb-8 animate-glitch-heavy" data-text="IDLE_STATE">IDLE_STATE</h2>
                <button 
                  onClick={() => setIsPaused(false)}
                  className="px-8 py-4 bg-neon-cyan text-black font-bold hover:bg-neon-magenta transition-colors shadow-[5px_5px_0px_#ff00ff]"
                >
                  RESUME_PROCESS
                </button>
                <p className="mt-6 text-[8px] text-neon-magenta animate-pulse">INPUT_REQUIRED: [SPACE]</p>
              </>
            )}
          </div>
        )}
      </div>

      <div className="flex gap-8 text-[8px] font-pixel text-neon-magenta">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-neon-cyan shadow-[0_0_5px_#00f3ff]" />
          HOST
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-neon-magenta shadow-[0_0_5px_#ff00ff]" />
          PACKET
        </div>
      </div>
    </div>
  );
};
