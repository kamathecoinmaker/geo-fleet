# Geo-Fleet

Geo-Fleet is a real-time fleet-tracking prototype built with a Node.js event-streaming backend and a React map interface. It simulates a fleet of 1,000 vehicles, streams their changing positions and speeds over Socket.IO, encodes update payloads with MessagePack, and visualises the vehicles on a MapLibre map using deck.gl.

The project demonstrates an event-driven approach to live geospatial data visualisation. The current repository is a prototype: the vehicle data is simulated in memory rather than collected from physical GPS devices or stored in a database.

## Features

- **Live vehicle simulation:** Generates 1,000 simulated trucks around a New York City starting point and updates their coordinates and speeds.
- **Real-time event delivery:** Emits fleet updates through a Socket.IO namespace once per second.
- **Compact binary payloads:** Uses MessagePack to encode vehicle update arrays before transmission.
- **Interactive map visualisation:** Uses MapLibre GL for the basemap and deck.gl's `ScatterplotLayer` to render vehicle positions.
- **Fleet controls:** Provides pause/resume rendering and a truck-ID filter.
- **Live dashboard:** Displays connection state, visible truck count, average speed, and a live/paused indicator.
- **Container setup:** Includes separate Dockerfiles for the backend and frontend.

## Technology Stack

| Area | Technologies |
| --- | --- |
| Backend | Node.js, Express |
| Real-time communication | Socket.IO |
| Data encoding | MessagePack (`msgpack-lite`) |
| Frontend | React 18 |
| Geospatial rendering | MapLibre GL, react-map-gl, deck.gl |
| Containerisation | Docker, Nginx |

## Project Structure

```text
geo-fleet/
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   └── server.js
└── frontend/
    ├── Dockerfile
    ├── package.json
    ├── public/
    │   └── index.html
    └── src/
        ├── App.js
        ├── App.css
        ├── components/
        │   ├── ControlPanel.js
        │   ├── HUD.js
        │   └── MapComponent.js
        └── hooks/
            └── useSocket.js
```

## How It Works

1. The Express server starts an HTTP server and attaches Socket.IO.
2. The backend creates 1,000 simulated vehicles with an ID, latitude, longitude, and speed.
3. A one-second simulation loop adjusts each vehicle's position and speed, then encodes the full fleet array with MessagePack.
4. The backend emits the encoded update as a `truck-update` event on the `/fleet` Socket.IO namespace.
5. The React interface receives updates, decodes the payload, and supplies vehicle data to a deck.gl scatterplot layer.
6. The map renders vehicle positions and uses speed-based colours: green for lower speeds, orange for medium speeds, and red for higher speeds.

The initial map view and generated coordinates are centred around New York City. The `GET /trucks/latest` backend route returns the latest in-memory vehicle positions as JSON.


No license file is currently included. Contact the repository me for permission before redistributing or reusing the project.
