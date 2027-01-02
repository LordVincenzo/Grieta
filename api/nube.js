// Guardado en la nube de Grieta: una partida por código. Quien tiene el código la puede leer y cambiar.
import { put, get } from '@vercel/blob';
import { createHash } from 'node:crypto';
import { torneo } from './_torneo.js';

const APP = 'https://grieta.local', TOPE = 400000;
const ruta = c => 'p/' + createHash('sha256').update('grieta:' + c).digest('hex') + '.json';
const limpio = c => { const s = String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); return /^[A-HJKMNP-Z2-9]{16}$/.test(s) ? s : null; };

// al leer comprimido, la etiqueta llega como W/"..." y así no sirve para guardar: se deja siempre igual
const marca = e => String(e || '').replace(/^W\//, '');
async function lee(c) {
  const r = await get(ruta(c), { access: 'private', useCache: false });
  if (!r || r.statusCode === 404 || !r.stream) return null;
  return { ...JSON.parse(await new Response(r.stream).text()), e: marca(r.blob.etag) };
}

// La app 1.54 solo deja pasar esta dirección: por aquí baja, la primera vez que la necesita, la música de jefes que no viaja en la actualización (carpeta g/, cada archivo se llama como su huella y nunca cambia)
async function manda(f, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const r = /^[0-9a-f]{16}\.ogg$/.test(f) ? await fetch('https://grieta.vercel.app/g/' + f) : null;
  if (!r || !r.ok) { res.setHeader('Cache-Control', 'no-store'); return res.status(404).end(); }
  res.setHeader('Cache-Control', 'public, max-age=31536000, s-maxage=31536000, immutable'); res.setHeader('Content-Type', 'audio/ogg');
  return res.status(200).send(Buffer.from(await r.arrayBuffer()));
}

export default async function nube(req, res) {
  if (req.method === 'GET' && typeof req.query?.f === 'string') { try { return await manda(req.query.f, res); } catch (x) { console.error('manda', x && x.message); res.setHeader('Cache-Control', 'no-store'); return res.status(502).end(); } }
  if (req.headers.origin === APP) { res.setHeader('Access-Control-Allow-Origin', APP); res.setHeader('Vary', 'Origin'); res.setHeader('Access-Control-Allow-Headers', 'content-type'); res.setHeader('Access-Control-Allow-Methods', 'POST'); res.setHeader('Access-Control-Max-Age', '86400'); }
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ mal: 'metodo' });
  const q = req.body && typeof req.body === 'object' ? req.body : {};
  if (['apodo', 'tabla', 'anota', 'gente', 'invita'].includes(q.op)) { try { return await torneo(q, res); } catch (x) { console.error('torneo', q.op, x && x.name, x && x.message); return res.status(500).json({ mal: 'falla' }); } }
  const c = limpio(q.c);
  if (!c) return res.status(400).json({ mal: 'codigo' });
  try {
    if (q.op === 'lee') { const p = await lee(c); return p ? res.status(200).json(p) : res.status(404).json({ mal: 'no' }); }
    if (q.op !== 'guarda' || typeof q.d !== 'string' || !/^[A-Za-z0-9+/=]{20,}$/.test(q.d) || q.d.length > TOPE) return res.status(400).json({ mal: 'datos' });
    const r = q.r && typeof q.r === 'object' ? q.r : {}, cuerpo = JSON.stringify({ d: q.d, t: Date.now(), r: { n: +r.n || 1, c: String(r.c || '').slice(0, 20), v: +r.v || 0, a: String(r.a || '').slice(0, 20) } });
    try {
      const b = await put(ruta(c), cuerpo, { access: 'private', contentType: 'application/json', addRandomSuffix: false, ...(q.e ? { allowOverwrite: true, ifMatch: marca(q.e) } : { allowOverwrite: false }) });
      return res.status(200).json({ e: marca(b.etag) });
    } catch (x) {
      // otro aparato guardó antes: se devuelve lo que hay para que la persona escoja
      const p = await lee(c).catch(() => null);
      if (p && p.e !== marca(q.e)) return res.status(409).json(p);
      throw x;
    }
  } catch (x) { console.error('nube', q.op, x && x.name, x && x.message); return res.status(500).json({ mal: 'falla' }); }
}
