import { useState, useEffect, useRef } from 'react';
import constants from '../utils/constants.json';
const { GAME_WIDTH, GAME_HEIGHT, PLAYER_SPEED, PLAYER_RADIUS, THROTTLE_MS } = constants;
import socket from '../services/socketService';

export const useMovement = (initialX = GAME_WIDTH / 2, initialY = GAME_HEIGHT / 2) => {
  const [position, setPosition] = useState({ x: initialX, y: initialY });
  const lastEmitRef = useRef(0);

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ignore if user is typing in an input
      if (e.target.tagName.toLowerCase() === 'input') return;

      setPosition((prev) => {
        let { x, y } = prev;

        switch (e.key) {
          case 'ArrowUp':
          case 'w':
          case 'W':
            y -= PLAYER_SPEED;
            break;
          case 'ArrowDown':
          case 's':
          case 'S':
            y += PLAYER_SPEED;
            break;
          case 'ArrowLeft':
          case 'a':
          case 'A':
            x -= PLAYER_SPEED;
            break;
          case 'ArrowRight':
          case 'd':
          case 'D':
            x += PLAYER_SPEED;
            break;
          default:
            return prev; // Ignore other keys
        }

        // Apply boundary constraints
        const minX = PLAYER_RADIUS;
        const maxX = GAME_WIDTH - PLAYER_RADIUS;
        const minY = PLAYER_RADIUS;
        const maxY = GAME_HEIGHT - PLAYER_RADIUS;

        x = Math.max(minX, Math.min(x, maxX));
        y = Math.max(minY, Math.min(y, maxY));

        // If no change, return prev to avoid unnecessary re-renders
        if (x === prev.x && y === prev.y) {
            return prev;
        }

        // Throttle emission to the server
        const now = Date.now();
        if (now - lastEmitRef.current >= THROTTLE_MS) {
          socket.emit('move', { x, y });
          lastEmitRef.current = now;
        }

        return { x, y };
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return position;
};

export default useMovement;
