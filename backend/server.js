const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const msgpack = require('msgpack-lite');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

const PORT = process.env.PORT || 3001;
const TRUCK_COUNT = 1000;
const latest = new Map();

function createTrucks() {
  const arr = [];
  for (let i=1;i<=TRUCK_COUNT;i++) {
    const t = { id:i, lat:40.7128+(Math.random()-0.5)*0.2, lng:-74.006+(Math.random()-0.5)*0.2, speed:Math.random()*80 };
    arr.push(t); latest.set(i, t);
  }
  return arr;
}
function updateTrucks(arr) {
  for (const t of arr) {
    t.lat += (Math.random()-0.5)*0.002;
    t.lng += (Math.random()-0.5)*0.002;
    t.speed = Math.min(120, Math.max(0, t.speed + (Math.random()-0.5)*10));
    latest.set(t.id, {...t});
  }
}
function startSimulation(nsp) {
  const trucks = createTrucks();
  setInterval(() => { updateTrucks(trucks); nsp.emit('truck-update', msgpack.encode(trucks)); }, 1000);
}

app.get('/trucks/latest', (req,res)=> res.json(Array.from(latest.values())));
const fleet = io.of('/fleet');
fleet.on('connection', socket => console.log('Client connected'));
server.listen(PORT, () => { console.log(`Geo-Fleet on ${PORT}`); startSimulation(fleet); });
