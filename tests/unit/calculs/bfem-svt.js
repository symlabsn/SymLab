// Recalcul des sujets blancs de SVT du BFEM.
export const calculs = {
  'bfem-svt-levures-temperature': { 2: () => { const v = { 5: 2, 20: 18, 35: 60, 50: 15, 70: 0 }; return Number(Object.keys(v).sort((a, b) => v[b] - v[a])[0]); }, 6: () => (3 * 16) / 1.2 },
  'bfem-svt-coupe-geologique': { 6: () => { let [reste, t] = [100, 0]; while (reste > 12.5) { reste /= 2; t += 5730; } return t; } },
  'bfem-svt-expansion-oceanique': { 3: () => (200 * 1e5) / (10 * 1e6), 4: () => (4800 * 1e5) / (2 * ((200 * 1e5) / 1e7)) / 1e6 },
  'bfem-svt-rein-analyses': { 3: () => ((180 - 1.5) / 180) * 100, 4: () => 180 * 1 },
  'bfem-svt-effort-muscle': { '2a': () => 5.1 / 0.3 },
};

const interpole = (pts, x) => { const i = pts.findIndex(([a]) => a >= x); const [[a, u], [b, v]] = [pts[Math.max(0, i - 1)], pts[i]]; return a === b ? u : u + ((v - u) * (x - a)) / (b - a); };
export const identites = {
  // Même vitesse pour tous les forages du tableau.
  'bfem-svt-expansion-oceanique': { 3: () => [[200, 10], [600, 30], [1000, 50], [1500, 75]].every(([d, t]) => d / t === 20) },
  'bfem-svt-rein-analyses': { 2: () => Math.abs(18 / 0.3 - 60) < 1e-9 },
  'bfem-svt-effort-muscle': { '2b': () => 57 / 12 === 4.75 && 8 / 2 === 4 && 5 / 0.25 === 20 },
  'bfem-svt-vih-lymphocytes': { 2: () => { const t4 = [[0, 1000], [1, 700], [3, 600], [5, 480], [7, 350], [9, 180], [10, 80]]; return interpole(t4, 8) > 200 && interpole(t4, 9) < 200; } },
  'bfem-svt-vaccin-tetanos': { 2: () => { const p = [[26, 16], [34, 9], [45, 4]]; return Math.abs(interpole(p, 33) - 10) < 0.5 && interpole(p, 40) < 10; } },
};
