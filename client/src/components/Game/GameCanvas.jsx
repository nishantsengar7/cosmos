import { useEffect, useRef, useState, useMemo } from 'react';
import { Application, TilingSprite, Graphics, Text, TextStyle } from 'pixi.js';
import constants from '../../utils/constants.json';
const { GAME_WIDTH, GAME_HEIGHT, THEME } = constants;
import useMovement from '../../hooks/useMovement';
import Player from './Player';
import { PixiContext } from './PixiContext';

import useSocket from '../../hooks/useSocket';
import useProximity from '../../hooks/useProximity';

const GameCanvas = () => {
  const containerRef = useRef(null);
  const [app, setApp] = useState(null);
  const [error, setError] = useState(null);
  
  // Custom hooks manage network arrays mapping natively
  const { users, currentSocketId } = useSocket();
  const { connectedUserIds } = useProximity();
  const position = useMovement();

  // Create a memoized user count for the HUD
  const userCount = useMemo(() => Object.keys(users).length, [users]);

  useEffect(() => {
    let pixiApp;
    let isMounted = true;

    const initPixi = async () => {
      try {
        pixiApp = new Application();
        
        // PixiJS v8 requires async init
        await pixiApp.init({
          width: GAME_WIDTH,
          height: GAME_HEIGHT,
          backgroundColor: parseInt(THEME.BACKGROUND),
          resolution: window.devicePixelRatio || 1,
          autoDensity: true,
          antialias: true,
        });

        if (!isMounted) {
          pixiApp.destroy(true, { children: true });
          return;
        }

        // --- Create a Tiled Grid Background ---
        const gridGraphics = new Graphics();
        gridGraphics.rect(0, 0, 40, 40);
        gridGraphics.stroke({ width: 1, color: parseInt(THEME.GRID), alpha: 0.5 });
        
        const gridTexture = pixiApp.renderer.generateTexture(gridGraphics);
        const tilingSprite = new TilingSprite({
            texture: gridTexture,
            width: GAME_WIDTH,
            height: GAME_HEIGHT,
        });
        
        // We add this as the bottom layer
        pixiApp.stage.addChild(tilingSprite);

        // Manually append the canvas to our container
        if (containerRef.current) {
          containerRef.current.appendChild(pixiApp.canvas);
          pixiApp.canvas.style.display = 'block';
        }

        setApp(pixiApp);
      } catch (err) {
        console.error("PixiJS Init Error:", err);
        if (isMounted) setError(err.message);
      }
    };

    initPixi();

    // Cleanup phase
    return () => {
      isMounted = false;
      if (pixiApp) {
        setApp(null);
        pixiApp.destroy(true, { children: true }); 
      }
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full">
      <div 
        ref={containerRef}
        className="rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-slate-800 bg-slate-900 relative"
        style={{ width: GAME_WIDTH, height: GAME_HEIGHT }}
      >
        {/* User Count HUD Overlay */}
        {app && (
          <div className="absolute top-6 left-6 z-10 flex items-center gap-3 bg-slate-900/60 backdrop-blur-md px-4 py-2 rounded-2xl border border-slate-700/50 shadow-lg animate-in slide-in-from-top-4 duration-700">
            <div className="flex -space-x-2">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <span className="text-[10px] font-bold text-slate-200 uppercase tracking-widest">
              {userCount} Explorers Online
            </span>
          </div>
        )}

        {!app && !error && (
          <div className="absolute inset-0 flex items-center justify-center text-slate-400 font-medium z-10 bg-slate-950">
            <div className="flex flex-col items-center gap-4">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-8 h-8 bg-indigo-500/10 rounded-full animate-pulse" />
                </div>
              </div>
              <span className="text-sm font-mono tracking-widest text-indigo-400">CONNECTING TO COSMOS...</span>
            </div>
          </div>
        )}

        {error && (
          <div className="absolute inset-0 flex items-center justify-center text-rose-400 p-6 text-center bg-slate-950 z-20">
            <div className="flex flex-col items-center gap-3">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <p className="font-semibold text-lg">System Failure</p>
              <p className="text-[10px] font-mono opacity-60 bg-slate-900 p-3 rounded-xl border border-slate-800 max-w-xs">{error}</p>
              <button 
                onClick={() => window.location.reload()}
                className="mt-4 text-xs bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-6 py-3 rounded-xl transition-all shadow-lg shadow-indigo-600/20 active:scale-95"
              >
                Re-Initialize Cosmos
              </button>
            </div>
          </div>
        )}
        
        {/* We provide the Pixi App instance down to headless React components */}
        {app && (
          <PixiContext.Provider value={app}>
            {Object.values(users).map((user) => {
              const isLocal = user.id === currentSocketId;
              return (
                <Player 
                  key={user.id} 
                  x={isLocal ? position.x : user.x} 
                  y={isLocal ? position.y : user.y} 
                  nickname={user.nickname}
                  isLocal={isLocal} 
                  isNearby={connectedUserIds.includes(user.id)}
                />
              );
            })}
          </PixiContext.Provider>
        )}
      </div>
      
      {/* Heads-up display for controls and debug */}
      <div className="mt-6 flex flex-col items-center gap-2">
        <div className="text-slate-400 text-sm flex gap-4">
          <span className="flex items-center gap-2">
            Use <kbd className="bg-slate-700 border border-slate-600 px-2 py-0.5 rounded text-slate-200 shadow-sm font-mono text-xs">W A S D</kbd> or <kbd className="bg-slate-700 border border-slate-600 px-2 py-0.5 rounded text-slate-200 shadow-sm font-mono text-xs">Arrows</kbd> to move
          </span>
        </div>
        <div className="text-xs font-mono text-slate-500 bg-slate-900/50 px-3 py-1.5 rounded-full border border-slate-800 flex items-center gap-3">
          <span>X: {position.x} | Y: {position.y}</span>
          {connectedUserIds.length > 0 && (
            <>
              <span className="w-1 h-1 rounded-full bg-slate-700" />
              <span className="text-amber-400 font-bold animate-pulse">
                {connectedUserIds.length} User{connectedUserIds.length > 1 ? 's' : ''} Nearby
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default GameCanvas;
