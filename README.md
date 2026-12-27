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

## Getting Started

### Requirements

- Node.js 18 or later
- npm
- Docker (optional)

### 1. Start the backend

Open a terminal:

```bash
cd backend
npm install
npm start
```

The backend listens on port `3001` by default. Set the `PORT` environment variable to change it.

### 2. Start the frontend

In a second terminal:

```bash
cd frontend
npm install
npm start
```

The React development server normally opens at [http://localhost:3000](http://localhost:3000).

> **Integration note:** The current frontend does not include a development proxy or configurable backend URL. The Socket.IO client also needs to connect explicitly to the server's `/fleet` namespace. Configure the frontend's Socket.IO URL/namespace and the development or production proxy before expecting the browser and backend to communicate across separate ports or containers.

## Docker

The repository includes a backend Dockerfile and a frontend Dockerfile. Build each image from its own directory:

```bash
# Backend image
cd backend
docker build -t geo-fleet-backend .

# Frontend image
cd ../frontend
docker build -t geo-fleet-frontend .
```

Run the containers with an appropriate network and configure the frontend web server to proxy Socket.IO traffic to the backend. The frontend Dockerfile serves the compiled React application with Nginx; it does not currently define that backend proxy.

## API and Events

| Type | Path / Event | Description |
| --- | --- | --- |
| HTTP GET | `/trucks/latest` | Returns the latest simulated truck records as JSON. |
| Socket.IO namespace | `/fleet` | Namespace intended for fleet update clients. |
| Socket.IO event | `truck-update` | Broadcasts a MessagePack-encoded array of vehicle records every second. |

A vehicle record has this shape:

```json
{
  "id": 1,
  "lat": 40.7128,
  "lng": -74.006,
  "speed": 42.5
}
```

The values above illustrate the record format; coordinates and speed are generated dynamically.

## Current Scope and Limitations

Geo-Fleet is an experimental demonstration, not a production fleet-management platform.

- Vehicle positions and speeds are randomly simulated; there is no GPS hardware or external telemetry integration.
- Vehicle state is held in memory and resets when the backend restarts. There is no database or historical route storage.
- The map's initial view and generated coordinates are hard-coded around New York City.
- The backend currently allows cross-origin Socket.IO connections from any origin. Restrict CORS to trusted frontend origins before deployment.
- The frontend and backend do not yet have complete cross-container routing or environment-based endpoint configuration.
- The current frontend Socket.IO hook needs its namespace connection corrected to match the backend's `/fleet` namespace. Until that is fixed and the network path is configured, the live connection should be treated as unfinished.
- Pause currently stops map updates in the visualisation; it does not stop the backend simulation.
- There is no authentication, authorisation, tenant separation, or persistent user configuration.

## Potential Next Steps

- Correct and centralise the Socket.IO namespace connection so the map and dashboard share one connection.
- Add configurable API and Socket.IO endpoints for local, container, and hosted environments.
- Configure an Nginx reverse proxy and restrict CORS to approved origins.
- Replace simulated vehicles with authenticated GPS/telematics ingestion.
- Persist current vehicle state and historical location data.
- Add fleet groups, vehicle detail views, geofences, alerts, and role-based access.

## License

No license file is currently included. Contact the repository owner for permission before redistributing or reusing the project.
