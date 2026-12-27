import { useEffect, useRef, useCallback, useState } from 'react';
import { io } from 'socket.io-client';
import msgpack from 'msgpack-lite';

export function useSocket() {
  const [connected, setConnected] = useState(false);
  const trucksRef = useRef([]);
  const latestRef = useRef(null);

  useEffect(() => {
    const socket = io({ path: '/socket.io', transports: ['websocket'] });
    const fleet = socket.connect('/fleet');
    fleet.on('connect', ()=> setConnected(true));
    fleet.on('disconnect', ()=> setConnected(false));
    fleet.on('truck-update', (binary) => {
      const trucks = msgpack.decode(new Uint8Array(binary));
      trucksRef.current = trucks;
      latestRef.current = trucks;
    });
    return () => { fleet.disconnect(); socket.disconnect(); };
  }, []);

  const getTrucks = useCallback(()=>trucksRef.current,[]);
  const getLatestData = useCallback(()=>latestRef.current,[]);
  return { connected, getTrucks, getLatestData };
}
