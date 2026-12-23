/**
 * Mathématiques 5e, chapitre G2 « Angles » (référentiel `maths-5e`). Atelier : baguettes qui
 * tournent autour d'un point, deux droites coupées par une sécante, passage à niveau.
 * Contenu original SymLab, à relire par un professeur de mathématiques.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import * as A from '../models/angles/modele';
import type { MesureAngles, ResultatAngles } from '../models/angles/moteur';

type Etat = EtatSession<A.Angles, ResultatAngles, MesureAngles>;
const mesures = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureAngles => !!d);
const trouve = (s: Etat, f: (d: MesureAngles) => boolean) => mesures(s).find(f) ?? null;
const EGALES: A.Relation[] = ['correspondants', 'alternes-internes', 'alternes-externes'];

export const angles5e: DefinitionExperience<A.Angles, ResultatAngles, MesureAngles> = {
  id: 'angles-5e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'angles-droites',
  modele: { id: 'angles-droites', version: A.VERSION_MODELE_ANGLES, documentation: 'docs/lab/modeles/angles.md' },
  discipline: 'maths',
  disciplineLabel: 'Mathématiques',
  classe: '5e',
  chapitre: 'maths-5e:G2',
  chapitreTitre: 'G2 · Angles',
  chapitreUrl: '/bibliotheque/5e/mathematiques/g2-angles',
  titre: 'Des angles, deux droites et une sécante',
  dureeMinutes: 45,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Comment être sûr que deux rails sont parallèles en mesurant seulement des angles ?',
  objectifs: ['Reconnaître des angles adjacents, complémentaires et supplémentaires.', 'Nommer les angles formés par deux droites et une sécante.', 'Savoir quand ces angles sont égaux.', 'Démontrer que deux droites sont parallèles avec des angles.'],
  competences: ['Mesurer', 'Reconnaître des configurations', 'Raisonner'],
  prerequis: ['Mesure d’un angle au rapporteur (6e)', 'Droites parallèles'],
  materiel: [
    { equipement: 'demi-droites', quantite: 3, role: 'Former deux angles adjacents autour de O.' },
    { equipement: 'droites-secante', quantite: 1, role: 'Étudier les huit angles formés par deux droites et une sécante.' },
    { equipement: 'rapporteur', quantite: 1, role: 'Mesurer un angle au degré.' },
    { equipement: 'passage-niveau', quantite: 1, role: 'Retrouver la configuration dans la réalité.' },
  ],
  securite: ['Un vrai passage à niveau est dangereux : on ne marche jamais sur les rails.'],
  hypothese: { question: 'Deux angles correspondants sont égaux…', propositions: ['toujours', 'seulement si les deux droites sont parallèles', 'jamais'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche chaque élément de la boîte, puis fais tourner une baguette par son aimant.', aide: 'Le rapporteur se pose sur O, ou sur le dernier angle choisi.', fait: (s) => ['demi-droites', 'droites-secante', 'rapporteur'].every((x) => s.vus.includes(x)) },
    { id: 'complementaires', titre: 'Deux angles complémentaires', consigne: 'Dans « Autour d’un point », règle les baguettes pour que AOB + BOC fasse 90°, puis enregistre.', aide: 'Déplace [OC) à angle droit avec [OA), puis choisis [OB) entre les deux.', fait: (s) => !!trouve(s, (d) => d.station === 'point' && d.aob + d.boc === 90) },
    { id: 'supplementaires', titre: 'Deux angles supplémentaires', consigne: 'Règle maintenant la somme à 180° et enregistre.', aide: 'Les points A, O et C sont alors alignés.', fait: (s) => !!trouve(s, (d) => d.station === 'point' && d.aob + d.boc === 180) },
    { id: 'nommer', titre: 'Nomme les paires d’angles', consigne: 'Dans « Deux droites et une sécante », touche deux angles et trouve le nom de la paire. Trouve les cinq sortes.', aide: 'Regarde s’ils sont du même côté de la sécante, et entre les deux droites ou à l’extérieur.', fait: (s) => A.RELATIONS.every((r) => s.montage.trouvees.includes(r)) },
    { id: 'non-paralleles', titre: 'Droites non parallèles', consigne: 'Laisse (d₁) et (d₂) non parallèles, choisis deux angles correspondants et enregistre.', aide: 'Par exemple les angles 1 et 5.', fait: (s) => !!trouve(s, (d) => d.station === 'secante' && !d.paralleles && d.paire?.relation === 'correspondants') },
    { id: 'paralleles', titre: 'Droites parallèles', consigne: 'Tourne (d₂) jusqu’à ce que deux angles correspondants ou alternes soient égaux, puis enregistre.', aide: 'Surveille l’étiquette : (d₁) // (d₂).', fait: (s) => !!trouve(s, (d) => d.station === 'secante' && d.paralleles && !!d.paire && EGALES.includes(d.paire.relation)) },
    { id: 'objet', titre: 'Le passage à niveau', consigne: 'Va voir le passage à niveau. Que devient le train quand les rails ne sont pas parallèles ?', aide: 'Reviens à la planche pour changer (d₂), puis retourne voir la voie.', fait: (s) => s.vus.includes('passage-niveau') },
  ],
  questions: [
    { id: 'compl', question: 'Un angle mesure 34°. Combien mesure son complémentaire ?', type: 'nombre', unite: '°', tolerance: 0, attendu: () => 56, explication: '90 − 34 = 56.' },
    { id: 'suppl', question: 'Un angle mesure 112°. Combien mesure son supplémentaire ?', type: 'nombre', unite: '°', tolerance: 0, attendu: () => 68, explication: '180 − 112 = 68.' },
    { id: 'ecart', question: 'Dans ta mesure avec des droites non parallèles, de combien de degrés différaient les deux angles correspondants ?', type: 'nombre', unite: '°', tolerance: 0, attendu: (s) => { const d = trouve(s, (x) => x.station === 'secante' && !x.paralleles && x.paire?.relation === 'correspondants'); return d ? Math.abs(d.paire!.mesures[0] - d.paire!.mesures[1]) : null; }, explication: 'C’est l’angle entre les deux droites : il vaut 0° quand elles sont parallèles.' },
    { id: 'reciproque', question: 'Deux droites coupées par une sécante forment des angles alternes-internes de 58° et 58°. On peut dire que…', type: 'choix', options: ['les droites sont perpendiculaires', 'les droites sont parallèles', 'on ne peut rien dire'], correct: 1, explication: 'Si deux angles alternes-internes sont égaux, alors les droites sont parallèles.' },
    { id: 'opposes', question: 'Deux angles opposés par le sommet sont égaux…', type: 'choix', options: ['toujours', 'seulement si les droites sont parallèles', 'seulement s’ils sont droits'], correct: 0, explication: 'Ils ont le même supplémentaire : ils sont toujours égaux.' },
  ],
  conclusionAttendue: 'Deux angles sont complémentaires si leur somme est 90°, supplémentaires si leur somme est 180°. Deux angles opposés par le sommet sont toujours égaux. Quand une sécante coupe deux droites parallèles, les angles correspondants, alternes-internes et alternes-externes sont égaux. Réciproquement, si deux de ces angles sont égaux, les droites sont parallèles : on peut donc contrôler des rails avec un rapporteur.',
  defis: [
    { id: 'double', titre: 'Le double', enonce: 'Autour de O, fais deux angles supplémentaires tels que BOC soit le double de AOB. Enregistre.', reussi: (s) => { const d = trouve(s, (x) => x.station === 'point' && x.aob + x.boc === 180 && x.boc === 2 * x.aob); return d ? { ok: true, message: 'Bravo : 60° et 120°. On partage 180° en trois parts égales.' } : { ok: false, message: 'La somme doit être 180°. Combien de parts égales de l’angle AOB y a-t-il en tout ?' }; } },
    { id: 'poseur', titre: 'Le poseur de rails', enonce: 'Le premier rail (d₁) est posé à 10° et ne bouge pas. Règle (d₂) pour que le train puisse passer, choisis une paire d’angles qui le prouve et enregistre.', reussi: (s) => { const d = trouve(s, (x) => x.station === 'secante' && x.d1 === 10 && x.d2 === 10 && !!x.paire && EGALES.includes(x.paire.relation)); return d ? { ok: true, message: `Bravo : les angles ${d.paire!.n.join(' et ')} sont ${A.NOM_RELATION[d.paire!.relation]} et égaux, donc les rails sont parallèles.` } : { ok: false, message: 'Il faut (d₁) à 10°, (d₂) parallèle, et deux angles correspondants ou alternes choisis.' }; } },
    { id: 'imposes', titre: 'Angles imposés', enonce: 'Complète la figure : l’angle 1 doit mesurer 70° et l’angle 5 doit mesurer 50°. Enregistre. Quel angle font alors les deux droites ?', reussi: (s) => (trouve(s, (x) => x.station === 'secante' && x.angles[0] === 70 && x.angles[4] === 50) ? { ok: true, message: 'Bravo : les deux droites font un angle de 20°, la différence entre 70° et 50°.' } : { ok: false, message: 'Règle d’abord (s) et (d₁) pour l’angle 1, puis tourne seulement (d₂).' }) },
  ],
  limites: ['Les droites tournent entre −25° et 25°, et la sécante entre 45° et 135°.', 'Les angles sont réglés au degré ; en réalité, une mesure au rapporteur a une petite erreur.', 'Le passage à niveau est simplifié : un vrai contrôle de voie mesure l’écartement des rails.'],
  pistesLibres: ['Peut-on avoir deux angles opposés par le sommet complémentaires ?', 'Que se passe-t-il pour les huit angles quand la sécante est perpendiculaire à (d₁) ?', 'Que vaut la somme des angles 3 et 6 quand les droites sont parallèles ?'],
  exercicesComplementaires: [
    { titre: 'Huit angles', enonce: 'Deux droites parallèles sont coupées par une sécante. Un des angles mesure 65°. Donne les mesures des sept autres.', reponse: 'Trois autres angles mesurent 65° et quatre mesurent 180 − 65 = 115°.' },
    { titre: 'Parallèles ou non ?', enonce: 'Deux angles alternes-internes mesurent 81° et 79°. Les droites sont-elles parallèles ?', reponse: 'Non : si elles étaient parallèles, ces angles seraient égaux.' },
  ],
  analyse: (s) => ({
    colonnes: ['n°', 'Relevé'],
    lignes: s.mesures.map((m) => [String(m.n), m.donnees?.texte ?? '—']),
    axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } },
    series: [],
    interpretation: mesures(s)
      .filter((d) => d.paire && EGALES.includes(d.paire.relation))
      .map((d) => (d.paralleles ? `Droites parallèles : les angles ${A.NOM_RELATION[d.paire!.relation]} sont égaux (${d.paire!.mesures[0]}°).` : `Droites non parallèles : les angles ${A.NOM_RELATION[d.paire!.relation]} sont différents (${d.paire!.mesures.map((x) => `${x}°`).join(' et ')}).`)),
  }),
  montageInitial: (mode, defi) => ({ ...A.anglesDepart(), ...(mode === 'defi' && defi !== 'double' ? { station: 'secante' as const, ...(defi === 'poseur' ? { d1: 10, d2: -5, s: 75 } : {}) } : {}) }),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
