import { useEffect, useContext, useRef } from 'react';
import { Graphics, Text, TextStyle, Sprite, Assets } from 'pixi.js';
import { PixiContext } from './PixiContext';
import constants from '../../utils/constants.json';
const { PLAYER_RADIUS, PROXIMITY_RADIUS, THEME } = constants;

const Player = ({ x, y, nickname, isLocal = false, isNearby = false }) => {
  const app = useContext(PixiContext);
  const containerRef = useRef(null);
  const graphicsRef = useRef(null);
  const spriteRef = useRef(null);
  const textRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (!app) return;

    // --- Container for all player visuals ---
    const container = new Graphics();
    app.stage.addChild(container);
    containerRef.current = container;

    // --- Player Base Glow ---
    const graphics = new Graphics();
    container.addChild(graphics);
    graphicsRef.current = graphics;

    // --- Nickname Label ---
    const style = new TextStyle({
      fontFamily: 'Outfit, Inter, sans-serif',
      fontSize: 12,
      fontWeight: 'bold',
      fill: isLocal ? '#10b981' : isNearby ? '#f59e0b' : '#94a3b8',
      align: 'center',
      dropShadow: true,
      dropShadowBlur: 4,
      dropShadowDistance: 2,
      dropShadowColor: '#000000'
    });
    
    const text = new Text({ text: nickname || 'Explorer', style });
    text.anchor.set(0.5, 1);
    container.addChild(text);
    textRef.current = text;

    // --- Avatar Sprite ---
    const loadAvatar = async () => {
      const seed = nickname || 'Explorer';
      const url = `https://api.dicebear.com/7.x/bottts/svg?seed=${seed}&size=64&backgroundColor=1e293b&radius=50`;
      
      try {
        const texture = await Assets.load(url);
        if (spriteRef.current) spriteRef.current.destroy();
        
        const sprite = new Sprite(texture);
        sprite.anchor.set(0.5);
        sprite.width = PLAYER_RADIUS * 2.2;
        sprite.height = PLAYER_RADIUS * 2.2;
        container.addChild(sprite);
        spriteRef.current = sprite;
      } catch (err) {
        console.error("Failed to load avatar:", err);
      }
    };
    loadAvatar();

    // --- Proximity Ring ---
    if (isLocal) {
      const ring = new Graphics();
      app.stage.addChild(ring); // Rings stay on bottom stage
      ringRef.current = ring;
    }

    return () => {
      if (containerRef.current) containerRef.current.destroy({ children: true });
      if (ringRef.current) ringRef.current.destroy();
    };
  }, [app, nickname, isLocal, isNearby]);

  // Update loop for position and color shifts
  useEffect(() => {
    if (!containerRef.current || !graphicsRef.current || !textRef.current) return;

    const container = containerRef.current;
    const graphics = graphicsRef.current;
    const text = textRef.current;

    // Update position
    container.x = x;
    container.y = y;

    // Determine color
    let color = parseInt(THEME.PLAYER_REMOTE);
    if (isLocal) color = parseInt(THEME.PLAYER_LOCAL);
    if (isNearby && !isLocal) color = parseInt(THEME.PLAYER_NEARBY);

    // Redraw Glow
    graphics.clear();
    graphics.circle(0, 0, PLAYER_RADIUS + 6);
    graphics.fill({ color, alpha: 0.2 });

    // Update Text
    text.y = -PLAYER_RADIUS - 12;
    text.style.fill = isLocal ? '#10b981' : isNearby ? '#f59e0b' : '#94a3b8';

    // Update Proximity Ring for local player
    if (isLocal && ringRef.current) {
        const ring = ringRef.current;
        ring.clear();
        ring.circle(x, y, PROXIMITY_RADIUS);
        ring.stroke({ width: 1, color: parseInt(THEME.RADIUS_RING), alpha: 0.3 });
    }
  }, [x, y, isLocal, isNearby, nickname]);

  return null;
};

export default Player;
