// Carrera en vivo: pasa los mensajes de una sala de dos a la otra persona. No guarda nada.
import http from 'node:http';
import { WebSocketServer } from 'ws';

const salas = new Map(), server = http.createServer((q, s) => { s.statusCode = 426; s.end('en vivo'); }), wss = new WebSocketServer({ server, maxPayload: 4096 });
const di = (o, m) => { if (o.readyState === 1) o.send(m); };
wss.on('connection', (ws, q) => {
  const u = new URL(q.url, 'http://x').searchParams, k = u.get('s') || '', yo = u.get('y') || '';
  if (!/^[A-HJKMNP-Z2-9]{5}$/.test(k) || !/^[a-z0-9]{6,12}$/.test(yo)) return ws.close(1008);
  const S = salas.get(k) || new Map(), v = S.get(yo); if (!v && S.size > 1) return ws.close(4001);
  S.set(yo, ws); salas.set(k, S); if (v) v.close(4000); let n = 0, t = Date.now(); ws.vivo = 1;
  if (S.size === 2) for (const o of S.values()) di(o, '{"_":2}');
  ws.on('message', d => { const h = Date.now(); if (h - t > 1000) { t = h; n = 0; } if (++n > 60) return; ws.vivo = 1; const s = d.toString(); for (const o of S.values()) if (o !== ws) di(o, s); });
  ws.on('pong', () => { ws.vivo = 1; }); ws.on('error', () => {});
  ws.on('close', () => { if (S.get(yo) !== ws) return; S.delete(yo); for (const o of S.values()) di(o, '{"_":1}'); if (!S.size) salas.delete(k); });
});
// quien se quedó sin internet deja libre su puesto
setInterval(() => { for (const w of wss.clients) { if (!w.vivo) { w.terminate(); continue; } w.vivo = 0; w.ping(); } }, 12000).unref();
export default server;
