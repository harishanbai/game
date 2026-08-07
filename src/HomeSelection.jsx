import React from 'react';
import techVLogoUrl from './assets/tech-v-logo.webp';
import './HomeSelection.css';

const GAMES_LIST = [
  {
    id: 'roof-runner',
    title: 'ROOF RUNNER',
    tag: 'CHALLENGE',
    description: 'Run across rooftops, collect coins, reach 1500m, and win rewards.',
    icon: '🏃‍♂️',
  },
];

export default function HomeSelection({ onSelectGame }) {
  return (
    <div className="home-wrapper">
      {/* Background Soft Glow */}
      <div className="home-bg-glow" />

      <div className="home-container">
        {/* Top Header Branding */}
        <header className="home-header">
          <div className="home-logo-wrap">
            <img
              src={techVLogoUrl || '/tech-v-logo.webp'}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = '/tech-v-logo.webp';
              }}
              alt="Tech Vaseegrah"
              className="home-logo"
            />
          </div>

          <h1 className="home-main-title">MULTIPLY YOUR TECH</h1>
          <div className="home-subtitle-badge">SELECT A CHALLENGE BELOW</div>
        </header>

        {/* Game Challenge Cards List */}
        <main className="home-cards-section">
          {GAMES_LIST.map((game) => (
            <div
              key={game.id}
              className="game-card"
              onClick={() => onSelectGame(game.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectGame(game.id);
                }
              }}
            >
              {/* Left Game Icon */}
              <div className="game-card-icon-wrap">
                <span>{game.icon}</span>
              </div>

              {/* Center Game Details */}
              <div className="game-card-details">
                <div className="game-card-header-row">
                  <h2 className="game-card-title">{game.title}</h2>
                  {game.tag && <span className="game-card-tag">{game.tag}</span>}
                </div>
                <p className="game-card-desc">{game.description}</p>
              </div>

              {/* Right Green Arrow Action Button */}
              <div className="game-card-action">
                <span>➔</span>
              </div>
            </div>
          ))}
        </main>
      </div>

      {/* Footer Branding */}
      <footer className="home-footer">
        POWERED BY TECH VASEEGRAH
      </footer>
    </div>
  );
}
