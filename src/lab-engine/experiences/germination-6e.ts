/**
 * SVT 6e, leçon L8 « Comment obtenir une nouvelle plante ».
 * Atelier : quatre boîtes de germination de niébé ; comparer au témoin des boîtes privées d'eau,
 * d'air, de chaleur, de lumière ou de graines vivantes ; ouvrir une graine pour nommer ses parties.
 * Contenu original SymLab, à relire par un professeur de SVT.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { germoirDepart, texteBoite, type Boite, type Germoir } from '../models/germination/modele';
import type { MesureBoite, MesureGermination, ResultatGermination } from '../models/germination/moteur';

type Etat = EtatSession<Germoir, ResultatGermination, MesureGermination>;
const toutes = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureGermination => !!d);
const temoin = (b: MesureBoite) => b.eau === 'humide' && b.temperature === 'piece' && b.lumiere === 'lumiere' && b.etat === 'vivantes';
const differences = (b: MesureBoite) => (['eau', 'temperature', 'lumiere', 'etat'] as (keyof Boite)[]).filter((k) => b[k] !== { eau: 'humide', temperature: 'piece', lumiere: 'lumiere', etat: 'vivantes' }[k]);
/** Facteurs testés (une seule différence avec le témoin), avec un témoin dans la même mesure, à partir du jour 4. */
function facteursTestes(s: Etat) {
  const f = new Set<string>();
  for (const d of toutes(s))
    if (d.jour >= 4 && d.boites.some(temoin))
      for (const b of d.boites) {
        const k = differences(b);
        if (k.length === 1) f.add(k[0] === 'eau' ? `eau:${b.eau}` : k[0]);
      }
  return f;
}

export const germination6e: DefinitionExperience<Germoir, ResultatGermination, MesureGermination> = {
  id: 'germination-6e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'germination',
  modele: { id: 'germination', version: '1.0.0', documentation: 'docs/lab/modeles/germination.md' },
  discipline: 'svt',
  disciplineLabel: 'SVT',
  classe: '6e',
  chapitre: 'svt-6e:L8',
  chapitreTitre: 'L8 · Comment obtenir une nouvelle plante',
  chapitreUrl: '/bibliotheque/6e/svt/l8-comment-obtenir-une-nouvelle-plante',
  titre: 'Les conditions de la germination',
  dureeMinutes: 45,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'De quoi une graine de niébé a-t-elle besoin pour germer ?',
  objectifs: ['Tester une condition à la fois en comparant à un témoin.', 'Identifier les conditions de la germination : eau, air, température convenable, graine vivante.', 'Nommer les parties d’une graine et leur rôle.'],
  competences: ['Formuler une hypothèse', 'Concevoir un protocole', 'Observer et compter', 'Conclure'],
  prerequis: ['Changer une seule condition à la fois (L4)'],
  materiel: [
    { equipement: 'boites-petri', quantite: 4, role: 'Boîtes avec coton (sec, humide, ou graines noyées).' },
    { equipement: 'graines-niebe', quantite: 40, role: 'Dix graines par boîte, vivantes ou bouillies.' },
    { equipement: 'refrigerateur', quantite: 1, role: 'Garde une boîte au froid (environ 5 °C).' },
    { equipement: 'scalpel', quantite: 1, role: 'Ouvre une graine gonflée.' },
  ],
  securite: ['Le scalpel coupe : lame vers le bas, sur une planche, loin des doigts ; c’est l’adulte qui l’utilise en 6e.', 'Ne mange pas les graines traitées en classe.'],
  hypothese: { question: 'Pour germer, une graine de niébé a besoin…', propositions: ['d’eau, d’air et de chaleur', 'de lumière surtout', 'de terre et d’engrais'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche les boîtes, les graines, le réfrigérateur et le scalpel.', aide: 'Dans la boîte à matériel.', fait: (s) => ['boites-petri', 'graines-niebe', 'refrigerateur', 'scalpel'].every((x) => s.vus.includes(x)) },
    { id: 'eau-air', titre: 'Eau et air', consigne: 'A témoin ; B coton sec ; C graines noyées ; D au réfrigérateur. Attends 4 jours et enregistre.', aide: 'Chaque boîte ne diffère du témoin que par une condition.', fait: (s) => ['eau:sec', 'eau:noye', 'temperature'].every((f) => facteursTestes(s).has(f)) },
    { id: 'lumiere', titre: 'Lumière et graines vivantes', consigne: 'Recommence : une boîte à l’obscurité, une avec des graines bouillies, à côté du témoin. Attends 4 jours et enregistre.', aide: 'Recommencer, puis régler les boîtes.', fait: (s) => ['lumiere', 'etat'].every((f) => facteursTestes(s).has(f)) },
    { id: 'graine', titre: 'Les parties de la graine', consigne: 'Ouvre une graine gonflée et touche ses cinq parties.', aide: 'Bouton « Ouvrir une graine », puis touche la graine dans les réglages.', fait: (s) => s.montage.partiesVues.length >= 5 },
  ],
  questions: [
    { id: 'lumiere', question: 'La lumière est-elle nécessaire à la germination du niébé ?', type: 'choix', options: ['oui', 'non'], correct: 1, explication: 'Les graines germent à l’obscurité ; la plantule reste jaune pâle et s’allonge (étiolée).' },
    { id: 'noye', question: 'Pourquoi les graines noyées ne germent-elles pas, alors qu’elles ont de l’eau ?', type: 'choix', options: ['elles ont trop chaud', 'elles manquent d’air (dioxygène)', 'elles manquent de lumière'], correct: 1, explication: 'Sous l’eau, la graine ne peut pas respirer.' },
    { id: 'cotyledons', question: 'Quelle partie de la graine contient les réserves ?', type: 'choix', options: ['le tégument', 'les cotylédons', 'la radicule'], correct: 1, explication: 'Les cotylédons nourrissent la plantule pendant la germination.' },
  ],
  conclusionAttendue: 'Une graine vivante germe si elle dispose d’eau, d’air et d’une température convenable ; la lumière n’est pas nécessaire. La graine contient une plantule (radicule, tigelle, gemmule) et des réserves (cotylédons), protégées par le tégument.',
  defis: [
    {
      id: 'aucune',
      titre: 'Quatre boîtes, zéro germination',
      enonce: 'Prépare trois boîtes qui ne germeront pas, chacune pour une raison différente, à côté d’un témoin ; montre-le au jour 6 en enregistrant.',
      reussi: (s) => {
        const d = toutes(s).find((x) => x.jour >= 6 && x.boites.some((b) => temoin(b) && b.germees > 0) && new Set(x.boites.filter((b) => b.germees === 0 && differences(b).length === 1).map((b) => differences(b)[0] + b.eau)).size >= 3);
        return d ? { ok: true, message: `Bravo : ${d.boites.filter((b) => b.germees === 0).map((b) => `${b.nom} (${texteBoite(b)})`).join(' ; ')}.` } : { ok: false, message: 'Un témoin qui germe, et trois boîtes privées chacune d’une seule condition différente.' };
      },
    },
    {
      id: 'etiolee',
      titre: 'Plantules étiolées',
      enonce: 'Montre au jour 7 que les plantules à l’obscurité sont plus longues que celles du témoin.',
      reussi: (s) => {
        const d = toutes(s).find((x) => x.jour >= 7 && x.boites.some(temoin) && x.boites.some((b) => b.lumiere === 'obscurite' && differences(b).length === 1));
        if (!d) return { ok: false, message: 'Un témoin et une boîte à l’obscurité seulement, jusqu’au jour 7.' };
        const t = d.boites.find(temoin)!;
        const o = d.boites.find((b) => b.lumiere === 'obscurite' && differences(b).length === 1)!;
        return o.longueur > t.longueur ? { ok: true, message: `Bravo : ${String(o.longueur).replace('.', ',')} cm à l’obscurité contre ${String(t.longueur).replace('.', ',')} cm au témoin, et elles restent jaunes.` } : { ok: false, message: 'Compare les longueurs au jour 7.' };
      },
    },
  ],
  limites: ['Règle du cours (eau + air + température convenable) appliquée à toutes les graines ; le taux de germination (90 %), le jour de sortie de la radicule et les vitesses d’allongement sont des hypothèses, à vérifier par une vraie expérience.', 'La multiplication végétative (boutures, tubercules) n’est pas simulée.'],
  pistesLibres: ['Graines noyées au réfrigérateur : deux conditions manquent. Que peux-tu conclure ? (rien sur une seule condition)', 'Refais le témoin plusieurs fois : combien de graines sur 10 germent ?'],
  exercicesComplementaires: [
    { titre: 'Témoin', enonce: 'Pourquoi faut-il une boîte témoin ?', reponse: 'Pour vérifier que les graines germent quand rien ne manque : si une autre boîte ne germe pas, c’est à cause de la seule condition changée.' },
    { titre: 'Pourcentage', enonce: '9 graines sur 10 ont germé. Quel pourcentage ?', reponse: '90 %.' },
  ],
  analyse: (s) => {
    const ms = toutes(s);
    const series = new Map<string, { nom: string; points: { x: number; y: number }[] }>();
    for (const d of ms)
      for (const b of d.boites) {
        const k = `${d.graine}|${b.nom}|${texteBoite(b)}`;
        if (!series.has(k)) series.set(k, { nom: `${b.nom} : ${texteBoite(b)}`, points: [{ x: 0, y: 0 }] });
        const sr = series.get(k)!;
        if (!sr.points.some((p) => p.x === d.jour)) sr.points.push({ x: d.jour, y: b.germees });
      }
    const dernier = ms.filter((d) => d.jour > 0).at(-1);
    return {
      colonnes: ['n°', 'Jour', 'A', 'B', 'C', 'D'],
      lignes: s.mesures.map((m) => {
        const d = m.donnees;
        if (!d) return [String(m.n), '—', '—', '—', '—', '—'];
        return [String(m.n), String(d.jour), ...d.boites.map((b) => `${b.germees}/10`)];
      }),
      axes: { x: { nom: 'jour', unite: 'j' }, y: { nom: 'graines germées', unite: 'sur 10' } },
      series: [...series.values()].map((x) => ({ ...x, points: x.points.sort((a, b) => a.x - b.x) })),
      interpretation: dernier ? [`Jour ${dernier.jour} : ${dernier.boites.map((b) => `${b.nom} (${texteBoite(b)}) ${b.germees}/10`).join(' ; ')}.`] : [],
    };
  },
  montageInitial: () => germoirDepart(),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
