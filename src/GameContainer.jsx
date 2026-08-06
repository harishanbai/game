import React, { useState, useEffect, useRef } from 'react';
import './GameContainer.css';
import playerSheetUrl from './assets/player_sheet.jpg';
import logo1Url from './assets/logo1.png';
import logo3Url from './assets/logo3.png';
import logo4Url from './assets/logo4.png';
import logoFynoUrl from './assets/logo_fyno.png';
import logoOrangeUrl from './assets/logo_orange.png';
import billzzyUrl from './assets/billzzy.webp';
import ciphergateUrl from './assets/ciphergate_lo_go.webp';
import toolsNewLogoUrl from './assets/tools-new-logo.webp';

import techVLogoUrl from './assets/tech-v-logo.webp';

// Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ 
//  SmartFood Realistic Office Building Style Configs
// Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ 
const BUILDING_STYLES = [
  {
    type: 'beige_office',
    wallTop: '#eee6dc', wallBot: '#d9cdbe', wallAccent: '#bfae99',
    trimColor: '#94a3b8', winColor: '#38bdf8', winFrame: '#ffffff',
    pipeColor: '#eab308', roofEquipment: 'water_tank_wood',
  },
  {
    type: 'lime_trim_office',
    wallTop: '#f1f5f9', wallBot: '#e2e8f0', wallAccent: '#84cc16',
    trimColor: '#65a30d', winColor: '#0ea5e9', winFrame: '#ffffff',
    pipeColor: '#ef4444', roofEquipment: 'solar_panel',
  },
  {
    type: 'steel_grey_tower',
    wallTop: '#e2e8f0', wallBot: '#cbd5e1', wallAccent: '#64748b',
    trimColor: '#475569', winColor: '#0284c7', winFrame: '#f8fafc',
    pipeColor: '#f97316', roofEquipment: 'satellite_dish',
  },
  {
    type: 'white_commercial',
    wallTop: '#ffffff', wallBot: '#f1f5f9', wallAccent: '#38bdf8',
    trimColor: '#0284c7', winColor: '#0284c7', winFrame: '#ffffff',
    pipeColor: '#10b981', roofEquipment: 'hvac_garden',
  },
];

// Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ 
//  Physical Constants Ã¢â‚¬â€ DO NOT CHANGE (game logic)
// Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ 
const CANVAS_WIDTH = 1024;
const CANVAS_HEIGHT = 576;
const PLAYER_WIDTH = 35;
const PLAYER_HEIGHT = 75;
const GRAVITY = 1.35;   // heavy gravity — fast arc, no float, realistic athletic hop
const JUMP_FORCE = -12.5;  // snappy burst, but heavy gravity pulls down fast (~35% lower peak)
const TARGET_DISTANCE = 2000; // Requirement: 2000m
const TOTAL_TIME = 25;   // Requirement: 25s challenge
const PIXELS_PER_METER = 8;
const FINISH_LINE_WORLD_X = TARGET_DISTANCE * PIXELS_PER_METER;
const BASE_SPEED = 140;  // doubled from 70 — faster run
const SPEED_RAMP = 60;   // additional speed over time (was 30)

// Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ 
//  Helper: Rounded Rect
// Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ 
const rrect = (ctx, x, y, w, h, r, fill, stroke, sw) => {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = sw || 1; ctx.stroke(); }
};

// Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ 
//  Deterministic window seed
// Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ 
const winSeed = (bx, c, r) =>
  (Math.abs(Math.sin(bx * 0.013 + c * 7.91 + r * 13.37)) % 1);

export default function GameContainer() {
  const [gameState, setGameState] = useState('START');
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);

  // Core game refs (UNCHANGED logic & names)
  const canvasRef = useRef(null);
  const playerRef = useRef({ x: 180, y: 342.5, worldX: 180, vy: 0, isGrounded: true, runCycle: 0 });
  const platformsRef = useRef([]);
  const skylineRef = useRef([]);
  const cloudsRef = useRef([]);
  const distanceRef = useRef(0);
  const timeLeftRef = useRef(TOTAL_TIME);

  // Visual refs
  const birdsRef = useRef([]);
  const coinsRef = useRef([]);
  const particlesRef = useRef([]);
  const coinCountRef = useRef(0);
  const wasGroundedRef = useRef(true);
  const coinsPlatformSet = useRef(new Set());
  const gameLoopTime = useRef(0);
  const lastTimestampRef = useRef(0);
  const spritesRef = useRef({ run: [], jump: [], land: [], ready: false });
  const logoImagesRef = useRef([]);
  const logoSequenceRef = useRef(0);   // sequential logo counter
  const milestoneRef = useRef(0);   // last milestone distance
  const feedbackPopupsRef = useRef([]);  // floating +1, milestone banners
  const speedPulseRef = useRef(0);   // speed pulse animation timer

  // HUD DOM refs (UNCHANGED names)
  const distanceTextRef = useRef(null);
  const progressBarFillRef = useRef(null);
  const coinDisplayRef = useRef(null);

  // Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ Generators Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬

  const generateSkyline = () => {
    const out = [];
    let sx = 0;
    while (sx < 30000) {
      const w = 110 + Math.random() * 160;
      const h = 180 + Math.random() * 230;
      out.push({ x: sx, width: w, height: h });
      sx += w + 15 + Math.random() * 35;
    }
    return out;
  };

  const generateClouds = () => {
    const out = [];
    for (let i = 0; i < 16; i++) {
      out.push({
        x: Math.random() * 5000,
        y: 20 + Math.random() * 110,
        speed: 0.05 + Math.random() * 0.08,
        scale: 0.75 + Math.random() * 0.85
      });
    }
    return out;
  };

  const generateBirds = () => {
    const out = [];
    for (let i = 0; i < 8; i++) {
      out.push({
        x: Math.random() * CANVAS_WIDTH + 200,
        y: 40 + Math.random() * 110,
        speed: 0.3 + Math.random() * 0.4,
        flapPhase: Math.random() * Math.PI * 2,
        sz: 4 + Math.random() * 4
      });
    }
    return out;
  };

  // Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ Platform generation (UNCHANGED logic) Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬

  const generateInitialPlatforms = () => {
    let lastX = 1200;
    for (let i = 0; i < 8; i++) {
      const gap = 80 + Math.random() * 100;
      const width = 350 + Math.random() * 250;
      const y = Math.max(300, Math.min(440, 380 + (Math.random() - 0.5) * 80));
      const styleIndex = Math.floor(Math.random() * BUILDING_STYLES.length);
      const logoIndex = logoSequenceRef.current++; // sequential logo
      platformsRef.current.push({ x: lastX + gap, y, width, height: CANVAS_HEIGHT - y, styleIndex, logoIndex });
      lastX = lastX + gap + width;
    }
  };

  const updatePlatforms = (cameraX) => {
    platformsRef.current = platformsRef.current.filter(p => p.x + p.width > cameraX - 300);
    let last = platformsRef.current[platformsRef.current.length - 1];
    // Difficulty scales with distance — gaps widen, height varies more
    const difficulty = Math.min(distanceRef.current / TARGET_DISTANCE, 1);
    while (last.x + last.width < cameraX + CANVAS_WIDTH + 800) {
      const baseGap = 60 + difficulty * 60;  // 60–120 early → late
      const gapVar = 40 + difficulty * 40;  // random range widens
      const gap = baseGap + Math.random() * gapVar;
      const width = 300 + Math.random() * 250;
      const nextX = last.x + last.width + gap;
      const heightVar = 40 + difficulty * 40; // Y variation increases
      let y = Math.max(300, Math.min(440, last.y + (Math.random() - 0.5) * heightVar));
      if (nextX + width >= FINISH_LINE_WORLD_X) {
        platformsRef.current.push({ x: nextX, y: 380, width: 3000, height: CANVAS_HEIGHT - 380, styleIndex: -1, logoIndex: -1 });
        break;
      } else {
        const styleIndex = Math.floor(Math.random() * BUILDING_STYLES.length);
        const logoIndex = logoSequenceRef.current++; // sequential logo
        platformsRef.current.push({ x: nextX, y, width, height: CANVAS_HEIGHT - y, styleIndex, logoIndex });
      }
      last = platformsRef.current[platformsRef.current.length - 1];
    }
  };

  // Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ Coins Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬

  const syncCoins = (cameraX) => {
    coinsRef.current = coinsRef.current.filter(c => c.worldX > cameraX - 500);
    for (let p of platformsRef.current) {
      const key = p.x;
      if (!coinsPlatformSet.current.has(key) && p.styleIndex !== -1 && p.width > 200) {
        coinsPlatformSet.current.add(key);
        const count = Math.max(1, Math.floor(p.width / 150));
        for (let i = 1; i <= count; i++) {
          coinsRef.current.push({
            worldX: p.x + (p.width * i) / (count + 1),
            worldY: p.y - 65,
            collected: false,
            bobPhase: Math.random() * Math.PI * 2,
          });
        }
      }
    }
  };

  // Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ Particles Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬

  const spawnParticles = (x, y, type) => {
    if (type === 'jump') {
      for (let i = 0; i < 8; i++) {
        const angle = (Math.PI / 6) * i + Math.PI / 2;
        particlesRef.current.push({
          x, y,
          vx: Math.cos(angle) * (1.5 + Math.random() * 2.5),
          vy: Math.sin(angle) * (1.5 + Math.random() * 2.5) - 0.5,
          life: 20, maxLife: 20, color: '#f97316', size: 4 + Math.random() * 3
        });
      }
    } else if (type === 'land') {
      for (let i = 0; i < 10; i++) {
        const angle = (Math.PI * 2 / 10) * i;
        particlesRef.current.push({
          x, y,
          vx: Math.cos(angle) * (2 + Math.random() * 3.5),
          vy: Math.sin(angle) * (2 + Math.random() * 3.5) - 1,
          life: 25, maxLife: 25, color: i % 2 === 0 ? '#fbbf24' : '#ffffff', size: 4 + Math.random() * 4
        });
      }
    } else if (type === 'coin') {
      for (let i = 0; i < 8; i++) {
        const angle = (Math.PI * 2 / 8) * i;
        particlesRef.current.push({
          x, y,
          vx: Math.cos(angle) * (2.5 + Math.random() * 2.5),
          vy: Math.sin(angle) * (2.5 + Math.random() * 2.5) - 2,
          life: 30, maxLife: 30, color: '#f59e0b', size: 5 + Math.random() * 4
        });
      }
    }
  };

  // Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ Init Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬

  const initGame = () => {
    playerRef.current = { x: 180, y: 342.5, worldX: 180, vy: 0, isGrounded: true, runCycle: 0 };
    distanceRef.current = 0;
    timeLeftRef.current = TOTAL_TIME;
    setTimeLeft(TOTAL_TIME);

    skylineRef.current = generateSkyline();
    cloudsRef.current = generateClouds();
    birdsRef.current = generateBirds();
    coinsRef.current = [];
    particlesRef.current = [];
    coinCountRef.current = 0;
    wasGroundedRef.current = true;
    coinsPlatformSet.current = new Set();
    gameLoopTime.current = 0;
    lastTimestampRef.current = 0;
    logoSequenceRef.current = 0;
    milestoneRef.current = 0;
    feedbackPopupsRef.current = [];
    speedPulseRef.current = 0;

    platformsRef.current = [{ x: 0, y: 380, width: 1200, height: CANVAS_HEIGHT - 380, styleIndex: 0, logoIndex: 0 }];
    generateInitialPlatforms();
  };

  const lockLandscapeOrientation = async () => {
    try {
      if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen().catch(() => { });
      } else if (document.documentElement.webkitRequestFullscreen) {
        await document.documentElement.webkitRequestFullscreen().catch(() => { });
      }
      if (window.screen && window.screen.orientation && window.screen.orientation.lock) {
        await window.screen.orientation.lock('landscape').catch(() => { });
      }
    } catch (e) {
      // Permission or API fallback
    }
  };

  const startGame = () => {
    lockLandscapeOrientation();
    initGame();
    setGameState('PLAYING');
  };

  // â”€â”€â”€ Platform Logos Loader (all 5 brands) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  useEffect(() => {
    const urls = [
      logo1Url,
      logo3Url,
      logo4Url,
      logoFynoUrl,
      logoOrangeUrl,
      billzzyUrl,
      ciphergateUrl,
      toolsNewLogoUrl,
    ];
    const images = urls.map(url => {
      const img = new Image();
      img.src = url;
      return img;
    });
    logoImagesRef.current = images;
  }, []);

  // â”€â”€â”€ Sprite Sheet Loader â€” pre-scales frames to final draw size to eliminate lag â”€â”€â”€
  useEffect(() => {
    // Target draw height in canvas pixels â€” sized to match PLAYER_HEIGHT naturally
    const TARGET_H = 90;

    const img = new Image();
    img.src = playerSheetUrl;
    img.onload = () => {
      try {
        const off = document.createElement('canvas');
        off.width = img.naturalWidth || 1024;
        off.height = img.naturalHeight || 819;
        const octx = off.getContext('2d');
        octx.drawImage(img, 0, 0);

        // Crop + remove background + pre-scale to TARGET_H in one step
        const cropFrame = (x, y, w, h) => {
          // 1. Crop at full resolution
          const tmp = document.createElement('canvas');
          tmp.width = w; tmp.height = h;
          const tctx = tmp.getContext('2d');
          tctx.drawImage(off, x, y, w, h, 0, 0, w, h);

          // 2. Remove sky/cloud background pixels
          const imgData = tctx.getImageData(0, 0, w, h);
          const d = imgData.data;
          for (let i = 0; i < d.length; i += 4) {
            const r = d[i], g = d[i + 1], b = d[i + 2];
            if (r > 130 && r > g + 28 && r > b + 28) continue; // red hoodie
            if (r < 65 && g < 65 && b < 75) continue; // black pants/hair
            if (r > 175 && g > 120 && b > 80 && r > b + 20) continue; // skin
            if (
              (b > 165 && g > 145 && b > r + 15) ||
              (r > 195 && g > 195 && b > 195 && Math.abs(r - g) < 30 && Math.abs(g - b) < 30) ||
              (r > 155 && g > 165 && b > 175)
            ) { d[i + 3] = 0; }
          }
          tctx.putImageData(imgData, 0, 0);

          // 3. Pre-scale to TARGET_H â€” this is done ONCE, not every frame
          const scale = TARGET_H / h;
          const dw = Math.round(w * scale);
          const dh = TARGET_H;
          const scaled = document.createElement('canvas');
          scaled.width = dw; scaled.height = dh;
          const sctx = scaled.getContext('2d');
          sctx.imageSmoothingEnabled = true;
          sctx.imageSmoothingQuality = 'high';
          sctx.drawImage(tmp, 0, 0, dw, dh);
          return scaled;
        };

        const run = [
          cropFrame(25, 75, 135, 200),
          cropFrame(160, 75, 135, 200),
          cropFrame(315, 75, 135, 200),
          cropFrame(495, 75, 145, 200),
          cropFrame(655, 75, 145, 200),
        ];
        const jump = [
          cropFrame(120, 310, 135, 200),
          cropFrame(295, 310, 135, 200),
          cropFrame(455, 310, 135, 200),
          cropFrame(635, 310, 135, 200),
        ];
        const land = [
          cropFrame(90, 545, 135, 200),
          cropFrame(265, 545, 135, 200),
          cropFrame(455, 545, 135, 200),
          cropFrame(635, 545, 135, 200),
          cropFrame(805, 545, 135, 200),
        ];

        spritesRef.current = { run, jump, land, ready: true };
      } catch (err) {
        console.warn('Sprite sheet processing failed:', err);
      }
    };
  }, []);


  // Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ Timer (UNCHANGED logic) Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬

  // ── Timer removed per design ──────────────────────────────────────────

  // Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ Keyboard Controls (UNCHANGED logic) Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        if (gameState === 'PLAYING') {
          if (playerRef.current.isGrounded) {
            playerRef.current.vy = JUMP_FORCE;
            playerRef.current.isGrounded = false;
          }
        } else {
          startGame();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState]);

  // Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ Main Game Loop Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬

  useEffect(() => {
    if (gameState !== 'PLAYING') return;
    let animId;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const update = (timestamp) => {
      if (lastTimestampRef.current === 0) lastTimestampRef.current = timestamp;
      const rawDt = (timestamp - lastTimestampRef.current) / 1000;
      const dt = Math.min(rawDt, 0.033); // cap at ~30fps floor for stable physics
      lastTimestampRef.current = timestamp;
      gameLoopTime.current += dt;
      const t = gameLoopTime.current;

      // Ã¢â€â‚¬Ã¢â€â‚¬ Speed (UNCHANGED) Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
      const milestoneTier = Math.floor(distanceRef.current / 500);
      const milestoneSpeedBoost = milestoneTier * 35;
      const currentSpeed = BASE_SPEED + milestoneSpeedBoost + Math.min(gameLoopTime.current / 25, 1) * SPEED_RAMP;

      // Ã¢â€â‚¬Ã¢â€â‚¬ Distance (UNCHANGED) Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
      distanceRef.current += currentSpeed / 60;
      if (distanceRef.current >= TARGET_DISTANCE) {
        distanceRef.current = TARGET_DISTANCE;
        setGameState('WON');
        return;
      }

      // Ã¢â€â‚¬Ã¢â€â‚¬ World position (UNCHANGED) Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
      playerRef.current.worldX += (currentSpeed * PIXELS_PER_METER) / 60;
      if (playerRef.current.worldX >= FINISH_LINE_WORLD_X) {
        setGameState('WON');
        return;
      }

      // Ã¢â€â‚¬Ã¢â€â‚¬ Physics (UNCHANGED) Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
      let oldBottom = playerRef.current.y + PLAYER_HEIGHT / 2;
      playerRef.current.y += playerRef.current.vy;
      playerRef.current.vy += GRAVITY;
      let newBottom = playerRef.current.y + PLAYER_HEIGHT / 2;

      const cameraX = playerRef.current.worldX - playerRef.current.x;
      updatePlatforms(cameraX);

      // Ã¢â€â‚¬Ã¢â€â‚¬ Collision (UNCHANGED) Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
      let landed = false;
      for (let platform of platformsRef.current) {
        if (
          playerRef.current.worldX + PLAYER_WIDTH / 3 >= platform.x &&
          playerRef.current.worldX - PLAYER_WIDTH / 3 <= platform.x + platform.width
        ) {
          if (playerRef.current.vy >= 0 && oldBottom <= platform.y + 4 && newBottom >= platform.y) {
            playerRef.current.y = platform.y - PLAYER_HEIGHT / 2;
            playerRef.current.vy = 0;
            landed = true;
            break;
          }
        }
      }
      playerRef.current.isGrounded = landed;

      // Ã¢â€â‚¬Ã¢â€â‚¬ Lose (UNCHANGED) Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
      if (playerRef.current.y - PLAYER_HEIGHT / 2 > CANVAS_HEIGHT) {
        setGameState('LOST_FALLEN');
        return;
      }

      // Ã¢â€â‚¬Ã¢â€â‚¬ Run cycle Ã¢â‚¬â€ accumulate in real seconds so keyframe speed is speed-independent Ã¢â€â‚¬Ã¢â€â‚¬
      if (playerRef.current.isGrounded) {
        // RUN_FRAMES=8, target ~2.5 full cycles/sec Ã¢â€ â€™ 8*2.5=20 pose-units/sec
        // keyframe system: frameF = runCycle * 5.0, so we need runCycle to grow at 20/5=4 per sec
        playerRef.current.runCycle += dt * 4.0;
      } else {
        playerRef.current.runCycle = 0;
      }

      // Ã¢â€â‚¬Ã¢â€â‚¬ Particle events Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
      const isGroundedNow = playerRef.current.isGrounded;
      if (!isGroundedNow && wasGroundedRef.current) {
        spawnParticles(playerRef.current.x, playerRef.current.y + PLAYER_HEIGHT / 2, 'jump');
      }
      if (isGroundedNow && !wasGroundedRef.current) {
        spawnParticles(playerRef.current.x, playerRef.current.y + PLAYER_HEIGHT / 2, 'land');
      }
      wasGroundedRef.current = isGroundedNow;

      syncCoins(cameraX);
      for (let coin of coinsRef.current) {
        if (!coin.collected) {
          const dx = Math.abs(coin.worldX - playerRef.current.worldX);
          const dy = Math.abs(coin.worldY - playerRef.current.y);
          if (dx < 28 && dy < 36) {
            coin.collected = true;
            coinCountRef.current++;
            spawnParticles(coin.worldX - cameraX, coin.worldY, 'coin');
            // Floating +1 popup
            if (feedbackPopupsRef.current.length < 5) {
              feedbackPopupsRef.current.push({
                x: coin.worldX - cameraX, y: coin.worldY,
                text: '+1', color: '#f59e0b', life: 45, maxLife: 45, type: 'coin'
              });
            }
          }
        }
      }

      // Cap particles to avoid GC pressure and overdraw
      if (particlesRef.current.length > 60) {
        particlesRef.current = particlesRef.current.slice(-60);
      }
      particlesRef.current = particlesRef.current.filter(p => p.life > 0);
      for (let p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.18;
        p.life--;
      }

      // ── Feedback popups update ──
      feedbackPopupsRef.current = feedbackPopupsRef.current.filter(f => f.life > 0);
      for (let f of feedbackPopupsRef.current) {
        f.y -= 1.2;
        f.life--;
      }

      // ── Distance milestone detection ──
      const currentDist = Math.floor(distanceRef.current);
      const nextMilestone = (milestoneRef.current + 1) * 250;
      if (currentDist >= nextMilestone && milestoneRef.current * 250 < TARGET_DISTANCE) {
        milestoneRef.current = Math.floor(currentDist / 250);
        const milestoneVal = milestoneRef.current * 250;
        if (feedbackPopupsRef.current.length < 5) {
          feedbackPopupsRef.current.push({
            x: CANVAS_WIDTH / 2, y: CANVAS_HEIGHT / 2 - 40,
            text: `${milestoneVal}m!`, color: '#16a34a', life: 90, maxLife: 90, type: 'milestone'
          });
        }
      }

      // ── Speed pulse indicator ──
      speedPulseRef.current = Math.max(0, speedPulseRef.current - dt * 2);

      // Update birds
      for (let bird of birdsRef.current) {
        bird.x -= bird.speed;
        if (bird.x < -60) bird.x = CANVAS_WIDTH + 60;
        bird.flapPhase += 0.1;
      }

      // Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ 
      //  LIGHT THEME CANVAS RENDER LOOP
      // Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ Ã¢â€¢ 
      ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      // 1. Daytime Sky & Sun
      drawDaytimeSky(ctx, t);

      // 2. Parallax Sky Clouds & Birds
      drawCloudsAndBirds(ctx, cameraX, cloudsRef.current, birdsRef.current, t);

      // 3. Parallax Skyline Silhouettes (Distant Blue City Skyscrapers)
      drawDistantCitySkyline(ctx, cameraX, skylineRef.current, 0.05, 'rgba(147, 197, 253, 0.45)', CANVAS_HEIGHT - 35, 0.45);
      drawDistantCitySkyline(ctx, cameraX, skylineRef.current, 0.12, 'rgba(191, 219, 254, 0.75)', CANVAS_HEIGHT - 20, 0.6);

      // 4. Ground Player Shadow
      let groundY = null;
      for (let p of platformsRef.current) {
        if (playerRef.current.worldX >= p.x && playerRef.current.worldX <= p.x + p.width) { groundY = p.y; break; }
      }
      if (groundY !== null) {
        const ha = Math.max(0, groundY - (playerRef.current.y + PLAYER_HEIGHT / 2));
        const alpha = Math.max(0, 0.35 - ha / 280);
        const scale = Math.max(0.1, 1 - ha / 190);
        ctx.save();
        ctx.fillStyle = `rgba(15, 23, 42, ${alpha})`;
        ctx.beginPath();
        ctx.ellipse(playerRef.current.x, groundY - 2, 22 * scale, 6 * scale, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 5. Realistic Commercial Buildings
      for (let platform of platformsRef.current) {
        drawRealisticOfficeBuilding(ctx, platform, cameraX, t);
      }

      // 6. Finish Line Banner
      if (FINISH_LINE_WORLD_X >= cameraX - 200 && FINISH_LINE_WORLD_X <= cameraX + CANVAS_WIDTH + 200) {
        drawFinishLine(ctx, cameraX, t);
      }

      // 7. Floating SmartFood Gold Coins
      drawSmartFoodCoins(ctx, coinsRef.current, cameraX, t);

      // 8. Particles
      drawParticles(ctx, particlesRef.current);

      // 9. High-Quality Anime Runner Player
      drawAnimeRunnerPlayer(ctx, playerRef.current.x, playerRef.current.y, playerRef.current.runCycle, !playerRef.current.isGrounded, playerRef.current.vy, t);

      // 10. Feedback popups (score, milestones)
      drawFeedbackPopups(ctx, feedbackPopupsRef.current);

      // ── HUD DOM updates ─────────────────────────────────────────────────────────
      if (distanceTextRef.current)
        distanceTextRef.current.innerText = `${Math.floor(distanceRef.current)}m / 1500m`;
      if (progressBarFillRef.current)
        progressBarFillRef.current.style.width = `${Math.min((distanceRef.current / TARGET_DISTANCE) * 100, 100)}%`;
      if (coinDisplayRef.current)
        coinDisplayRef.current.innerText = coinCountRef.current;

      animId = requestAnimationFrame(update);
    };

    animId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animId);
  }, [gameState]);

  useEffect(() => { initGame(); }, []);

  // ────────────────────────────────────────────────────────────────────────────
  //  DRAWING FUNCTIONS (LIGHT THEME & REALISTIC BUILDINGS)
  // ────────────────────────────────────────────────────────────────────────────

  // ── 1. Daytime Sky & Sun ────────────────────────────────────────────────────
  const drawDaytimeSky = (ctx, t) => {
    const g = ctx.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);
    g.addColorStop(0, '#60a5fa'); // Vibrant daytime blue
    g.addColorStop(0.45, '#93c5fd'); // Soft sky blue
    g.addColorStop(0.8, '#bae6fd'); // Horizon pastel light blue
    g.addColorStop(1, '#e0f2fe'); // Light sky horizon
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // Soft Warm Sun Glow
    const sx = CANVAS_WIDTH - 140, sy = 70;
    ctx.save();
    const sunGlow = ctx.createRadialGradient(sx, sy, 10, sx, sy, 80);
    sunGlow.addColorStop(0, 'rgba(255, 253, 231, 0.9)');
    sunGlow.addColorStop(0.3, 'rgba(254, 240, 138, 0.4)');
    sunGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = sunGlow;
    ctx.beginPath(); ctx.arc(sx, sy, 80, 0, Math.PI * 2); ctx.fill();

    // Sun Disc
    ctx.fillStyle = '#fffbeb';
    ctx.beginPath(); ctx.arc(sx, sy, 24, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  };

  // ── 2. Clouds & Birds ───────────────────────────────────────────────────────
  const drawCloudsAndBirds = (ctx, cameraX, clouds, birds, t) => {
    ctx.save();
    // Soft White Clouds
    for (let i = 0; i < clouds.length; i++) {
      const c = clouds[i];
      const raw = (c.x - cameraX * c.speed * 0.3);
      const wrap = ((raw % (CANVAS_WIDTH + 500)) + CANVAS_WIDTH + 500) % (CANVAS_WIDTH + 500) - 250;
      const cloudX = wrap;
      const cloudY = c.y;
      const sc = c.scale;

      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.beginPath();
      ctx.arc(cloudX, cloudY, 25 * sc, 0, Math.PI * 2);
      ctx.arc(cloudX + 22 * sc, cloudY - 10 * sc, 30 * sc, 0, Math.PI * 2);
      ctx.arc(cloudX + 50 * sc, cloudY - 6 * sc, 26 * sc, 0, Math.PI * 2);
      ctx.arc(cloudX + 70 * sc, cloudY + 4 * sc, 20 * sc, 0, Math.PI * 2);
      ctx.fill();
    }

    // Birds
    for (let bird of birds) {
      const flapAmt = Math.sin(bird.flapPhase) * bird.sz * 0.85;
      ctx.strokeStyle = '#1e3a8a';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(bird.x - bird.sz, bird.y - flapAmt);
      ctx.quadraticCurveTo(bird.x, bird.y + flapAmt * 0.3, bird.x + bird.sz, bird.y - flapAmt);
      ctx.stroke();
    }
    ctx.restore();
  };

  // ── 3. Distant City Skyline Silhouettes ─────────────────────────────────────
  const drawDistantCitySkyline = (ctx, cameraX, structures, parallax, color, baseY, heightScale) => {
    ctx.save();
    ctx.fillStyle = color;
    for (let s of structures) {
      const rx = s.x - cameraX * parallax;
      if (rx + s.width < 0 || rx > CANVAS_WIDTH) continue;
      const h = s.height * heightScale;
      const ry = baseY - h;
      ctx.fillRect(rx, ry, s.width, h + 15);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
      for (let wy = ry + 15; wy < ry + h - 10; wy += 24) {
        for (let wx = rx + 8; wx < rx + s.width - 10; wx += 16) {
          ctx.fillRect(wx, wy, 6, 12);
        }
      }
      ctx.fillStyle = color;
    }
    ctx.restore();
  };

  // ── 4. Realistic Modern Office Buildings ────────────────────────────────────
  const drawRealisticOfficeBuilding = (ctx, platform, cameraX, t) => {
    const rx = platform.x - cameraX;
    const ry = platform.y;
    const rw = platform.width;
    const rh = platform.height;

    if (rx + rw < -30 || rx > CANVAS_WIDTH + 30) return;

    if (platform.styleIndex === -1) {
      // Final platform
      const g = ctx.createLinearGradient(rx, ry, rx, ry + rh);
      g.addColorStop(0, '#f8fafc');
      g.addColorStop(1, '#cbd5e1');
      ctx.fillStyle = g; ctx.fillRect(rx, ry, rw, rh);
      ctx.fillStyle = '#22c55e'; ctx.fillRect(rx, ry, rw, 6);
      return;
    }

    const style = BUILDING_STYLES[platform.styleIndex % BUILDING_STYLES.length];

    // Main Wall Body Gradient
    const wallG = ctx.createLinearGradient(rx, ry, rx + rw, ry + rh);
    wallG.addColorStop(0, style.wallTop);
    wallG.addColorStop(0.7, style.wallBot);
    wallG.addColorStop(1, style.wallTop);
    ctx.fillStyle = wallG;
    ctx.fillRect(rx, ry, rw, rh);

    // Architectural Trim Accents / Beams (Lime, Teal, Slate)
    ctx.fillStyle = style.wallAccent;
    ctx.fillRect(rx, ry, 8, rh); // Left vertical pillar
    ctx.fillRect(rx + rw - 8, ry, 8, rh); // Right vertical pillar
    ctx.fillRect(rx, ry, rw, 10); // Rooftop cornices

    // Top Roof Edge Shadow & Ledge
    ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
    ctx.fillRect(rx, ry + 10, rw, 4);

    // ── Glass Windows Grid with White Frames (Realistic Commercial Windows)
    const winW = 16, winH = 24, gapX = 14, gapY = 16;
    const winStartY = ry + 26;
    const wCols = Math.floor((rw - 28) / (winW + gapX));
    const wRows = Math.floor((CANVAS_HEIGHT - winStartY - 8) / (winH + gapY));

    // Batch all window frames first (one fillStyle call)
    ctx.fillStyle = style.winFrame;
    for (let r = 0; r < wRows; r++) {
      for (let c = 0; c < wCols; c++) {
        const wx = rx + 14 + c * (winW + gapX);
        const wy = winStartY + r * (winH + gapY);
        ctx.fillRect(wx - 2, wy - 2, winW + 4, winH + 4);
      }
    }
    // Batch all window glass (flat color — avoids per-window gradient creation)
    ctx.fillStyle = style.winColor;
    for (let r = 0; r < wRows; r++) {
      for (let c = 0; c < wCols; c++) {
        const wx = rx + 14 + c * (winW + gapX);
        const wy = winStartY + r * (winH + gapY);
        ctx.fillRect(wx, wy, winW, winH);
      }
    }
    // Single-pass reflection sheen (every other window)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
    for (let r = 0; r < wRows; r++) {
      for (let c = 0; c < wCols; c += 2) {
        const wx = rx + 14 + c * (winW + gapX);
        const wy = winStartY + r * (winH + gapY);
        ctx.fillRect(wx, wy, winW * 0.55, winH * 0.55);
      }
    }

    // Exterior Pipes Running Down Outside (Requirement: Pipes running outside)
    const pipeX = rx + (platform.x % 2 === 0 ? 20 : rw - 24);
    ctx.fillStyle = style.pipeColor;
    ctx.fillRect(pipeX, ry + 10, 8, rh);
    // Pipe metal brackets/joints (no save/restore needed here)
    ctx.fillStyle = '#475569';
    for (let py = ry + 30; py < ry + rh; py += 40) {
      ctx.fillRect(pipeX - 2, py, 12, 4);
    }

    // ── Rooftop Equipment (Water Tanks, Solar Panels, Satellite Dishes, HVAC)
    const cx = rx + rw / 2;
    if (style.roofEquipment === 'water_tank_wood') {
      // Water Tower Tank on Stilts
      const tx = rx + 30, ty = ry - 32;
      ctx.save();
      // Wooden Tank Cylinder
      const tg = ctx.createLinearGradient(tx, ty, tx + 28, ty);
      tg.addColorStop(0, '#78350f'); tg.addColorStop(0.5, '#b45309'); tg.addColorStop(1, '#451a03');
      ctx.fillStyle = tg;
      ctx.fillRect(tx, ty, 28, 26);
      // Roof cap
      ctx.fillStyle = '#92400e';
      ctx.beginPath(); ctx.arc(tx + 14, ty, 14, Math.PI, 0); ctx.fill();
      // Metal Stilts
      ctx.strokeStyle = '#475569'; ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(tx + 4, ty + 26); ctx.lineTo(tx + 4, ry);
      ctx.moveTo(tx + 24, ty + 26); ctx.lineTo(tx + 24, ry);
      ctx.moveTo(tx + 4, ty + 26); ctx.lineTo(tx + 24, ry);
      ctx.moveTo(tx + 24, ty + 26); ctx.lineTo(tx + 4, ry);
      ctx.stroke();
      ctx.restore();
    } else if (style.roofEquipment === 'satellite_dish') {
      // White Satellite Dish
      const dx = rx + rw - 45, dy = ry - 22;
      ctx.save();
      ctx.strokeStyle = '#64748b'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(dx, ry); ctx.lineTo(dx + 6, dy + 8); ctx.stroke();
      // Dish Bowl
      ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(dx + 6, dy + 6, 14, 10, -Math.PI / 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Receiver Arm
      ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(dx + 6, dy + 6); ctx.lineTo(dx - 4, dy - 4); ctx.stroke();
      ctx.restore();
    } else if (style.roofEquipment === 'solar_panel') {
      // Tilted Solar Panels + AC Units
      const sx = cx - 25, sy = ry - 18;
      ctx.save();
      ctx.fillStyle = '#1e3a8a'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(sx, sy + 14); ctx.lineTo(sx + 35, sy + 6); ctx.lineTo(sx + 35, sy - 4); ctx.lineTo(sx, sy + 4);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      // Solar grid lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.beginPath();
      ctx.moveTo(sx + 12, sy + 11); ctx.lineTo(sx + 12, sy + 1);
      ctx.moveTo(sx + 24, sy + 8); ctx.lineTo(sx + 24, sy - 2);
      ctx.stroke();
      ctx.restore();
    } else if (style.roofEquipment === 'hvac_garden') {
      // HVAC Fan Units + Roof Bush Greenery
      ctx.save();
      // Green Bush/Tree
      ctx.fillStyle = '#22c55e';
      ctx.beginPath(); ctx.arc(rx + 25, ry - 10, 12, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(rx + 35, ry - 14, 14, 0, Math.PI * 2); ctx.fill();
      // HVAC Box
      ctx.fillStyle = '#64748b'; ctx.fillRect(cx, ry - 16, 26, 16);
      ctx.fillStyle = '#334155'; ctx.beginPath(); ctx.arc(cx + 13, ry - 8, 5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // ── SmartFood Billboards & Branded Signs (one per building, larger, sequential)
    if (rw >= 140 && platform.logoIndex >= 0) {
      drawSmartFoodBillboard(ctx, rx, ry, rw, platform.logoIndex);
    }
  };

  // ── SmartFood Billboard Sign — Enhanced visibility, 2.5–3× larger, multi-pass glow & crisp backdrop ──
  const drawSmartFoodBillboard = (ctx, rx, ry, rw, logoIndex) => {
    const signW = Math.min(300, rw - 20);
    const signH = 130;
    const signX = rx + (rw - signW) / 2;
    const signY = ry + 12;

    // Use sequential logoIndex assigned at platform creation — no randomness
    const logos = logoImagesRef.current;
    const logoImg = (logos.length && logoIndex >= 0) ? logos[logoIndex % logos.length] : null;

    // 1. Elevated Card Backdrop with Drop Shadow
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.32)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
    rrect(ctx, signX, signY, signW, signH, 16, '#ffffff', '#0284c7', 3.5);
    ctx.restore();

    // 2. Subtle Top Accent Bar & Inner Light Gradient for High Contrast
    ctx.save();
    rrect(ctx, signX + 2, signY + 2, signW - 4, 6, 4, '#0ea5e9', null, 0);
    ctx.restore();

    if (logoImg && logoImg.complete && logoImg.naturalWidth > 0) {
      const padX = 14, padY = 12;
      const maxW = signW - padX * 2;
      const maxH = signH - padY * 2;
      const scale = Math.min(maxW / logoImg.naturalWidth, maxH / logoImg.naturalHeight);
      const lw = logoImg.naturalWidth * scale;
      const lh = logoImg.naturalHeight * scale;
      const lx = signX + (signW - lw) / 2;
      const ly = signY + (signH - lh) / 2;

      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      // Pass A: Soft White Outer Glow for contrast against any dark details
      ctx.shadowColor = 'rgba(255, 255, 255, 0.95)';
      ctx.shadowBlur = 12;
      ctx.drawImage(logoImg, lx, ly, lw, lh);

      // Pass B: Sharp Drop Shadow for depth
      ctx.shadowColor = 'rgba(15, 23, 42, 0.2)';
      ctx.shadowBlur = 5;
      ctx.shadowOffsetY = 2;
      ctx.drawImage(logoImg, lx, ly, lw, lh);

      // Pass C: Final Crisp Sharp Logo Overlay
      ctx.shadowColor = 'transparent';
      ctx.drawImage(logoImg, lx, ly, lw, lh);

      ctx.restore();
    } else {
      ctx.fillStyle = '#64748b';
      ctx.font = 'bold 16px Outfit, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('BRAND LOGO', signX + signW / 2, signY + signH / 2);
    }
  };

  // ── 5. Floating SmartFood Gold Coins ────────────────────────────────────────
  const drawSmartFoodCoins = (ctx, coins, cameraX, t) => {
    for (let coin of coins) {
      if (coin.collected) continue;
      const cx = coin.worldX - cameraX;
      if (cx < -30 || cx > CANVAS_WIDTH + 30) continue;

      const bob = Math.sin(t * 3.5 + coin.bobPhase) * 8;
      const cy = coin.worldY + bob;

      // Outer Gold Rim (flat color — no gradient, no shadow for perf)
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath(); ctx.arc(cx, cy, 14, 0, Math.PI * 2); ctx.fill();

      // Inner Coin Face
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath(); ctx.arc(cx, cy, 11, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.5; ctx.stroke();

      // Red Center Circle + "SF" Text
      ctx.fillStyle = '#ef4444';
      ctx.beginPath(); ctx.arc(cx, cy, 7.5, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 8px Outfit, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('SF', cx, cy + 0.5);
    }
  };

  // ── 6. Particles ────────────────────────────────────────────────────────────
  const drawParticles = (ctx, particles) => {
    for (let p of particles) {
      const alpha = p.life / p.maxLife;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * (0.3 + alpha * 0.7), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1; // reset after loop
  };

  // ── 6b. Feedback Popups (floating +1, milestone banners) ──────────────────
  const drawFeedbackPopups = (ctx, popups) => {
    ctx.save();
    for (let f of popups) {
      const alpha = Math.min(1, f.life / (f.maxLife * 0.3));
      ctx.globalAlpha = alpha;

      if (f.type === 'milestone') {
        // Large centered milestone banner
        const scale = 1 + (1 - f.life / f.maxLife) * 0.15;
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.scale(scale, scale);

        // Banner background pill
        const tw = ctx.measureText(f.text).width;
        const pw = Math.max(tw + 50, 120);
        rrect(ctx, -pw / 2, -22, pw, 44, 22, 'rgba(22, 163, 74, 0.9)', '#ffffff', 2);

        ctx.fillStyle = '#ffffff';
        ctx.font = '900 22px Outfit, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(f.text, 0, 1);
        ctx.restore();
      } else {
        // Floating +1 text
        ctx.fillStyle = f.color;
        ctx.font = '900 18px Outfit, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3;
        ctx.strokeText(f.text, f.x, f.y);
        ctx.fillText(f.text, f.x, f.y);
      }
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  };

  // ── 7. Finish Line Banner ──────────────────────────────────────────────────
  const drawFinishLine = (ctx, cameraX, t) => {
    const rx = FINISH_LINE_WORLD_X - cameraX;
    const ry = 380;

    // Checkerboard Banner Poles
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.2)'; ctx.shadowBlur = 8;
    ctx.fillStyle = '#334155';
    ctx.fillRect(rx - 5, ry - 210, 10, 210);
    ctx.fillRect(rx + 162, ry - 210, 10, 210);
    // Gold Caps
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath(); ctx.arc(rx, ry - 210, 10, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(rx + 167, ry - 210, 10, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // Banner Board
    ctx.save();
    rrect(ctx, rx - 1, ry - 178, 172, 58, 12, '#ffffff', '#22c55e', 3);
    ctx.restore();

    ctx.save();
    ctx.fillStyle = '#16a34a';
    ctx.font = '800 16px Outfit, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('FINISH LINE', rx + 86, ry - 158);

    ctx.fillStyle = '#475569';
    ctx.font = 'bold 11px Outfit, sans-serif';
    ctx.fillText('Ã¢Ëœâ€¦ 1500 METERS Ã¢Ëœâ€¦', rx + 86, ry - 136);
    ctx.restore();
  };

  // -- 8. Procedural IK Anime Runner -- 8-keyframe body-part animation -----------
  const drawAnimeRunnerPlayer = (ctx, px, py, runCycle, isJumping, vy, t) => {
    ctx.save();
    ctx.translate(px, py);

    // Body dimensions (calibrated to 75px PLAYER_HEIGHT)
    const HEAD_R = 11, HEAD_CY = -22, NECK_Y = -11, HIP_Y = 9;
    const THIGH_L = 15, SHIN_L = 13, FOOT_L = 10;
    const ARM_L = 10, FORE_L = 8;
    const TH_W = 6.5, SH_W = 5.5, AU_W = 5, AF_W = 4;

    let rT, rS, rF, lT, lS, lF, rA, rE, lA, lE, tilt, bobY;

    if (isJumping) {
      if (vy < 0) {
        // Ascending: both legs tucked, one arm punching forward, one pulling back (ref image)
        rT = 0.30; rS = 0.90; rF = 0.28; lT = -0.25; lS = 0.80; lF = 0.22;
        rA = 0.55; rE = 0.50; lA = -1.20; lE = 0.35;
        tilt = 0.10; bobY = -5;
        // Golden sparkle trail from feet
        ctx.save();
        const gx = 0, gy = HIP_Y + THIGH_L;
        for (let i = 0; i < 6; i++) {
          const ang = Math.PI * 0.5 + (i / 6) * Math.PI * 0.6 - Math.PI * 0.3;
          const r = 6 + i * 4 + Math.sin(t * 8 + i) * 2;
          const sz = 3.5 - i * 0.4;
          const alpha = 0.7 - i * 0.1;
          ctx.globalAlpha = alpha;
          ctx.fillStyle = i % 2 === 0 ? '#fbbf24' : '#f59e0b';
          ctx.beginPath();
          ctx.arc(gx - Math.cos(ang) * r, gy - Math.sin(ang) * r * 0.5, sz, 0, Math.PI * 2);
          ctx.fill();
        }
        // Sparkle stars
        ctx.globalAlpha = 0.85; ctx.fillStyle = '#fef08a';
        [[-18, gy - 4], [-28, gy + 2], [-14, gy - 10]].forEach(([sx, sy]) => {
          ctx.save(); ctx.translate(sx, sy); ctx.rotate(t * 3);
          ctx.beginPath();
          for (let p = 0; p < 4; p++) {
            const a = p * Math.PI / 2;
            ctx.lineTo(Math.cos(a) * 4, Math.sin(a) * 4);
            ctx.lineTo(Math.cos(a + Math.PI / 4) * 1.5, Math.sin(a + Math.PI / 4) * 1.5);
          }
          ctx.closePath(); ctx.fill(); ctx.restore();
        });
        ctx.globalAlpha = 1;
        ctx.restore();
      } else {
        // Descending: extend legs for landing prep
        rT = 0.18; rS = 0.28; rF = -0.15; lT = -0.12; lS = 0.32; lF = -0.10;
        rA = 0.65; rE = 0.38; lA = 0.50; lE = 0.35;
        tilt = 0.20; bobY = 2;
      }
    } else {
      // 8-keyframe run cycle
      const P = [
        [+0.62, 0.10, -0.25, -0.48, 0.22, +0.38, -0.50, 0.60, +0.50, 0.58, 0.17, +2.5],
        [+0.40, 0.46, -0.08, -0.28, 0.64, +0.50, -0.34, 0.65, +0.34, 0.62, 0.19, +3.6],
        [+0.07, 0.30, 0.00, +0.07, 0.33, 0.00, -0.08, 0.62, +0.08, 0.62, 0.16, +1.4],
        [-0.26, 0.14, +0.10, +0.60, 0.86, +0.40, +0.42, 0.68, -0.42, 0.65, 0.13, -0.4],
        [-0.62, 0.10, -0.25, +0.48, 0.22, +0.38, +0.50, 0.58, -0.50, 0.60, 0.17, +2.5],
        [-0.40, 0.46, -0.08, +0.28, 0.64, +0.50, +0.34, 0.62, -0.34, 0.65, 0.19, +3.6],
        [-0.07, 0.30, 0.00, -0.07, 0.33, 0.00, +0.08, 0.62, -0.08, 0.62, 0.16, +1.4],
        [+0.26, 0.14, +0.10, -0.60, 0.86, +0.40, -0.42, 0.65, +0.42, 0.68, 0.13, -0.4],
      ];
      const N = 8;
      const ff = ((runCycle * 5.0) % N + N) % N;
      const fi = Math.floor(ff), bl = ff - fi;
      const L = (a, b) => a + (b - a) * bl;
      const pA = P[fi], pB = P[(fi + 1) % N];
      rT = L(pA[0], pB[0]); rS = L(pA[1], pB[1]); rF = L(pA[2], pB[2]);
      lT = L(pA[3], pB[3]); lS = L(pA[4], pB[4]); lF = L(pA[5], pB[5]);
      rA = L(pA[6], pB[6]); rE = L(pA[7], pB[7]);
      lA = L(pA[8], pB[8]); lE = L(pA[9], pB[9]);
      tilt = L(pA[10], pB[10]); bobY = L(pA[11], pB[11]);
      if (bl < 0.22 && (fi === 0 || fi === 4)) {
        ctx.save(); ctx.globalAlpha = 0.48; ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(-10, HIP_Y + THIGH_L + SHIN_L - 3, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(-18, HIP_Y + THIGH_L + SHIN_L - 2, 3.2, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1; ctx.restore();
      }
    }

    ctx.translate(0, bobY);

    // IK helpers
    const legIK = (tA, sF, fA) => {
      const kx = Math.sin(tA) * THIGH_L, ky = Math.cos(tA) * THIGH_L;
      const sa = tA - sF;
      return { kx, ky, ax: kx + Math.sin(sa) * SHIN_L, ay: ky + Math.cos(sa) * SHIN_L, sa, fa: sa + fA };
    };
    const armIK = (sA, eF) => {
      const ex = Math.sin(sA) * ARM_L, ey = Math.cos(sA) * ARM_L;
      const fa = sA - eF;
      return { ex, ey, hx: ex + Math.sin(fa) * FORE_L, hy: ey + Math.cos(fa) * FORE_L };
    };
    const cap = (x1, y1, x2, y2, w, col) => {
      ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w * 2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
    };
    const shoe = (ax, ay, fA, dim) => {
      ctx.save(); ctx.translate(ax, ay); ctx.rotate(fA);
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.ellipse(FOOT_L * .45, 3, FOOT_L * .70, 3.8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = dim ? '#b91c1c' : '#dc2626';
      ctx.beginPath(); ctx.ellipse(FOOT_L * .40, -.5, FOOT_L * .62, 4.2, 0, 0, Math.PI * 2); ctx.fill();
      if (!dim) {
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath(); ctx.arc(FOOT_L - 1, -.5, 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.65)';
        ctx.beginPath(); ctx.ellipse(FOOT_L * .42, -1.8, FOOT_L * .30, 1.6, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    };
    const wrist = (hx, hy) => {
      ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(hx, hy, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#334155'; ctx.beginPath(); ctx.arc(hx, hy, 2.8, 0, Math.PI * 2); ctx.fill();
    };

    const RL = legIK(rT, rS, rF), LL = legIK(lT, lS, lF);
    const RA = armIK(rA, rE), LA = armIK(lA, lE);
    const rFront = rT > lT;
    const backLeg = rFront ? LL : RL, frontLeg = rFront ? RL : LL;
    const backArm = rFront ? RA : LA, frontArm = rFront ? LA : RA;
    const HX = 0, HY = HIP_Y, SX = 0, SY = NECK_Y;

    // 1. Back arm
    cap(SX, SY, SX + backArm.ex, SY + backArm.ey, AU_W, '#b91c1c');
    cap(SX + backArm.ex, SY + backArm.ey, SX + backArm.hx, SY + backArm.hy, AF_W, '#991b1b');
    wrist(SX + backArm.hx, SY + backArm.hy);

    // 2. Back leg
    cap(HX, HY, HX + backLeg.kx, HY + backLeg.ky, TH_W, '#1e293b');
    cap(HX + backLeg.kx, HY + backLeg.ky, HX + backLeg.ax, HY + backLeg.ay, SH_W, '#0f172a');
    shoe(HX + backLeg.ax, HY + backLeg.ay, backLeg.fa, true);

    // 3. Torso
    ctx.save(); ctx.rotate(tilt);
    ctx.fillStyle = '#991b1b';
    ctx.beginPath(); ctx.ellipse(-8, NECK_Y - 2, 6, 9, 0.28, 0, Math.PI * 2); ctx.fill();
    const hG = ctx.createLinearGradient(-11, NECK_Y, 11, HIP_Y + 6);
    hG.addColorStop(0, '#f87171'); hG.addColorStop(.4, '#ef4444'); hG.addColorStop(1, '#b91c1c');
    ctx.fillStyle = hG;
    ctx.beginPath();
    ctx.moveTo(-11, NECK_Y); ctx.lineTo(-12, HIP_Y + 3);
    ctx.quadraticCurveTo(-9, HIP_Y + 7, 0, HIP_Y + 7);
    ctx.quadraticCurveTo(9, HIP_Y + 7, 11, HIP_Y + 3);
    ctx.lineTo(10, NECK_Y); ctx.quadraticCurveTo(0, NECK_Y - 3, -11, NECK_Y);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#c41c1c'; ctx.lineWidth = 0.9;
    ctx.beginPath(); ctx.moveTo(0, NECK_Y + 1); ctx.lineTo(0, HIP_Y + 3); ctx.stroke();
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath(); ctx.moveTo(-5, NECK_Y); ctx.quadraticCurveTo(0, NECK_Y + 3, 5, NECK_Y);
    ctx.lineTo(3, NECK_Y + 2); ctx.quadraticCurveTo(0, NECK_Y + 5, -3, NECK_Y + 2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(4, NECK_Y + 8, 6, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.arc(4, NECK_Y + 8, 6, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#dc2626'; ctx.font = 'bold 5.5px Outfit,sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('SF', 4, NECK_Y + 8.5);
    ctx.restore();

    // 4. Head
    ctx.save();
    ctx.translate(Math.sin(tilt) * 8, HEAD_CY - bobY * .15);
    ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.roundRect(-3, HEAD_R - 1, 6, 8, 2); ctx.fill();
    ctx.fillStyle = '#fef3c7'; ctx.beginPath(); ctx.arc(0, 0, HEAD_R, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-6, 7); ctx.quadraticCurveTo(0, HEAD_R + 4, 6, 7); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(251,146,60,0.22)';
    ctx.beginPath(); ctx.ellipse(-8, 2, 3.5, 2.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(8, 2, 3.5, 2.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.ellipse(-HEAD_R - 1, 0, 3, 5, -.1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.ellipse(-HEAD_R - 1, 0, 1.5, 3, -.1, 0, Math.PI * 2); ctx.fill();
    // Left eye
    ctx.save(); ctx.translate(-4, -3);
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(0, 0, 4.5, 5.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1e3a5f'; ctx.beginPath(); ctx.ellipse(.5, .5, 3, 4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#050505'; ctx.beginPath(); ctx.ellipse(.5, .5, 1.8, 2.8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(-.8, -1.3, 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(1.4, 1.6, .8, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-4.8, -4.5); ctx.quadraticCurveTo(0, -6.5, 4.8, -4); ctx.stroke();
    ctx.restore();
    // Right eye
    ctx.save(); ctx.translate(5, -3);
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(0, 0, 4.5, 5.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1e3a5f'; ctx.beginPath(); ctx.ellipse(.5, .5, 3, 4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#050505'; ctx.beginPath(); ctx.ellipse(.5, .5, 1.8, 2.8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(-.8, -1.3, 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(1.4, 1.6, .8, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-4.8, -4.5); ctx.quadraticCurveTo(0, -6.5, 4.8, -4); ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-9, -9.5); ctx.lineTo(-1, -8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(1.5, -8); ctx.lineTo(10, -9.5); ctx.stroke();
    ctx.fillStyle = '#d97706'; ctx.beginPath(); ctx.ellipse(.5, 2.5, 1.2, .9, .2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#c2410c'; ctx.lineWidth = 1.7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(.5, 5.5, 4.2, .1, Math.PI * .88); ctx.stroke();
    // Hair
    ctx.fillStyle = '#0d1117'; ctx.beginPath();
    ctx.moveTo(-HEAD_R + 2, 4);
    ctx.lineTo(-HEAD_R - 4, -3); ctx.lineTo(-HEAD_R - 1, -7);
    ctx.lineTo(-HEAD_R - 6, -12); ctx.lineTo(-HEAD_R + 1, -14);
    ctx.lineTo(-HEAD_R - 2, -19); ctx.lineTo(-HEAD_R + 6, -17);
    ctx.lineTo(-HEAD_R + 3, -23); ctx.lineTo(-2, -20);
    ctx.lineTo(0, -25); ctx.lineTo(4, -20);
    ctx.lineTo(6, -24); ctx.lineTo(9, -19);
    ctx.lineTo(HEAD_R, -22); ctx.lineTo(HEAD_R + 1, -16);
    ctx.lineTo(HEAD_R + 4, -12); ctx.lineTo(HEAD_R + 2, -7);
    ctx.lineTo(HEAD_R + 4, -3); ctx.lineTo(HEAD_R, 1);
    ctx.lineTo(HEAD_R - 1, -7); ctx.lineTo(HEAD_R - 5, -3);
    ctx.lineTo(HEAD_R - 7, -8); ctx.lineTo(HEAD_R - 9, -2);
    ctx.lineTo(HEAD_R - 11, -6); ctx.lineTo(HEAD_R - 10, 1);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#2563eb'; ctx.globalAlpha = .18;
    ctx.beginPath(); ctx.moveTo(-7, -20); ctx.lineTo(-2, -17); ctx.lineTo(-5, -14); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(2, -22); ctx.lineTo(6, -18); ctx.lineTo(2, -16); ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.restore();

    // 5. Front leg
    cap(HX, HY, HX + frontLeg.kx, HY + frontLeg.ky, TH_W + 1, '#334155');
    ctx.fillStyle = '#475569'; ctx.beginPath(); ctx.arc(HX + frontLeg.kx, HY + frontLeg.ky, TH_W, 0, Math.PI * 2); ctx.fill();
    cap(HX + frontLeg.kx, HY + frontLeg.ky, HX + frontLeg.ax, HY + frontLeg.ay, SH_W, '#1e293b');
    {
      const gx = HX + frontLeg.kx + Math.sin(frontLeg.sa) * SHIN_L * .62;
      const gy = HY + frontLeg.ky + Math.cos(frontLeg.sa) * SHIN_L * .62;
      ctx.save(); ctx.translate(gx, gy); ctx.rotate(frontLeg.sa);
      ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.roundRect(-4.5, -3, 9, 5.5, 2); ctx.fill();
      ctx.restore();
    }
    shoe(HX + frontLeg.ax, HY + frontLeg.ay, frontLeg.fa, false);

    // 6. Front arm
    cap(SX, SY, SX + frontArm.ex, SY + frontArm.ey, AU_W + 1, '#ef4444');
    ctx.fillStyle = '#b91c1c'; ctx.beginPath(); ctx.arc(SX + frontArm.ex, SY + frontArm.ey, AU_W, 0, Math.PI * 2); ctx.fill();
    cap(SX + frontArm.ex, SY + frontArm.ey, SX + frontArm.hx, SY + frontArm.hy, AF_W, '#dc2626');
    wrist(SX + frontArm.hx, SY + frontArm.hy);

    ctx.restore();
  };


  // Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
  //  JSX RETURN (LIGHT THEME UI)
  // Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
  return (
    <div className="game-wrapper light-theme">
      <canvas
        ref={canvasRef}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
        className="game-canvas"
      />

      {/* ── LIGHT THEME HUD CARDS ── */}
      <div className="game-hud" style={{ display: gameState === 'PLAYING' ? 'flex' : 'none' }}>
        {/* Coin Card (Top Left) */}
        <div className="hud-card hud-coins-light">
          <div className="hud-card-icon coin-icon">SF</div>
          <div className="hud-card-content">
            <div className="hud-label-light">COINS</div>
            <div className="hud-value-light coin-val"><span ref={coinDisplayRef}>0</span></div>
          </div>
        </div>

        {/* Distance Card (Top Right) */}
        <div className="hud-card hud-distance-light">
          <div className="hud-card-icon dist-icon">M</div>
          <div className="hud-card-content">
            <div className="hud-label-light">DISTANCE</div>
            <div className="hud-dist-text-light" ref={distanceTextRef}>0m / 1500m</div>
            <div className="progress-bar-bg-light">
              <div ref={progressBarFillRef} className="progress-bar-fill-light" style={{ width: '0%' }} />
            </div>
          </div>
        </div>
      </div>

      {/* ── LARGE ORANGE JUMP BUTTON (Bottom Right) ── */}
      {gameState === 'PLAYING' && (
        <button
          className="jump-btn-orange"
          onPointerDown={(e) => {
            e.preventDefault();
            if (playerRef.current.isGrounded) {
              playerRef.current.vy = JUMP_FORCE;
              playerRef.current.isGrounded = false;
            }
          }}
        >
          <span className="jump-icon-orange">^</span>
          <span className="jump-label-orange">JUMP</span>
        </button>
      )}

      {/* ── Start Screen ── */}
      {gameState === 'START' && (
        <div className="overlay-screen-light start-screen-overlay">
          <div className="modal-card-light start-modal-card">
            {/* Tech Vaseegrah Logo */}
            <div className="brand-logo-wrap">
              <img src={techVLogoUrl} alt="Tech Vaseegrah" className="modal-brand-logo" />
            </div>

            <h1 className="modal-title-light start-title">Roof Runner</h1>
            <div className="modal-subtitle-badge">ROOFTOP DASH CHALLENGE</div>
            <p className="modal-description-light">
              Leap across realistic city office rooftops, collect SmartFood gold coins, and reach <strong>2000 meters!</strong>
            </p>

            <div className="instructions-list-light">
              <div className="instruction-item-light">
                <span className="key-badge-light">Space</span>
                <span className="or-text-light">or</span>
                <span className="key-badge-light">^</span>
                <span>Jump across buildings</span>
              </div>
              <div className="instruction-item-light">
                <span className="jump-key-badge-orange">JUMP</span>
                <span>Tap orange button (bottom-right)</span>
              </div>
              <div className="instruction-item-light">
                <span className="key-badge-light">Goal</span>
                <span>Reach <strong>2000m</strong> to WIN!</span>
              </div>
            </div>

            <button className="action-btn-orange start-btn-animated" onClick={startGame}>
              <span>START RUNNING</span>
              <span className="btn-icon-arrow">▶</span>
            </button>
          </div>
        </div>
      )}

      {/* ── Goal Reached (Win) Screen ── */}
      {gameState === 'WON' && (
        <div className="overlay-screen-light win-screen-overlay">
          <div className="modal-card-light win-modal-card">
            {/* Tech Vaseegrah Logo */}
            <div className="brand-logo-wrap">
              <img src={techVLogoUrl} alt="Tech Vaseegrah" className="modal-brand-logo" />
            </div>

            <div className="celebration-badge-anim">🏆</div>
            <h1 className="modal-title-light win-title-light">GOAL REACHED!</h1>
            <p className="win-subtitle-text">Awesome job! You conquered the rooftop challenge!</p>

            <div className="win-stats-container">
              <div className="win-stat-box">
                <div className="win-stat-icon">🪙</div>
                <div className="win-stat-info">
                  <div className="win-stat-label">COINS COLLECTED</div>
                  <div className="win-stat-value">{coinCountRef.current}</div>
                </div>
              </div>
              <div className="win-stat-box">
                <div className="win-stat-icon">🚩</div>
                <div className="win-stat-info">
                  <div className="win-stat-label">DISTANCE</div>
                  <div className="win-stat-value">2000m</div>
                </div>
              </div>
            </div>

            <button className="action-btn-green win-btn-animated" onClick={startGame}>
              <span>PLAY AGAIN</span>
              <span className="btn-icon-reload">🔄</span>
            </button>
          </div>
        </div>
      )}

      {/* ── Game Over (Lose) Screen ── */}
      {(gameState === 'LOST_FALLEN' || gameState === 'LOST_TIME') && (
        <div className="overlay-screen-light lose-screen-overlay">
          <div className="modal-card-light lose-modal-card">
            {/* Tech Vaseegrah Logo */}
            <div className="brand-logo-wrap">
              <img src={techVLogoUrl} alt="Tech Vaseegrah" className="modal-brand-logo" />
            </div>

            <div className="defeat-badge-anim">⚠️</div>
            <h1 className="modal-title-light lose-title-light">GAME OVER</h1>

            <div className="result-status-light lose-status-box">
              {gameState === 'LOST_FALLEN' ? 'You fell between buildings!' : 'Keep practicing and try again!'}
            </div>

            <p className="lose-hint-text">
              Tip: Time your jumps near rooftop edges to safely reach the next building.
            </p>

            <button className="action-btn-red lose-btn-animated" onClick={startGame}>
              <span>PLAY AGAIN</span>
              <span className="btn-icon-reload">🔄</span>
            </button>
          </div>
        </div>
      )}

      {/* ── Mobile Portrait Rotate Screen Prompt ── */}
      <div className="portrait-rotate-prompt">
        <div className="rotate-card-light">
          <div className="rotate-icon-anim">📱🔄</div>
          <h2 className="rotate-title">Please Rotate Your Device</h2>
          <p className="rotate-desc">
            This game is designed for horizontal landscape mode. Turn your phone sideways to start playing!
          </p>
          <button
            className="action-btn-orange"
            onClick={() => {
              lockLandscapeOrientation();
            }}
          >
            ROTATE TO LANDSCAPE 🔄
          </button>
        </div>
      </div>
    </div>
  );
}
