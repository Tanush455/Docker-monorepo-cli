import { WebSocketServer, WebSocket } from 'ws';

const wss = new WebSocketServer({ port: 3001 });

wss.on('connection', function connection(ws) {
  ws.on('error', console.error);

  ws.send('hi there from server basic ws backend in the ws');

  ws.on('message', function message(data) {
    console.log('received: %s', data);
  });
});

console.log('WebSocket server is running on ws://localhost:3001');
