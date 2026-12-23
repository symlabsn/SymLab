// Textes et couleurs de l'atelier respiration (communs à la 3D, à la 2D et aux panneaux).
import { INFO, INFO_CONTENU, INFO_SURFACE } from '@/lab-engine/models/respiration/modele';

export const COULEUR_GAZ = { o2: '#1f9bff', co2: '#6f7682' };
export const fr = (x, n) => (n === undefined ? String(x) : x.toFixed(n)).replace('.', ',');
export const NOM_MILIEU = { eau: 'Dans l’eau', air: 'Dans l’air', humide: 'Peau humide', sec: 'Peau sèche' };
export const uniteDe = (c) => (INFO_CONTENU[c].milieu === 'air' ? '%' : 'mg/L');
export const indicateurDe = (c, x) =>
  INFO_CONTENU[c].milieu === 'air'
    ? x < 0.12 ? 'Eau de chaux limpide' : x < 0.6 ? 'Eau de chaux un peu trouble' : 'Eau de chaux trouble'
    : x < 0.15 ? 'BBT bleu' : x < 0.6 ? 'BBT vert' : 'BBT jaune';
export const COULEUR_BBT = (x) => (x < 0.5 ? [0x2f, 0x6f, 0xc9].map((v, i) => Math.round(v + ([0x4f, 0xa8, 0x4a][i] - v) * x * 2)) : [0x4f, 0xa8, 0x4a].map((v, i) => Math.round(v + ([0xe3, 0xc4, 0x2e][i] - v) * (x * 2 - 1))));
export const minutesTexte = (m) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60}` : ''}`);
export const phraseSurface = (s, r) => (r.milieu === INFO_SURFACE[s].milieux[0] ? null : INFO_SURFACE[s].autre);
/** Lieux à toucher sur l'animal, mélangés mais toujours dans le même ordre. */
export const lieuxDe = (a) => [...INFO[a].trajet, ...INFO[a].pieges].sort((x, y) => x.nom.length % 5 - (y.nom.length % 5) || x.nom.localeCompare(y.nom, 'fr'));
