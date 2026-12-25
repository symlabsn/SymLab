// Petits outils de calcul pour vérifier les corrigés, sans passer par les corrigés.
export const comb = (n, k) => { let r = 1; for (let i = 1; i <= k; i += 1) r = (r * (n - k + i)) / i; return r; };
export const bisect = (f, a, b) => { for (let i = 0; i < 200; i += 1) { const m = (a + b) / 2; if (f(a) * f(m) <= 0) b = m; else a = m; } return (a + b) / 2; };
export const deg = (r) => (r * 180) / Math.PI;
export const rad = (d) => (d * Math.PI) / 180;
export const pres = (a, b, eps = 1e-9) => Math.abs(a - b) <= eps * (1 + Math.abs(b));
/** Vrai si deux expressions coïncident en plusieurs points. */
export const same = (f, g, xs = [-3.1, -1.7, -0.4, 0.3, 1.9, 2.6, 4.2]) => xs.every((x) => Math.abs(f(x) - g(x)) < 1e-9 * (1 + Math.abs(f(x))));
/** Pour une question à choix : quelles options valent le résultat calculé ? */
export const options = (attendu, valeurs) => valeurs.map((v) => (Array.isArray(attendu) ? attendu.length === v.length && attendu.every((x, i) => pres(x, v[i])) : pres(v, attendu)));
/** Intégrale numérique (Simpson). */
export const integrale = (f, a, b, n = 2000) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i += 1) s += f(a + i * h) * (i % 2 ? 4 : 2); return (s * h) / 3; };
/** Dérivée numérique. */
export const derivee = (f, x, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);
export const somme = (t) => t.reduce((a, b) => a + b, 0);
