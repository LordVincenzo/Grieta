// Puente en vivo: pasa los mensajes de una sala a la otra persona cuando no se pueden conectar directo.
import http from 'node:http';
import { WebSocketServer } from 'ws';

const salas = new Map(), server = http.createServer((q, s) => { s.statusCode = 426; s.end('en vivo'); }), wss = new WebSocketServer({ server, maxPayload: 4096 });
wss.on('connection', (ws, q) => {
  const k = new URL(q.url, 'http://x').searchParams.get('s') || ''; if (!/^[A-Z0-9]{5}-[a-z0-9]{4,10}$/.test(k)) return ws.close(1008);
  const S = salas.get(k) || new Set(); if (S.size > 1) return ws.close(1013); S.add(ws); salas.set(k, S); let n = 0, t = Date.now();
  if (S.size === 2) for (const o of S) o.send('{"_":2}');
  ws.on('message', d => { const h = Date.now(); if (h - t > 1000) { t = h; n = 0; } if (++n > 60) return; for (const o of S) if (o !== ws && o.readyState === 1) o.send(d.toString()); });
  ws.on('error', () => {}); ws.on('close', () => { S.delete(ws); for (const o of S) if (o.readyState === 1) o.send('{"_":1}'); if (!S.size) salas.delete(k); });
});
export default server;
