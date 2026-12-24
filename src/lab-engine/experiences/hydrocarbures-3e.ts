/**
 * Physique-chimie 3e, chapitre C4 « Les hydrocarbures ». Atelier : construire des molécules, brûler un gaz avec plus ou
 * moins d'air, réagir à une fuite dans la cuisine. Contenu original SymLab.
 */
import { atelier3e, defi, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { hydrocarburesDepart, type Hydrocarbures, type Poste } from '../models/hydrocarbures/modele';
import { moteurHydrocarbures, type MesureHydrocarbures } from '../models/hydrocarbures/moteur';

type S = { montage: Hydrocarbures; mesures: { n: number; donnees: MesureHydrocarbures }[]; vus: string[] };
const faits = (s: S) => s.mesures.map((m) => m.donnees).filter(Boolean);
const note = (s: S, f: (d: MesureHydrocarbures) => boolean) => faits(s).some(f);
const mol = (s: S, f: (d: MesureHydrocarbures) => boolean) => note(s, (d) => d.poste === 'molecule' && d.complete && f(d));

export const hydrocarbures3e = atelier3e({
  id: 'hydrocarbures-3e',
  moteur: moteurHydrocarbures,
  dossier: 'hydrocarbures',
  chapitre: 'pc-3e:C4',
  titre: 'Du méthane au gaz de la cuisine',
  duree: 60,
  problematique: 'De quoi est faite la flamme bleue de la cuisinière, et pourquoi une flamme jaune ou une odeur de gaz doivent-elles alerter ?',
  objectifs: ['Construire des molécules d’hydrocarbures et reconnaître un alcane, un alcène ou un alcyne.', 'Relier la formule brute, la formule semi-développée, la masse molaire et la densité.', 'Mettre en évidence les produits d’une combustion complète et ceux d’une combustion incomplète.', 'Connaître les gestes de sécurité face à une fuite de gaz ou au monoxyde de carbone.'],
  competences: ['Construire un modèle moléculaire', 'Identifier des produits avec des tests', 'Décider d’une conduite sûre à partir de mesures'],
  prerequis: ['Atome, molécule, équation-bilan (4e).', 'Quantité de matière, volume molaire, densité d’un gaz (4e).', 'Combustion du carbone et monoxyde de carbone (4e).'],
  materiel: [
    ['atomes-ch', 'Boules noires (carbone, quatre liaisons) et blanches (hydrogène, une liaison).'],
    ['molecule-hc', 'Le modèle en construction : chaque tige libre attend un atome.'],
    ['bulle-gaz', 'Une bulle de savon gonflée avec le gaz monte ou descend selon sa densité.'],
    ['bec-gaz', 'Sa virole règle l’air mélangé au gaz.'],
    ['sulfate-hc', 'Le sulfate de cuivre anhydre, blanc, bleuit au contact de l’eau.'],
    ['chaux-hc', 'L’eau de chaux se trouble avec le dioxyde de carbone.'],
    ['detecteur-co-hc', 'Il sonne quand il détecte du monoxyde de carbone.'],
    ['bouteille-gaz', 'Bouteille, robinet et tuyau souple qui alimentent la cuisinière.'],
    ['ouvertures-hc', 'La porte évacue un gaz lourd, la fenêtre haute un gaz léger.'],
  ],
  securite: ['Ne cherche jamais une fuite de gaz avec une flamme : utilise de l’eau savonneuse.', 'Odeur de gaz : ne touche à aucun interrupteur, ferme le robinet, ouvre porte et fenêtre, sors et préviens un adulte.', 'Le monoxyde de carbone n’a ni odeur ni couleur : jamais de fourneau à charbon allumé dans une chambre fermée.', 'Au laboratoire, le bec s’allume sous la surveillance du professeur, cheveux attachés, loin des flacons.'],
  hypothese: ['Du butane s’échappe d’un tuyau fendu dans une cuisine fermée. À ton avis, où le gaz s’amasse-t-il ?', ['au ras du sol', 'sous le plafond', 'partout pareil']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les neuf éléments du matériel.', 'Boîte à matériel ou scène ; change de poste pour les voir en place.', vuTout('atomes-ch', 'molecule-hc', 'bulle-gaz', 'bec-gaz', 'sulfate-hc', 'chaux-hc', 'detecteur-co-hc', 'bouteille-gaz', 'ouvertures-hc')],
    ['alcanes', 'Allonge la chaîne', 'Construis un alcane gazeux puis un alcane liquide, et enregistre-les.', 'Règle le nombre de carbones, puis pose les hydrogènes jusqu’à ce qu’aucune tige ne soit libre.', (s) => mol(s, (d) => d.famille === 'alcane' && d.etat === 'gaz') && mol(s, (d) => d.famille === 'alcane' && d.etat === 'liquide')],
    ['familles', 'Change la liaison', 'Avec une liaison double puis une liaison triple entre deux carbones, construis et enregistre un alcène et un alcyne.', 'Une liaison de plus entre les carbones, c’est deux hydrogènes de moins.', (s) => mol(s, (d) => d.famille === 'alcène') && mol(s, (d) => d.famille === 'alcyne')],
    ['bleue', 'La flamme bleue', 'Au poste « Brûler un gaz », obtiens une combustion complète, laisse brûler 10 min et enregistre.', 'Donne assez d’air : la flamme est bleue, le sulfate bleuit et l’eau de chaux se trouble.', (s) => note(s, (d) => d.poste === 'combustion' && d.complete && d.duree >= 10)],
    ['jaune', 'La flamme jaune', 'Réduis l’air du même gaz jusqu’à ce que le détecteur de CO sonne, laisse brûler et enregistre.', 'Avec un peu moins d’air que nécessaire, le carbone ne trouve plus assez de dioxygène.', (s) => note(s, (d) => d.poste === 'combustion' && d.co > 0)],
    ['fuite', 'Où va le gaz ?', 'Au poste « Fuite dans la cuisine », laisse fuir le butane 20 min ou plus et enregistre ce que lisent les détecteurs.', 'Compare le détecteur du sol et celui du plafond.', (s) => note(s, (d) => d.poste === 'cuisine' && d.gaz === 'butane' && d.fuite && d.duree >= 20 && d.sol > d.plafond)],
    ['reagir', 'Les bons gestes', 'Arrête la fuite, aère et enregistre quand il reste moins de 0,5 % de gaz au sol.', 'Robinet, porte, fenêtre, puis attends. Ne touche pas à l’interrupteur.', (s) => note(s, (d) => d.poste === 'cuisine' && d.gaz === 'butane' && !d.fuite && d.ouvert && !d.explose && d.duree > 5 && d.sol < 0.5)],
  ],
  questions: [
    qChoix('q1', 'Quelle est la formule générale des alcanes ?', ['CₙH₂ₙ₊₂', 'CₙH₂ₙ', 'CₙH₂ₙ₋₂'], 0, 'CH₄, C₂H₆, C₃H₈ : deux hydrogènes de plus que le double du nombre de carbones.'),
    qNombre('q2', 'Un alcane a pour masse molaire 44 g/mol. Combien d’atomes de carbone sa molécule contient-elle ?', 3, '', '14 n + 2 = 44, donc n = 3 : c’est le propane.', 0),
    qChoix('q3', 'Le butane a pour densité 2 par rapport à l’air. Où s’amasse-t-il en cas de fuite ?', ['Au ras du sol', 'Sous le plafond', 'Il disparaît tout seul'], 0, 'Il est deux fois plus dense que l’air : il descend et reste en nappe au sol.'),
    qNombre('q4', 'CH₄ + 2 O₂ → CO₂ + 2 H₂O. Quel volume d’air faut-il pour brûler complètement 2,4 L de méthane, en L ?', 24, 'L', 'Il faut 2 × 2,4 = 4,8 L de dioxygène, donc 5 × 4,8 = 24 L d’air.', 0.5),
    qChoix('q5', 'La flamme de la cuisinière devient jaune et noircit la marmite. Que faut-il penser ?', ['Elle est plus chaude, tant mieux', 'La combustion est incomplète : il manque de l’air', 'Le gaz contient de l’eau'], 1, 'La suie est du carbone qui n’a pas brûlé ; du monoxyde de carbone, toxique, peut se former en même temps.'),
  ],
  conclusion: 'Un hydrocarbure ne contient que du carbone et de l’hydrogène. Chaque carbone a quatre liaisons, chaque hydrogène une seule. Les alcanes CₙH₂ₙ₊₂ n’ont que des liaisons simples, les alcènes CₙH₂ₙ ont une double liaison C=C, les alcynes CₙH₂ₙ₋₂ une triple liaison C≡C. La combustion complète d’un hydrocarbure donne du dioxyde de carbone, qui trouble l’eau de chaux, et de l’eau, qui bleuit le sulfate de cuivre anhydre : la flamme est bleue. Si l’air manque, la combustion est incomplète : flamme jaune, suie et monoxyde de carbone, un gaz toxique, incolore et inodore. Le butane, deux fois plus dense que l’air, s’amasse au sol ; entre 1,8 % et 8,4 % dans l’air, une étincelle suffit pour l’enflammer. En cas de fuite : pas d’étincelle, robinet fermé, porte et fenêtre ouvertes.',
  defis: [
    defi<S>('butene', 'Un C₄H₈', 'Construis une molécule de formule brute C₄H₈, complète, puis enregistre-la.', (s) => mol(s, (d) => d.formule === 'C₄H₈'), 'Bravo : quatre carbones et huit hydrogènes, c’est un alcène, un butène.', '4 carbones, et H = 2 × 4 : quelle famille a deux fois plus d’hydrogènes que de carbones ?'),
    defi<S>('propane', 'Juste assez d’air', 'Pour le propane, trouve le plus petit débit d’air (à 0,2 L/min près) qui donne une combustion complète, laisse brûler et enregistre.', (s) => note(s, (d) => d.poste === 'combustion' && d.gaz === 'propane' && d.complete && d.duree > 0 && d.air <= 6.21), 'Bravo : C₃H₈ + 5 O₂ ; pour 0,24 L/min de propane, 1,2 L/min de dioxygène, donc 6 L/min d’air.', 'Écris l’équation : 1 volume de propane demande 5 volumes de dioxygène, et l’air en contient un cinquième.'),
    defi<S>('sauver', 'Cuisine à remettre en service', 'Le gaz fuit depuis une demi-heure. Rends la cuisine sûre : plus de gaz, tuyau réparé, robinet ouvert sans fuite, puis enregistre.', (s) => note(s, (d) => d.poste === 'cuisine' && d.sur) && s.montage.robinet, 'Bravo : robinet fermé, pièce aérée, tuyau changé, contrôle à l’eau savonneuse : c’est l’ordre des bons gestes.', 'Ferme le robinet, ouvre la porte et la fenêtre, attends, change le tuyau, puis rouvre le robinet et vérifie.'),
  ],
  limites: ['Les atomes ne sont ni colorés ni reliés par des tiges : le modèle montre leur nombre, les liaisons et les angles.', 'Ici le dioxygène sert d’abord à former l’eau, puis le monoxyde et enfin le dioxyde de carbone ; dans une vraie flamme, tous ces produits se forment en même temps.', 'Une vraie flamme prend aussi de l’air tout autour d’elle : le bec réel donne une flamme jaune, mais rarement autant de suie.', 'Dans la cuisine, le gaz est rangé dans une couche de 30 cm d’épaisseur ; les durées d’aération sont des ordres de grandeur.', 'La simulation ne montre pas les effets d’une explosion : ils sont très graves, avec un incendie et des blessés.'],
  pistes: ['Observe la flamme de la cuisinière chez toi, avec un adulte : est-elle bleue partout ?', 'Regarde la date marquée sur le tuyau de gaz et parles-en à la maison : il se change avant cette date.', 'Cherche d’où vient l’odeur du gaz de cuisine, alors que le butane pur ne sent presque rien.'],
  exercices: [
    ['Trois formules', 'Classe C₃H₈, C₂H₂, C₅H₁₀ et C₆H₁₄ dans leur famille.', 'C₃H₈ et C₆H₁₄ sont des alcanes (CₙH₂ₙ₊₂), C₂H₂ est un alcyne (CₙH₂ₙ₋₂), C₅H₁₀ a la formule d’un alcène (CₙH₂ₙ).'],
    ['Le briquet', 'On brûle complètement 5,8 g de butane (M = 58 g/mol). Quel volume de dioxyde de carbone obtient-on (24 L/mol) ?', 'n = 5,8 ÷ 58 = 0,1 mol. Une mole de butane donne 4 moles de CO₂ : 0,4 mol, donc 0,4 × 24 = 9,6 L.'],
    ['Monte ou descend ?', 'Calcule la densité de l’éthylène C₂H₄ et du propane C₃H₈. Lequel s’amasse au sol ?', 'd = 28 ÷ 29, environ 0,97, pour l’éthylène et d = 44 ÷ 29, environ 1,52, pour le propane : le propane s’amasse au sol.'],
  ],
  analyse: (s) => {
    const f = faits(s);
    const ligne = ({ n, donnees: d }: S['mesures'][number]) =>
      d.poste === 'molecule'
        ? [n, 'molécule', d.complete ? `${d.nom} ${d.formule}` : `${d.formule} inachevée`, d.famille || '-', `M = ${d.masse} g/mol, d = ${fr(d.densite)}`]
        : d.poste === 'combustion'
          ? [n, 'combustion', d.nom, d.complete ? 'complète' : 'incomplète', `${fr(d.co2, 1)} L CO₂, ${fr(d.eau, 1)} g eau, ${fr(d.co, 1)} L CO, ${fr(d.suie, 1)} g suie`]
          : [n, 'cuisine', d.nom, d.fuite ? 'fuite' : 'pas de fuite', `${fr(d.sol, 1)} % au sol, ${fr(d.plafond, 1)} % au plafond`];
    const conclusions: string[] = [];
    if (mol(s, (d) => d.famille === 'alcane') && mol(s, (d) => d.famille === 'alcène') && mol(s, (d) => d.famille === 'alcyne')) conclusions.push('À nombre de carbones égal, l’alcène a deux hydrogènes de moins que l’alcane, l’alcyne quatre de moins.');
    if (note(s, (d) => d.poste === 'combustion' && d.complete && d.co2 > 0) && note(s, (d) => d.poste === 'combustion' && d.co + d.suie > 0)) conclusions.push('Avec assez d’air : seulement du CO₂ et de l’eau. Avec trop peu d’air : du CO et de la suie.');
    if (note(s, (d) => d.poste === 'cuisine' && d.gaz === 'butane' && d.sol > 1)) conclusions.push('Le butane, plus dense que l’air, s’amasse au ras du sol.');
    return tableau(['n°', 'Poste', 'Corps', 'Famille ou état', 'Résultat'], f.length ? s.mesures.map(ligne) : [], conclusions);
  },
  montage: (mode, d) => (d === 'butene' ? hydrocarburesDepart('molecule') : d === 'propane' ? hydrocarburesDepart('combustion', { gaz: 'propane', air: 3 }) : d === 'sauver' ? hydrocarburesDepart('cuisine', { volume: 58.5, tK: 30 }) : hydrocarburesDepart((['molecule', 'combustion', 'cuisine'].includes(mode as string) ? mode : 'molecule') as Poste)),
});
