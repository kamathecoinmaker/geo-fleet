import React, { useRef, useEffect } from 'react';
import Map, { NavigationControl } from 'react-map-gl';
import { DeckGL } from '@deck.gl/react';
import { ScatterplotLayer } from '@deck.gl/layers';
import { useSocket } from '../hooks/useSocket';

const MAP_STYLE = 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json';
const INITIAL_VIEW_STATE = { longitude:-74.006, latitude:40.7128, zoom:12 };
function color(s) { return s<30?[34,139,34]:s<60?[255,165,0]:[255,0,0]; }

export default function MapComponent({ paused, filterId, setFilteredCount }) {
  const { getTrucks } = useSocket();
  const deckRef = useRef(null);
  const layerRef = useRef(null);

  useEffect(() => {
    const layer = new ScatterplotLayer({
      id:'trucks', data:[], getPosition:d=>[d.lng,d.lat], getFillColor:d=>color(d.speed),
      getRadius:40, radiusMinPixels:2, radiusMaxPixels:8, opacity:0.8
    });
    layerRef.current = layer;
    if (deckRef.current) deckRef.current.deck.layers = [layer];
  }, []);

  useEffect(() => {
    let raf;
    const animate = () => {
      if (!paused && deckRef.current && layerRef.current) {
        const trucks = getTrucks();
        const filtered = filterId ? trucks.filter(t=>t.id===parseInt(filterId,10)) : trucks;
        layerRef.current.props.data = filtered;
        deckRef.current.deck.setNeedsRedraw();
        setFilteredCount && setFilteredCount(filtered.length);
      }
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return ()=>cancelAnimationFrame(raf);
  }, [paused, filterId, getTrucks, setFilteredCount]);

  return (
    <DeckGL ref={deckRef} initialViewState={INITIAL_VIEW_STATE} controller style={{position:'relative',width:'100%',height:'100vh'}}>
      <Map mapStyle={MAP_STYLE} mapLib={import('maplibre-gl')} style={{position:'absolute',top:0,left:0,width:'100%',height:'100%'}}>
        <NavigationControl/>
      </Map>
    </DeckGL>
  );
}
