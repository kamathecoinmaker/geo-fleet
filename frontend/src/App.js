import React, { useState } from 'react';
import MapComponent from './components/MapComponent';
import ControlPanel from './components/ControlPanel';
import HUD from './components/HUD';
import './App.css';

export default function App() {
  const [paused, setPaused] = useState(false);
  const [filterId, setFilterId] = useState('');
  const [filteredCount, setFilteredCount] = useState(undefined);
  return (
    <div className="app">
      <MapComponent paused={paused} filterId={filterId} setFilteredCount={setFilteredCount}/>
      <ControlPanel paused={paused} onTogglePause={()=>setPaused(!paused)} onFilterChange={setFilterId}/>
      <HUD paused={paused} filteredCount={filteredCount}/>
    </div>
  );
}
