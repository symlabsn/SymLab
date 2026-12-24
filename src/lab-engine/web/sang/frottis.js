// Dessin d'un frottis coloré tel qu'on le voit au microscope : cellules du modèle, à l'échelle, avec le flou de mise au point.
import { CELLULES, CHAMP, cellulesDans, ecart } from '@/lab-engine/models/sang/modele';

const TAU = Math.PI * 2;
const alea = (n) => { let t = n | 0; return () => { t = (t + 0x6d2b79f5) | 0; let r = Math.imul(t ^ (t >>> 15), 1 | t); r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r; return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; };
function patate(g, r, x, y, R, defaut, n = 10) {
  const p = Array.from({ length: n }, (_, k) => { const q = R * (1 + (r() - 0.5) * 2 * defaut); return [x + Math.cos((k / n) * TAU) * q, y + Math.sin((k / n) * TAU) * q]; });
  g.beginPath();
  for (let k = 0; k <= n; k++) { const [a, b] = [p[k % n], p[(k + 1) % n]]; const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (k) g.quadraticCurveTo(a[0], a[1], m[0], m[1]); else g.moveTo(m[0], m[1]); }
  g.closePath();
}
function hematie(g, c, x, y, R, pale) {
  const r = alea(c.g);
  patate(g, r, x, y, R, 0.035, 12);
  const f = g.createRadialGradient(x, y, R * (pale ? 0.35 : 0.12), x, y, R);
  const [centre, corps] = pale ? ['rgba(250,232,228,.92)', '#dc9c98'] : ['rgba(243,206,200,.95)', '#d4807c'];
  f.addColorStop(0, centre);
  f.addColorStop(pale ? 0.75 : 0.62, corps);
  f.addColorStop(1, pale ? '#cf8d8a' : '#c26a68');
  g.fillStyle = f;
  g.fill();
}
function faucille(g, c, x, y, R) {
  g.save();
  g.translate(x, y);
  g.rotate(c.a);
  g.beginPath();
  g.moveTo(-R * 1.25, R * 0.28);
  g.quadraticCurveTo(0, -R * 1.15, R * 1.25, R * 0.28);
  g.quadraticCurveTo(0, -R * 0.12, -R * 1.25, R * 0.28);
  g.closePath();
  g.fillStyle = '#c25f60';
  g.fill();
  g.strokeStyle = '#a94c50';
  g.lineWidth = R * 0.08;
  g.stroke();
  g.restore();
}
function chromatine(g, r, n, dans) {
  for (let k = 0; k < n; k++) { const [x, y, s] = dans(r); g.fillStyle = r() < 0.5 ? 'rgba(48,14,92,.28)' : 'rgba(170,120,205,.28)'; g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill(); }
}
function blanc(g, c, x, y, R) {
  const r = alea(c.g);
  const fond = { polynucleaire: '#f2dfe6', lymphocyte: '#b9c9ea', monocyte: '#cfd0e4', blaste: '#a9b2e2' }[c.type];
  patate(g, r, x, y, R, c.type === 'monocyte' ? 0.09 : 0.05, 12);
  g.fillStyle = fond;
  g.fill();
  g.strokeStyle = 'rgba(110,80,140,.45)';
  g.lineWidth = R * 0.05;
  g.stroke();
  g.save();
  g.clip();
  const violet = '#6b3a9c';
  if (c.type === 'polynucleaire') {
    for (let k = 0; k < 90; k++) { const [a, d] = [r() * TAU, Math.sqrt(r()) * R]; g.fillStyle = 'rgba(190,110,150,.5)'; g.beginPath(); g.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, R * 0.03, 0, TAU); g.fill(); }
    const l = [[-0.44, 0.12], [-0.08, 0.46], [0.42, 0.22], [0.22, -0.36]].map(([u, v]) => { const [co, si] = [Math.cos(c.a), Math.sin(c.a)]; return [x + (u * co - v * si) * R, y + (u * si + v * co) * R]; });
    g.strokeStyle = violet;
    g.lineWidth = R * 0.13;
    g.beginPath();
    l.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p)));
    g.stroke();
    l.forEach((p) => { patate(g, r, p[0], p[1], R * 0.29, 0.14, 8); g.fillStyle = violet; g.fill(); chromatine(g, r, 7, (q) => [p[0] + (q() - 0.5) * R * 0.42, p[1] + (q() - 0.5) * R * 0.42, R * (0.03 + q() * 0.05)]); });
  } else if (c.type === 'monocyte') {
    g.translate(x, y);
    g.rotate(c.a);
    g.beginPath();
    g.arc(0, R * 0.12, R * 0.48, Math.PI * 0.93, Math.PI * 2.07);
    g.strokeStyle = '#7c4cab';
    g.lineWidth = R * 0.52;
    g.lineCap = 'round';
    g.stroke();
    chromatine(g, r, 26, (q) => { const a = Math.PI * (0.95 + q() * 1.1); const d = R * (0.28 + q() * 0.4); return [Math.cos(a) * d, R * 0.12 + Math.sin(a) * d, R * (0.03 + q() * 0.05)]; });
  } else {
    const k = c.type === 'lymphocyte' ? 0.8 : 0.82;
    const [dx, dy] = [Math.cos(c.a) * R * 0.1, Math.sin(c.a) * R * 0.1];
    patate(g, r, x + dx, y + dy, R * k, c.type === 'blaste' ? 0.09 : 0.04, 10);
    g.fillStyle = c.type === 'lymphocyte' ? '#54278a' : '#8a5bb8';
    g.fill();
    chromatine(g, r, c.type === 'lymphocyte' ? 22 : 40, (q) => { const [a, d] = [q() * TAU, Math.sqrt(q()) * R * 0.66]; return [x + dx + Math.cos(a) * d, y + dy + Math.sin(a) * d, R * (0.03 + q() * 0.06)]; });
    if (c.type === 'blaste') [0.3, -0.35].forEach((q) => { g.fillStyle = 'rgba(205,196,238,.85)'; g.beginPath(); g.arc(x + dx + q * R, y + dy + q * R * 0.6, R * 0.14, 0, TAU); g.fill(); });
  }
  g.restore();
}
/** Peint le champ de l'oculaire dans une toile carrée de côté N. */
export function peindreFrottis(g, N, m) {
  const d = CHAMP[m.objectif];
  const k = N / d;
  const flou = ecart(m) <= 3 ? 0 : Math.min(26, (ecart(m) - 2) * 0.75) * (N / 1024);
  const t = document.createElement('canvas');
  t.width = t.height = N;
  const q = t.getContext('2d');
  q.fillStyle = '#f6efe9';
  q.fillRect(0, 0, N, N);
  const l = cellulesDans(m.patient, m.cx, m.cy, d);
  const pale = m.patient === 'B';
  for (const c of l) {
    const [x, y] = [(c.x - m.cx) * k + N / 2, (c.y - m.cy) * k + N / 2];
    const R = (CELLULES[c.type].d / 2) * c.s * k;
    if (m.objectif === 10) {
      q.fillStyle = c.type === 'hematie' ? (pale ? '#e3b0ac' : '#d58f8b') : c.type === 'faucille' ? '#c06a6a' : c.type === 'plaquette' ? '#a78ac0' : '#63379a';
      q.beginPath();
      if (c.type === 'faucille') q.ellipse(x, y, R * 1.1, R * 0.4, c.a, 0, TAU);
      else q.arc(x, y, R * 0.95, 0, TAU);
      q.fill();
    } else if (c.type === 'hematie') hematie(q, c, x, y, R, pale);
    else if (c.type === 'faucille') faucille(q, c, x, y, R);
    else if (c.type === 'plaquette') { patate(q, alea(c.g), x, y, R, 0.25, 7); q.fillStyle = '#a583c4'; q.fill(); }
  }
  if (m.objectif !== 10) for (const c of l) if (['polynucleaire', 'lymphocyte', 'monocyte', 'blaste'].includes(c.type)) blanc(q, c, (c.x - m.cx) * k + N / 2, (c.y - m.cy) * k + N / 2, (CELLULES[c.type].d / 2) * c.s * k);
  g.save();
  g.clearRect(0, 0, N, N);
  g.beginPath();
  g.arc(N / 2, N / 2, N / 2, 0, TAU);
  g.clip();
  g.fillStyle = '#f6efe9';
  g.fillRect(0, 0, N, N);
  g.filter = flou ? `blur(${flou}px)` : 'none';
  g.drawImage(t, 0, 0);
  g.filter = 'none';
  if (m.touchee && !flou) { const c = m.touchee; g.strokeStyle = '#1553c1'; g.lineWidth = N * 0.006; g.beginPath(); g.arc((c.x - m.cx) * k + N / 2, (c.y - m.cy) * k + N / 2, Math.max(N * 0.018, (CELLULES[c.type].d / 2 + 1.6) * k), 0, TAU); g.stroke(); }
  const v = g.createRadialGradient(N / 2, N / 2, N * 0.34, N / 2, N / 2, N / 2);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(30,20,10,.34)');
  g.fillStyle = v;
  g.fillRect(0, 0, N, N);
  // barre d'échelle
  const b = { 10: 500, 40: 100, 100: 50 }[m.objectif];
  g.fillStyle = '#10233f';
  g.fillRect(N * 0.5 - (b * k) / 2, N * 0.905, b * k, N * 0.01);
  g.font = `800 ${N * 0.034}px system-ui, sans-serif`;
  g.textAlign = 'center';
  g.fillText(`${b} µm`, N / 2, N * 0.952);
  g.restore();
}
