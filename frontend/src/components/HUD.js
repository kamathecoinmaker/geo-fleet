import React, { useState, useEffect } from 'react';
import { useSocket } from '../hooks/useSocket';
export default function HUD({ paused, filteredCount }) {
  const { connected, getLatestData } = useSocket();
  const [stats, setStats] = useState({count:0, avgSpeed:0});
  useEffect(() => {
    const id = setInterval(() => {
      const trucks = getLatestData();
      if (trucks) {
        const count = trucks.length;
        const avg = trucks.reduce((s,t)=>s+t.speed,0)/(count||1);
        setStats({count, avgSpeed:avg.toFixed(1)});
      }
    },500);
    return ()=>clearInterval(id);
  }, [getLatestData]);
  return (
    <div className="hud">
      <div className="hud-item"><span>Connection:</span><span className={connected?'green':'red'}>{connected?'ONLINE':'OFFLINE'}</span></div>
      <div className="hud-item"><span>Trucks:</span><span>{filteredCount!==undefined?filteredCount:stats.count}</span></div>
      <div className="hud-item"><span>Avg Speed:</span><span>{stats.avgSpeed} km/h</span></div>
      <div className="hud-item"><span>Status:</span><span>{paused?'PAUSED':'LIVE'}</span></div>
    </div>
  );
}
