/** Écriture des nombres et des grandeurs à la française (virgule décimale, espace fine). */

/** 1234,5 → « 1 234,5 » ; −0,25 → « −0,25 ». */
export function nombreFr(x: number, decimales = 2): string {
  if (!Number.isFinite(x)) return '—';
  const s = Math.abs(x).toFixed(decimales);
  const [entier, dec] = s.split('.');
  const groupes = entier.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const signe = x < 0 && Number(s) !== 0 ? '−' : '';
  return `${signe}${groupes}${dec ? `,${dec}` : ''}`;
}

/** Nombre de décimales pour garder `chiffres` chiffres significatifs. */
export function decimalesPour(x: number, chiffres = 3): number {
  if (x === 0 || !Number.isFinite(x)) return 0;
  return Math.max(0, chiffres - 1 - Math.floor(Math.log10(Math.abs(x))));
}

const PREFIXES = [
  { p: 'M', f: 1e6 },
  { p: 'k', f: 1e3 },
  { p: '', f: 1 },
  { p: 'm', f: 1e-3 },
  { p: 'µ', f: 1e-6 },
];

/** 0,0592 A → « 59,2 mA » ; 2200 Ω → « 2,20 kΩ ». */
export function grandeur(x: number, unite: string, chiffres = 3): string {
  if (!Number.isFinite(x)) return '—';
  if (x === 0) return `0 ${unite}`;
  const a = Math.abs(x);
  const pref = PREFIXES.find((p) => a >= p.f * 0.9995) ?? PREFIXES[PREFIXES.length - 1];
  const v = x / pref.f;
  return `${nombreFr(v, decimalesPour(v, chiffres))} ${pref.p}${unite}`;
}

/** Lecture d'un nombre saisi par un élève (« 2,5 », « 2.5 », « 1 200 »). */
export function lireNombre(texte: string): number | null {
  const t = texte.replace(/[\s  ]/g, '').replace(',', '.').replace('−', '-');
  if (!/^[-+]?\d*\.?\d+(e[-+]?\d+)?$/i.test(t)) return null;
  const v = Number(t);
  return Number.isFinite(v) ? v : null;
}
