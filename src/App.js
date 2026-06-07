import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import LandingPage from './LandingPage';
import GroupBooking from './GroupBooking';
import ExpertBooking from './ExpertBooking';

function App() {
  const [currentView, setCurrentView] = useState('landing');

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {currentView === 'landing' && <LandingPage setView={setCurrentView} />}
      {currentView === 'group' && <GroupBooking setView={setCurrentView} />}
      {currentView === 'expert' && <ExpertBooking setView={setCurrentView} />}
    </div>
  );
}

export default App;