/**
 * SVT 5e, leçon 12 « Importance et gestion des roches sédimentaires ».
 * Atelier : relier cinq roches à leurs usages, choisir un site de carrière sur une carte, l'exploiter 20 ans avec des
 * précautions, remettre le terrain en état et noter le plan sur six critères. Contenu original SymLab, à relire par un
 * professeur de SVT.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { AVENIRS, BESOIN, CRITERES, MESURES, NOTE_MIN, carriereInitiale, site, usagesJustes, type Carriere } from '../models/carriere/modele';
import type { MesureCarriere, ResultatCarriere } from '../models/carriere/moteur';

type Etat = EtatSession<Carriere, ResultatCarriere, MesureCarriere>;
const mesures = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureCarriere => !!d);
const au = (s: Etat, p: MesureCarriere['poste']) => mesures(s).filter((d) => d.poste === p);
const fr = (x: number) => x.toLocaleString('fr-FR');
const OBJETS = ['roches-usages', 'carte-sites', 'carriere-coupe', 'carriere-apres'];
const lieu = (d: MesureCarriere) => `site ${site(d.site).lettre}`;
const fourni = (d: MesureCarriere) => d.bilan.extrait + d.bilan.recycle;

export const carriere5e: DefinitionExperience<Carriere, ResultatCarriere, MesureCarriere> = {
  id: 'carriere-5e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'carriere-calcaire',
  modele: { id: 'carriere-calcaire', version: '1.0.0', documentation: 'docs/lab/modeles/carriere-calcaire.md' },
  discipline: 'svt',
  disciplineLabel: 'SVT',
  classe: '5e',
  chapitre: 'svt-5e:L12',
  chapitreTitre: 'Leçon 12 · Importance et gestion des roches sédimentaires',
  chapitreUrl: '/bibliotheque/5e/svt/l12-importance-et-gestion-des-roches-sedimentaires',
  titre: 'Une carrière de calcaire bien gérée',
  dureeMinutes: 60,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Une cimenterie a besoin de calcaire. Le village voisin veut garder son eau, ses champs et son calme. Où ouvrir la carrière, comment l’exploiter et que faire du trou à la fin ?',
  objectifs: ['Relier cinq roches sédimentaires à leurs usages.', 'Comparer trois sites à partir d’une carte et d’une coupe.', 'Mesurer les effets d’une carrière sur les champs, l’eau, l’air et le bruit.', 'Choisir des précautions et une remise en état.', 'Juger un plan avec un tableau de plusieurs critères.'],
  competences: ['Lire une carte et une coupe', 'Comparer deux essais', 'Décider à partir de plusieurs critères', 'Argumenter un choix'],
  prerequis: ['L’origine des roches sédimentaires (leçon 11).'],
  materiel: [
    { equipement: 'roches-usages', quantite: 1, role: 'Cinq roches et cinq objets de la vie courante à associer.' },
    { equipement: 'carte-sites', quantite: 1, role: 'Maquette du pays avec trois sites possibles : A, B et C.' },
    { equipement: 'carriere-coupe', quantite: 1, role: 'La carrière coupée : on règle sa profondeur et on la suit pendant 20 ans.' },
    { equipement: 'carriere-apres', quantite: 1, role: 'Le même terrain pendant les 20 ans qui suivent la fermeture.' },
  ],
  securite: ['N’entre jamais dans une carrière, même abandonnée : les bords s’éboulent et les bassins sont profonds.', 'Reste loin des camions et des engins.', 'Pour une enquête, va voir les ouvriers et les habitants avec un adulte.'],
  hypothese: { question: 'Quel est le meilleur endroit pour ouvrir la carrière ?', propositions: ['près du village, car le calcaire est presque en surface', 'dans les champs, car le terrain est plat', 'sur le plateau, loin des maisons et des champs', 'tous les sites se valent'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche les quatre objets de la boîte à matériel et lis leur fiche.', aide: 'La fiche de l’objet choisi s’affiche en bas des réglages.', fait: (s) => OBJETS.every((x) => s.vus.includes(x)) },
    { id: 'usages', titre: 'À quoi servent les roches ?', consigne: 'Au poste « Les usages », touche une roche, puis l’objet qu’elle sert à fabriquer. Associe les cinq roches et enregistre.', aide: 'Un ruban relie la roche à l’objet quand ta réponse est juste. Sinon, lis l’indice.', fait: (s) => usagesJustes(s.montage) === 5 && au(s, 'usages').some((d) => d.usages === 5) },
    { id: 'carte', titre: 'Compare les trois sites', consigne: 'Au poste « La carte », enregistre une mesure pour chacun des sites A, B et C. Compare les champs perdus, la distance au village et la profondeur de la nappe.', aide: 'Garde les mêmes réglages pour les trois sites : la comparaison est alors juste.', fait: (s) => (['village', 'champs', 'plateau'] as const).every((x) => au(s, 'carte').some((d) => d.site === x)) },
    { id: 'sans', titre: 'Exploite sans précaution', consigne: 'Au poste « La carrière », retire toutes les précautions. Avance jusqu’à 20 ans, observe la poussière, le puits et le marigot, puis enregistre.', aide: 'Le film accéléré fait passer les 20 ans.', fait: (s) => au(s, 'carriere').some((d) => d.ans === 20 && d.mesures.length === 0) },
    { id: 'avec', titre: 'Prends des précautions', consigne: 'Garde le même site. Ajoute au moins trois précautions, avance jusqu’à 20 ans et enregistre. Qu’est-ce qui a changé ?', aide: 'Le nom de chaque bouton dit ce qu’il protège : l’air, l’eau, la terre ou la roche.', fait: (s) => au(s, 'carriere').some((d) => d.ans === 20 && d.mesures.length >= 3 && au(s, 'carriere').some((t) => t.ans === 20 && t.mesures.length === 0 && t.site === d.site)) },
    { id: 'apres', titre: 'Remets le terrain en état', consigne: 'Au poste « Après », laisse d’abord le trou, avance de 20 ans et enregistre. Choisis ensuite une remise en état, avance de 20 ans et enregistre.', aide: 'La terre fertile mise à part change beaucoup le retour des plantes.', fait: (s) => au(s, 'apres').some((d) => d.apres === 20 && d.avenir === 'abandon') && au(s, 'apres').some((d) => d.apres === 20 && d.avenir !== 'abandon') },
    { id: 'plan', titre: 'Propose un plan raisonné', consigne: 'Touche « Noter mon plan ». Change le site, la profondeur, la quantité, les précautions ou la remise en état jusqu’à ce que chaque critère ait au moins 3 sur 5. Enregistre ton plan.', aide: 'Lis le conseil du critère le plus faible, puis change un seul réglage à la fois.', fait: (s) => mesures(s).some((d) => d.raisonne && d.poste !== 'usages') },
  ],
  questions: [
    { id: 'q1', question: 'Quelles roches cuit-on pour fabriquer le ciment ?', type: 'choix', options: ['du calcaire et de l’argile', 'du sel et du sable', 'du phosphate'], correct: 0, explication: 'On cuit à très haute température un mélange de calcaire et d’un peu d’argile, puis on le broie.' },
    { id: 'q2', question: 'Une carrière fournit 300 milliers de tonnes de calcaire par an. Combien en fournit-elle en 20 ans ?', type: 'nombre', unite: 'milliers de tonnes', tolerance: 0, attendu: () => 6000, explication: '300 × 20 = 6 000 : six mille milliers de tonnes, c’est-à-dire 6 millions de tonnes.' },
    { id: 'q3', question: 'La nappe est à 18 m de profondeur. La carrière descend à 25 m. De combien de mètres passe-t-elle sous la nappe ?', type: 'nombre', unite: 'm', tolerance: 0, attendu: () => 7, explication: '25 − 18 = 7 : le fond est 7 m sous le niveau de l’eau. Il faut pomper, et l’eau baisse dans les puits voisins.' },
    { id: 'q4', question: 'Pourquoi garde-t-on la terre fertile en tas dès le début ?', type: 'choix', options: ['pour la vendre avec le calcaire', 'pour la remettre à la fin et replanter', 'pour cacher les engins'], correct: 1, explication: 'La terre fertile met des siècles à se former. Sans elle, les plantes reviennent très mal.' },
    { id: 'q5', question: 'Pourquoi dit-on que le calcaire est une ressource non renouvelable ?', type: 'choix', options: ['il se forme bien plus lentement qu’on ne l’utilise', 'il n’existe qu’au Sénégal', 'il fond dans l’eau en quelques jours'], correct: 0, explication: 'Il a fallu des millions d’années pour former la couche. La carrière l’enlève en quelques dizaines d’années.' },
  ],
  conclusionAttendue: 'Les roches sédimentaires sont utiles : le calcaire donne le ciment, l’argile les briques, le phosphate les engrais, le sable et les graviers le béton, le sel conserve les aliments. Elles se forment trop lentement pour se renouveler à notre échelle. Une carrière prend des terres, fait du bruit et de la poussière, et peut faire baisser ou salir l’eau. On limite ces effets : choisir un site loin des maisons et des champs, rester au-dessus de la nappe, arroser les pistes, planter un écran, faire décanter l’eau et recycler des gravats. À la fin, on remet la terre et on replante, ou on crée un bassin d’eau. Un bon plan ne sacrifie aucun critère.',
  defis: [
    {
      id: 'moins-de-terre',
      titre: 'Six millions de tonnes, peu de terrain',
      enonce: `Fournis ${fr(BESOIN)} milliers de tonnes en 20 ans, gravats compris, sans descendre sous la nappe et en creusant 9 ha au plus. Enregistre au poste « La carrière ».`,
      reussi: (s) => (au(s, 'carriere').some((d) => d.ans === 20 && fourni(d) >= BESOIN && d.bilan.sousNappe === 0 && d.bilan.hectares <= 9) ? { ok: true, message: 'Bravo : creuser plus profond sur un seul lieu et recycler épargne de la surface.' } : { ok: false, message: 'Quel site a la nappe la plus basse ? Et qu’est-ce qui peut remplacer une partie de la roche ?' }),
    },
    {
      id: 'bon-voisin',
      titre: 'Un bon voisin',
      enonce: 'Garde le site A, près du village. Fournis au moins 5 000 milliers de tonnes en 20 ans, avec un bruit de 60 dB au plus et une poussière de 15 sur 100 au plus au village. Enregistre.',
      reussi: (s) => (au(s, 'carriere').some((d) => d.site === 'village' && d.ans === 20 && fourni(d) >= 5000 && d.bilan.bruit <= 60 && d.bilan.poussiere <= 15) ? { ok: true, message: 'Bravo : moins d’engins, un bord plus éloigné, un écran et des pistes arrosées. Regarde pourtant l’eau du puits : il reste un problème.' } : { ok: false, message: 'Deux précautions protègent l’air du village. Extrais aussi un peu moins, et compense avec des gravats.' }),
    },
    {
      id: 'quatre-partout',
      titre: 'Quatre sur cinq partout',
      enonce: 'Trouve un plan dont les six critères ont au moins 4 sur 5, puis enregistre-le.',
      reussi: (s) => (mesures(s).some((d) => CRITERES.every((c) => d.notes[c.id] >= 4)) ? { ok: true, message: 'Bravo : ton plan protège l’eau, les habitants et les terres, sans coûter trop cher.' } : { ok: false, message: 'Chaque précaution coûte. Loin du village, lesquelles sont vraiment utiles ? Et quel avenir donne de l’eau au bétail ?' }),
    },
  ],
  limites: [
    'Le pays, le village et la cimenterie sont inventés. Une vraie étude dure des mois et consulte les habitants.',
    'Les hauteurs sont agrandies quatre fois par rapport aux longueurs, et les maisons, les arbres et les engins sont dessinés plus grands.',
    'Le bruit, la poussière, la baisse de l’eau et les coûts viennent de formules simples. Ils servent à comparer, pas à prévoir.',
    'Les tirs de mine, les camions sur la route et les emplois ne sont pas comptés.',
    'Les notes donnent la même importance aux six critères. En vrai, on en discute.',
  ],
  pistesLibres: ['Quel site choisirait l’agriculteur ? Et le directeur de la cimenterie ?', 'Que se passe-t-il au puits quand on creuse de 15 m à 35 m sur le site A ?', 'Compare 20 ans de reboisement avec et sans terre mise à part.', 'Cherche autour de toi trois objets faits avec une roche sédimentaire.', 'Dessine l’affiche qui présenterait ton plan aux habitants.'],
  exercicesComplementaires: [
    { titre: 'Les gravats du chantier', enonce: 'Une carrière doit fournir 250 milliers de tonnes par an. La commune propose 60 milliers de tonnes de gravats broyés par an. Combien de roche faut-il encore extraire chaque année ? Combien de roche épargne-t-on en 10 ans ?', reponse: 'Il faut encore extraire 250 − 60 = 190 milliers de tonnes par an. En 10 ans, on épargne 60 × 10 = 600 milliers de tonnes de roche.' },
    { titre: 'L’avis d’Awa', enonce: 'Awa dit : « Il suffit de fermer la carrière, la nature réparera tout. » Donne deux arguments contre cette idée, puis propose deux actions.', reponse: 'Sans terre fertile, très peu de plantes reviennent, même après 20 ans. Les bords restent hauts et dangereux. On peut adoucir les bords et remettre la terre gardée, puis planter des arbres ou créer un bassin d’eau.' },
  ],
  analyse: (s) => {
    const l = mesures(s);
    return {
      colonnes: ['n°', 'Poste', 'Plan', 'Résultat'],
      lignes: s.mesures.map((m) => {
        const d = m.donnees;
        if (!d) return [String(m.n), ...Array(3).fill('—')];
        if (d.poste === 'usages') return [String(m.n), 'usages', 'cinq roches', `${d.usages} sur 5 bien associées`];
        const plan = `${lieu(d)}, ${d.extraction} 000 t par an, ${d.profondeur} m`;
        if (d.poste === 'carte') return [String(m.n), 'carte', plan, `${fr(d.bilan.champsPerdus)} ha de champs perdus, village à ${fr(Math.round(d.bilan.distance))} m`];
        if (d.poste === 'carriere') return [String(m.n), 'carrière', `${plan} ; ${d.mesures.map((x) => MESURES.find((q) => q.id === x)!.nom.toLowerCase()).join(', ') || 'sans précaution'}`, `${d.ans} ans : ${fr(d.bilan.hectares)} ha creusés, bruit ${fr(Math.round(d.bilan.bruit))} dB, puits −${fr(d.bilan.baissePuits)} m`];
        return [String(m.n), 'après', `${lieu(d)}, ${AVENIRS.find((a) => a.id === d.avenir)!.nom.toLowerCase()}`, `${d.apres} ans après : ${fr(Math.round(d.remise.vegetation))} % de plantes${d.raisonne ? ', plan raisonné' : ''}`];
      }),
      axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } },
      series: [],
      interpretation: (() => {
        const t: string[] = [];
        const vingt = l.filter((d) => d.poste === 'carriere' && d.ans === 20);
        const avec = vingt.filter((d) => d.mesures.length >= 3).at(-1);
        const sans = avec && vingt.filter((d) => d.mesures.length === 0 && d.site === avec.site).at(-1);
        if (avec && sans) t.push(`Sur le ${lieu(avec)}, la poussière au village passe de ${fr(Math.round(sans.bilan.poussiere))} à ${fr(Math.round(avec.bilan.poussiere))} sur 100 avec les précautions.`);
        const sousEau = vingt.filter((d) => d.bilan.sousNappe > 0).at(-1);
        if (sousEau) t.push(`Sur le ${lieu(sousEau)}, creuser à ${sousEau.profondeur} m passe sous la nappe : l’eau du puits baisse de ${fr(sousEau.bilan.baissePuits)} m.`);
        const fin = l.filter((d) => d.poste === 'apres' && d.apres === 20);
        const rien = fin.filter((d) => d.avenir === 'abandon').at(-1);
        const soin = fin.filter((d) => d.avenir !== 'abandon').at(-1);
        if (rien && soin) t.push(`Vingt ans après, les plantes couvrent ${fr(Math.round(rien.remise.vegetation))} % du trou abandonné et ${fr(Math.round(soin.remise.vegetation))} % du terrain remis en état.`);
        const bon = l.filter((d) => d.raisonne).at(-1);
        if (bon) t.push(`Le plan retenu (${lieu(bon)}, ${bon.profondeur} m) a au moins ${NOTE_MIN} sur 5 pour chaque critère : il est raisonné.`);
        return t;
      })(),
    };
  },
  montageInitial: () => carriereInitiale(),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
