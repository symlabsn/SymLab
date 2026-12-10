/**
 * Mathématiques 6e, chapitre A6 « Division des nombres décimaux arithmétiques ».
 * Atelier : partager un nombre décimal en parts égales avec des blocs, en cassant les blocs qui
 * restent ; quotient exact, quotient approché, division euclidienne. Contenu original SymLab, à
 * relire par un professeur de mathématiques.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { partageDepart, type Partage } from '../models/partage/modele';
import type { MesurePartage, ResultatPartage } from '../models/partage/moteur';
import { texteNombre } from '../models/blocs/modele';

type Etat = EtatSession<Partage, ResultatPartage, MesurePartage>;
const toutes = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesurePartage => !!d);
const a = (s: Etat, nombre: number, parts: number, f: (d: MesurePartage) => boolean) => toutes(s).some((d) => d.nombre === nombre && d.parts === parts && f(d));

export const division6e: DefinitionExperience<Partage, ResultatPartage, MesurePartage> = {
  id: 'division-decimaux-6e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'partage-decimal',
  modele: { id: 'partage-decimal', version: '1.0.0', documentation: 'docs/lab/modeles/partage-decimal.md' },
  discipline: 'maths',
  disciplineLabel: 'Mathématiques',
  classe: '6e',
  chapitre: 'maths-6e:A6',
  chapitreTitre: 'A6 · Division des nombres décimaux',
  chapitreUrl: '/bibliotheque/6e/mathematiques/a6-division-des-nombres-decimaux-arithmetiques',
  titre: 'Partager un décimal en parts égales',
  dureeMinutes: 35,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Comment partager 7,5 en 3 parts égales, et pourquoi 1 partagé en 3 ne tombe-t-il jamais juste ?',
  objectifs: ['Comprendre la division posée comme un partage rang par rang.', 'Continuer une division après la virgule en cassant les blocs.', 'Reconnaître un quotient exact et un quotient approché.'],
  competences: ['Calculer un quotient décimal', 'Interpréter un reste', 'Donner une valeur approchée'],
  prerequis: ['Nombres décimaux (A1), soustraction (A3), multiplication (A5)'],
  materiel: [
    { equipement: 'blocs-base-dix', quantite: 1, role: 'Le nombre à partager, en dizaines, unités, dixièmes et centièmes.' },
    { equipement: 'assiettes-partage', quantite: 1, role: 'Une assiette par part ; chaque distribution donne un bloc à chaque assiette.' },
  ],
  securite: [],
  hypothese: { question: '7,5 partagé en 3 parts égales donne…', propositions: ['2,5', '2,15', '25'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche les blocs et les assiettes pour lire leur rôle.', aide: 'Dans la boîte à matériel.', fait: (s) => ['blocs-base-dix', 'assiettes-partage'].every((x) => s.vus.includes(x)) },
    { id: 'exact', titre: 'Partage 7,5 en 3', consigne: 'Distribue les unités, casse celle qui reste, distribue les dixièmes. Enregistre quand le tas est vide.', aide: 'Choisis une colonne, puis « Distribuer ».', fait: (s) => a(s, 750, 3, (d) => d.reste === 0 && d.termine) },
    { id: 'virgule', titre: 'Partage 10 en 4', consigne: 'Prépare le partage de 10 en 4 (Réglages), partage jusqu’au bout et enregistre.', aide: 'Une dizaine se casse en 10 unités, une unité en 10 dixièmes…', fait: (s) => a(s, 1000, 4, (d) => d.reste === 0 && d.termine) },
    { id: 'approche', titre: 'Partage 1 en 3', consigne: 'Prépare le partage de 1 en 3, partage jusqu’aux centièmes et enregistre : que reste-t-il ?', aide: 'Il reste toujours un bloc : le partage ne tombe pas juste.', fait: (s) => a(s, 100, 3, (d) => d.termine && d.reste > 0) },
  ],
  questions: [
    { id: 'q1', question: 'Combien fait 7,5 : 3 ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 2.5, explication: '2 unités et 5 dixièmes par part.' },
    { id: 'q2', question: 'Combien fait 10 : 4 ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 2.5, explication: '2 unités par part, il reste 2 unités = 20 dixièmes, 5 dixièmes par part.' },
    { id: 'q3', question: 'Valeur approchée de 1 : 3 au centième près (par défaut) ?', type: 'nombre', unite: '', tolerance: 0, attendu: () => 0.33, explication: '3 dixièmes et 3 centièmes par part ; il reste toujours 1 centième.' },
  ],
  conclusionAttendue: 'Diviser, c’est partager en parts égales, rang par rang en partant de la gauche. Quand un rang ne suffit pas, on casse un bloc en dix blocs du rang suivant : dans la division posée, on abaisse un zéro après la virgule. Certaines divisions tombent juste (7,5 : 3 = 2,5), d’autres jamais (1 : 3 ≈ 0,33) : on donne alors une valeur approchée.',
  defis: [
    {
      id: 'euclidienne',
      titre: 'Division euclidienne',
      enonce: 'Partage 17 en 5 sans rien casser après les unités : enregistre quand on ne peut plus distribuer d’unités. Quel est le reste ?',
      reussi: (s) => {
        const d = toutes(s).find((x) => x.nombre === 1700 && x.parts === 5 && x.part === 300 && x.reste === 200);
        return d ? { ok: true, message: 'Bravo : 17 = 5 × 3 + 2. Quotient 3, reste 2.' } : { ok: false, message: 'Il faut 3 unités par part et 2 unités dans le tas, enregistré.' };
      },
    },
    {
      id: 'par-10',
      titre: 'Diviser par 10',
      enonce: 'Partage 4,5 en 10 parts égales et enregistre. Que remarques-tu ?',
      reussi: (s) => (a(s, 450, 10, (d) => d.reste === 0 && d.termine) ? { ok: true, message: `Bravo : 4,5 : 10 = ${texteNombre(45)}. Chaque chiffre recule d’un rang.` } : { ok: false, message: 'Prépare 4,5 en 10 parts, partage jusqu’au bout et enregistre.' }),
    },
  ],
  limites: ['Nombres jusqu’à 99,99 ; de 2 à 10 parts.', 'Le partage s’arrête aux centièmes (pas de millièmes).'],
  pistesLibres: ['Partage 2 en 3 : quelle valeur approchée obtiens-tu ?', 'Partage 0,6 en 4.'],
  exercicesComplementaires: [
    { titre: 'Division posée', enonce: 'Calcule 9,6 : 4.', reponse: '2,4.' },
    { titre: 'Valeur approchée', enonce: 'Donne une valeur approchée au dixième près de 5 : 3.', reponse: '1,6 (par défaut) ou 1,7 (arrondi).' },
  ],
  analyse: (s) => ({
    colonnes: ['n°', 'Partage'],
    lignes: s.mesures.map((m) => [String(m.n), m.donnees?.texte ?? '—']),
    axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } },
    series: [],
    interpretation: toutes(s)
      .filter((d) => d.termine)
      .map((d) => `${texteNombre(d.nombre)} = ${d.parts} × ${texteNombre(d.part)}${d.reste ? ` + ${texteNombre(d.reste)}` : ''}.`),
  }),
  montageInitial: () => partageDepart(750, 3),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
