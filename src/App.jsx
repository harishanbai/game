import React, { useState } from 'react';
import HomeSelection from './HomeSelection';
import GameContainer from './GameContainer';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('home');

  return (
    <div className="app-container">
      {currentView === 'home' ? (
        <HomeSelection onSelectGame={() => setCurrentView('roof-runner')} />
      ) : (
        <GameContainer />
      )}
    </div>
  );
}

export default App;
