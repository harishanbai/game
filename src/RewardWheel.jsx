import React, { useEffect, useRef, useState, useCallback } from 'react';
import './RewardWheel.css';

// ─── Reward definitions with Rarity tags ─────────────────────────────────────
const REWARDS = [
  { name: 'Cap',          emoji: '🧢', rarity: 'COMMON',    color: '#3b82f6', dark: '#1d4ed8' },
  { name: 'T-Shirt',      emoji: '👕', rarity: 'COMMON',    color: '#06b6d4', dark: '#0891b2' },
  { name: 'Water Bottle', emoji: '💧', rarity: 'COMMON',    color: '#0ea5e9', dark: '#0369a1' },
  { name: 'Coffee Mug',   emoji: '☕', rarity: 'COMMON',    color: '#14b8a6', dark: '#0f766e' },
  { name: 'Backpack',     emoji: '🎒', rarity: 'RARE',      color: '#10b981', dark: '#047857' },
  { name: 'Keychain',     emoji: '🔑', rarity: 'COMMON',    color: '#6366f1', dark: '#4338ca' },
  { name: 'Sticker Pack', emoji: '🎨', rarity: 'COMMON',    color: '#8b5cf6', dark: '#6d28d9' },
  { name: 'Lunch Box',    emoji: '🍱', rarity: 'RARE',      color: '#a855f7', dark: '#7e22ce' },
  { name: 'Umbrella',     emoji: '☂️', rarity: 'RARE',      color: '#d946ef', dark: '#a21caf' },
  { name: 'Cooler Bag',   emoji: '🧊', rarity: 'RARE',      color: '#ec4899', dark: '#be185d' },
  { name: 'Wristband',    emoji: '⌚', rarity: 'COMMON',    color: '#f43f5e', dark: '#be123c' },
  { name: 'Mobile Stand', emoji: '📱', rarity: 'RARE',      color: '#f97316', dark: '#c2410c' },
  { name: 'Notebook',     emoji: '📓', rarity: 'COMMON',    color: '#eab308', dark: '#a16207' },
  { name: 'Gift Voucher', emoji: '🎫', rarity: 'EPIC',      color: '#f59e0b', dark: '#b45309' },
  { name: 'Mystery Gift', emoji: '🎁', rarity: 'LEGENDARY', color: '#8b5cf6', dark: '#4c1d95' },
];

const RARITY_DETAILS = {
  COMMON:    { label: 'COMMON',    bg: 'linear-gradient(135deg, #3b82f6, #1d4ed8)', text: '#dbeafe', border: '#60a5fa' },
  RARE:      { label: 'RARE',      bg: 'linear-gradient(135deg, #10b981, #047857)', text: '#d1fae5', border: '#34d399' },
  EPIC:      { label: 'EPIC',      bg: 'linear-gradient(135deg, #a855f7, #6b21a8)', text: '#f3e8ff', border: '#c084fc' },
  LEGENDARY: { label: 'LEGENDARY', bg: 'linear-gradient(135deg, #f59e0b, #b45309)', text: '#fffbe6', border: '#fbbf24' },
};

// ─── Custom Easing: Anticipation start + Smooth Deceleration ─────────
function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3.5);
}

// ─── High-End Wheel Render Function ─────────────────────────────────────────
function drawWheel(canvas, rotation, bulbState = 0) {
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.width / dpr;
  const height = canvas.height / dpr;

  ctx.save();
  ctx.scale(dpr, dpr);

  const N = REWARDS.length;
  const segAngle = (2 * Math.PI) / N;
  const cx = width / 2;
  const cy = height / 2;
  const outerR = cx - 2;
  const rimWidth = Math.max(16, Math.round(cx * 0.12));
  const wheelR = outerR - rimWidth;

  ctx.clearRect(0, 0, width, height);

  // 1. Outer Metallic Gold & Bronze Rim Frame
  const rimGrad = ctx.createRadialGradient(cx, cy, wheelR, cx, cy, outerR);
  rimGrad.addColorStop(0, '#581c87');
  rimGrad.addColorStop(0.3, '#fbbf24');
  rimGrad.addColorStop(0.6, '#b45309');
  rimGrad.addColorStop(0.85, '#fef08a');
  rimGrad.addColorStop(1, '#3b0764');
  ctx.fillStyle = rimGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
  ctx.arc(cx, cy, wheelR, 0, Math.PI * 2, true);
  ctx.fill();

  // 2. Beveled Metallic Inset Shadow
  ctx.beginPath();
  ctx.arc(cx, cy, wheelR, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.6)';
  ctx.lineWidth = 4;
  ctx.stroke();

  // 3. Wheel Segments
  for (let i = 0; i < N; i++) {
    const reward = REWARDS[i];
    const startAngle = rotation + i * segAngle;
    const endAngle = startAngle + segAngle;
    const midAngle = startAngle + segAngle / 2;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, wheelR, startAngle, endAngle);
    ctx.closePath();

    // Multi-stop radial gradient for rich 3D sphere look
    const segGrad = ctx.createRadialGradient(cx, cy, 10, cx, cy, wheelR);
    segGrad.addColorStop(0, '#ffffff');
    segGrad.addColorStop(0.25, reward.color);
    segGrad.addColorStop(0.8, reward.dark);
    segGrad.addColorStop(1, '#0f051d');
    ctx.fillStyle = segGrad;
    ctx.fill();

    // Segment divider lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    // Render ONLY Clean Visual Icons (No Text, No Labels, No Typography)
    const contentR = wheelR * 0.62;
    const tx = cx + Math.cos(midAngle) * contentR;
    const ty = cy + Math.sin(midAngle) * contentR;

    ctx.save();
    ctx.translate(tx, ty);
    ctx.rotate(midAngle + Math.PI / 2);

    // Sharp High-Quality Visual Icon
    const iconSize = Math.max(16, Math.round(wheelR * 0.14));
    ctx.font = `${iconSize}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.75)';
    ctx.shadowBlur = 6;
    ctx.shadowOffsetY = 2;
    ctx.fillText(reward.emoji, 0, 0);
    ctx.restore();
  }

  // 4. Perimeter Glowing Light Bulbs/Pegs
  const numPegs = N * 2;
  const pegR = outerR - rimWidth / 2;
  for (let p = 0; p < numPegs; p++) {
    const angle = (p * Math.PI * 2) / numPegs;
    const px = cx + Math.cos(angle) * pegR;
    const py = cy + Math.sin(angle) * pegR;

    const isLit = (p + bulbState) % 2 === 0;

    ctx.save();
    ctx.beginPath();
    ctx.arc(px, py, Math.max(3, rimWidth * 0.18), 0, Math.PI * 2);

    if (isLit) {
      ctx.fillStyle = '#fef08a';
      ctx.shadowColor = '#fbbf24';
      ctx.shadowBlur = 10;
    } else {
      ctx.fillStyle = '#78350f';
      ctx.shadowColor = 'transparent';
    }
    ctx.fill();
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }

  // 5. Center Golden Crown Cap with Trophy Icon
  ctx.save();
  const capR = wheelR * 0.22;
  const capGrad = ctx.createRadialGradient(cx - capR * 0.3, cy - capR * 0.3, 2, cx, cy, capR);
  capGrad.addColorStop(0, '#ffffff');
  capGrad.addColorStop(0.3, '#fef08a');
  capGrad.addColorStop(0.7, '#f59e0b');
  capGrad.addColorStop(1, '#78350f');

  ctx.beginPath();
  ctx.arc(cx, cy, capR, 0, Math.PI * 2);
  ctx.fillStyle = capGrad;
  ctx.shadowColor = 'rgba(0, 0, 0, 0.6)';
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 4;
  ctx.fill();

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Center emblem trophy icon
  const trophySize = Math.round(capR * 1.1);
  ctx.font = `${trophySize}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('🏆', cx, cy + 1);
  ctx.restore();

  ctx.restore();
}

// ─── Particle Sparks Generator ──────────────────────────────────────────────
function generateSparkles(count = 40) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 4 + Math.random() * 8,
    duration: 1.5 + Math.random() * 2,
    delay: Math.random() * 1.5,
    color: ['#fbbf24', '#f59e0b', '#38bdf8', '#c084fc', '#4ade80'][Math.floor(Math.random() * 5)],
  }));
}

export default function RewardWheel({ coinsCollected, onPlayAgain }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const startTsRef = useRef(null);

  const [phase, setPhase] = useState('ready'); // 'ready' | 'spinning' | 'reveal'
  const [winnerIdx, setWinnerIdx] = useState(null);
  const [bulbFrame, setBulbFrame] = useState(0);
  const [sparkles, setSparkles] = useState([]);

  // Responsive Wheel Sizing
  const getWheelSize = () => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const minDim = Math.min(vw * 0.48, vh * 0.52, 340);
    return Math.max(220, Math.round(minDim));
  };

  const [wheelSize, setWheelSize] = useState(getWheelSize);

  useEffect(() => {
    const handleResize = () => setWheelSize(getWheelSize());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Blinking rim lights timer
  useEffect(() => {
    const interval = setInterval(() => {
      setBulbFrame((prev) => (prev + 1) % 2);
    }, 300);
    return () => clearInterval(interval);
  }, []);

  // Render initial wheel
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = wheelSize * dpr;
    canvas.height = wheelSize * dpr;
    canvas.style.width = `${wheelSize}px`;
    canvas.style.height = `${wheelSize}px`;
    drawWheel(canvas, -Math.PI / 2, bulbFrame);
  }, [wheelSize, bulbFrame]);

  // Spin trigger
  const handleSpin = useCallback(() => {
    if (phase !== 'ready') return;

    const N = REWARDS.length;
    const segAngle = (2 * Math.PI) / N;

    // Pick winning item
    const winner = Math.floor(Math.random() * N);
    setWinnerIdx(winner);

    const spins = 9; // Number of full spins
    const targetAngle = -Math.PI / 2 - (winner + 0.5) * segAngle + spins * 2 * Math.PI;
    const DURATION_MS = 4500;

    setPhase('spinning');
    startTsRef.current = null;

    const animate = (ts) => {
      if (!startTsRef.current) startTsRef.current = ts;
      const elapsed = ts - startTsRef.current;
      const progress = Math.min(elapsed / DURATION_MS, 1);
      const easedP = easeOutCubic(progress);

      const currentAngle = -Math.PI / 2 + easedP * (targetAngle + Math.PI / 2);

      const canvas = canvasRef.current;
      if (canvas) {
        const dpr = window.devicePixelRatio || 1;
        if (canvas.width !== wheelSize * dpr) {
          canvas.width = wheelSize * dpr;
          canvas.height = wheelSize * dpr;
          canvas.style.width = `${wheelSize}px`;
          canvas.style.height = `${wheelSize}px`;
        }
        drawWheel(canvas, currentAngle, Math.floor(elapsed / 100) % 2);
      }

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        if (canvas) {
          const dpr = window.devicePixelRatio || 1;
          canvas.width = wheelSize * dpr;
          canvas.height = wheelSize * dpr;
          canvas.style.width = `${wheelSize}px`;
          canvas.style.height = `${wheelSize}px`;
          drawWheel(canvas, targetAngle % (2 * Math.PI), 0);
        }
        setTimeout(() => {
          setPhase('reveal');
          setSparkles(generateSparkles(45));
        }, 350);
      }
    };

    rafRef.current = requestAnimationFrame(animate);
  }, [phase, wheelSize]);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const prize = winnerIdx !== null ? REWARDS[winnerIdx] : null;
  const rarityInfo = prize ? RARITY_DETAILS[prize.rarity] || RARITY_DETAILS.COMMON : null;

  return (
    <div className="rw-overlay-premium">
      {/* Background Rotating Sunburst Rays */}
      <div className="rw-sunburst-bg" />

      {/* Floating Sparkle Particles */}
      <div className="rw-sparkles-container">
        {sparkles.map((s) => (
          <div
            key={s.id}
            className="rw-sparkle"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              backgroundColor: s.color,
              animationDuration: `${s.duration}s`,
              animationDelay: `${s.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Top Victory Celebration Banner */}
      <div className="rw-header-banner">
        <div className="rw-crown-icon">👑</div>
        <h1 className="rw-victory-title">VICTORY REWARD</h1>
        <div className="rw-milestone-pill">
          <span>🚩 1500m COMPLETED</span>
        </div>
      </div>

      {/* Center Wheel Stage */}
      <div className="rw-stage-wrapper">
        <div className="rw-stage-glow" />
        
        <div className="rw-wheel-box">
          {/* Top Pointer Arrow */}
          <div className="rw-top-pointer">
            <div className="rw-pointer-gem">💎</div>
          </div>

          <canvas
            ref={canvasRef}
            className="rw-canvas-element"
            width={wheelSize}
            height={wheelSize}
          />
        </div>
      </div>

      {/* Action Controls & Reveal Area */}
      <div className="rw-bottom-area">
        {phase === 'ready' && (
          <button className="rw-spin-button-gold" onClick={handleSpin}>
            <span className="rw-spin-glow" />
            <span className="rw-spin-text">SPIN WHEEL 🎰</span>
          </button>
        )}

        {phase === 'spinning' && (
          <div className="rw-spinning-indicator">
            <div className="rw-spin-spinner" />
            <span>SPINNING FOR PRIZE...</span>
          </div>
        )}

        {phase === 'reveal' && prize && rarityInfo && (
          <div className="rw-reveal-modal">
            {/* Rarity Badge */}
            <div
              className="rw-rarity-badge"
              style={{
                background: rarityInfo.bg,
                borderColor: rarityInfo.border,
                color: rarityInfo.text,
              }}
            >
              ★ {rarityInfo.label} REWARD ★
            </div>

            {/* 3D Prize Card */}
            <div className="rw-prize-card-3d">
              <div className="rw-card-sunburst" />
              <div className="rw-prize-emoji-wrap">
                <span className="rw-prize-emoji-large">{prize.emoji}</span>
              </div>
              <h2 className="rw-prize-title">{prize.name}</h2>
              <p className="rw-prize-sub">UNLOCKED IN ROOF RUNNER</p>
            </div>

            {/* Play Again Action Button */}
            <button className="rw-play-again-btn-green" onClick={onPlayAgain}>
              <span>CLAIM & PLAY AGAIN</span>
              <span className="rw-btn-arrow">➔</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
