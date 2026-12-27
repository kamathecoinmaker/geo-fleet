import React, { useState } from 'react';
export default function ControlPanel({ paused, onTogglePause, onFilterChange }) {
  const [val, setVal] = useState('');
  const submit = e => { e.preventDefault(); onFilterChange(val); };
  return (
    <div className="control-panel">
      <button onClick={onTogglePause} className="control-btn">{paused?'▶ Play':'⏸ Pause'}</button>
      <form onSubmit={submit} className="filter-form">
        <input value={val} onChange={e=>setVal(e.target.value)} placeholder="Filter truck ID"/>
        <button type="submit">Filter</button>
        <button type="button" onClick={()=>{setVal(''); onFilterChange('');}}>Clear</button>
      </form>
    </div>
  );
}
