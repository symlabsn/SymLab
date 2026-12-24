import { definirMoteur } from '../../core/atelier';
import { VERSION_MODELE_SYSTEME, preuve, seule, systemeDe, unitaire, verifie, vide, type Commande, type Montage } from './modele';

/** 1900 → « 1 900 » (espace insécable). */
export const prix = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('-', '−');
const terme = (k: number, l: string) => (k === 0 ? '' : `${k === 1 ? '' : k}${l}`);
export const ecrireLigne = ({ a, b, c }: Commande) => `${[terme(a, 'x'), terme(b, 'y')].filter(Boolean).join(' + ') || '0'} = ${prix(c)}`;
export const NOMS = { x: ['bouteille de bissap', 'bouteilles de bissap'], y: ['mangue', 'mangues'] } as const;
const compte = (n: number, k: 'x' | 'y') => (n ? `${n} ${NOMS[k][n > 1 ? 1 : 0]}` : '');
export const direLigne = ({ a, b, c }: Commande) => `${[compte(a, 'x'), compte(b, 'y')].filter(Boolean).join(' et ') || 'plus rien'} : ${prix(c)} F`;
export interface ResultatSysteme {
  equations: string[];
  depart: string[];
  point: boolean[];
  sommes: number[];
  connus: { x: number | null; y: number | null };
  preuve: string | null;
  solution: string | null;
}
export interface MesureSysteme {
  systeme: string;
  depart: string;
  etapes: string;
  etat: string;
  solution: string;
  texte: string;
}
export const moteurSysteme = definirMoteur<Montage, ResultatSysteme, MesureSysteme>({
  id: 'commandes-marche',
  version: VERSION_MODELE_SYSTEME,
  calculer(m) {
    const s = systemeDe(m.systeme);
    const { x, y } = m.essai;
    const connus = { x: null as number | null, y: null as number | null };
    for (const l of m.lignes) {
      const u = unitaire(l);
      if (u) connus[u] = l.c;
    }
    const p = preuve(m);
    return {
      equations: m.lignes.map(ecrireLigne),
      depart: s.lignes.map(ecrireLigne),
      point: s.lignes.map((l) => verifie(l, x, y)),
      sommes: s.lignes.map((l) => l.a * x + l.b * y),
      connus,
      preuve: p,
      solution: m.conclu === 'unique' ? `(${prix(connus.x ?? 0)} ; ${prix(connus.y ?? 0)})` : m.conclu === 'aucune' ? 'aucun couple' : m.conclu === 'infinite' ? 'une infinité de couples' : null,
    };
  },
  mesurer(m, r) {
    const depart = r.depart.join(' et ');
    return { systeme: m.systeme, depart, etapes: m.trace.join(', ') || '—', etat: r.equations.join(' et '), solution: r.solution ?? '', texte: `${depart} : ${r.solution ? `solution ${r.solution}` : `${m.trace.length} opération(s), pas encore de conclusion`}` };
  },
});
export { seule, vide };
