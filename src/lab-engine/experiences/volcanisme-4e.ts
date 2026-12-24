/**
 * SVT 4e, leçon L11 « Le volcanisme ». Atelier : maquettes, éruption suivie pendant 30 jours,
 * volcan ouvert, produits, volcans du monde. Contenu original SymLab.
 */
import { atelier4e, defi, donnees, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { JOUR_ERUPTION, PARTIES, PRODUITS, VOLCANS, volcanismeDepart, type Volcanisme } from '../models/volcan/modele';
import { hauteurDite, moteurVolcan, type MesureVolcan } from '../models/volcan/moteur';

type S = { montage: Volcanisme; mesures: { n: number; donnees: MesureVolcan }[]; vus: string[] };
const releve = (s: S, f: (d: MesureVolcan) => boolean) => donnees(s).some(f);
const finie = (d: MesureVolcan) => d.poste === 'eruption' && d.jour >= 30;

export const volcanisme4e = atelier4e({
  id: 'volcanisme-4e',
  moteur: moteurVolcan,
  dossier: 'volcan',
  chapitre: 'svt-4e:L11',
  titre: 'Pourquoi certains volcans explosent-ils ?',
  duree: 60,
  problematique: 'À Fogo, la lave coule. À la montagne Pelée, le volcan a explosé. D’où vient cette différence ?',
  objectifs: ['Montrer avec des maquettes le rôle de la fluidité et du gaz.', 'Reconnaître les signes qui annoncent une éruption.', 'Distinguer éruption effusive et éruption explosive.', 'Nommer les parties d’un volcan et classer ses produits.', 'Situer les volcans du monde.'],
  competences: ['Modéliser un phénomène', 'Lire des courbes de surveillance', 'Légender une coupe', 'Lire une carte'],
  prerequis: ['Solide, liquide, gaz.', 'Lire la latitude et la longitude sur une carte.'],
  materiel: [
    ['maquette-volcan', 'Cône de plâtre avec une cheminée.'],
    ['comprimes-gaz', 'Ils libèrent du gaz dans le liquide.'],
    ['volcan-paysage', 'Volcan et village, suivis pendant 30 jours.'],
    ['station-volcan', 'Séismes par jour et gonflement du sol.'],
    ['volcan-ouvert', 'Grand modèle ouvert d’un quart.'],
    ['bacs-produits', 'Trois bacs pour huit produits.'],
    ['carte-volcans', 'Volcans actifs et limites des plaques.'],
    ['modele-volcans', 'Montre la forme et l’éruption du volcan choisi.'],
  ],
  securite: ['Pour une vraie maquette, porte des lunettes et ne te penche jamais au-dessus de la cheminée.', 'Près d’un volcan, on suit l’ordre d’évacuation sans attendre.', 'Les gaz volcaniques sont dangereux, même sans odeur.', 'Lis avec respect les récits d’éruptions : des personnes y ont perdu la vie.'],
  hypothese: ['Un volcan explose surtout quand son magma est…', ['fluide et pauvre en gaz', 'épais et riche en gaz', 'très chaud et fluide']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les huit éléments.', 'Boîte à matériel ou scène.', vuTout('maquette-volcan', 'comprimes-gaz', 'volcan-paysage', 'station-volcan', 'volcan-ouvert', 'bacs-produits', 'carte-volcans', 'modele-volcans')],
    ['maquettes', 'Compare quatre maquettes', 'Essaie sirop et purée, sans comprimé puis avec. Enregistre à la fin.', 'Change une seule chose à la fois.', (s) => releve(s, (d) => d.essais.length === 4)],
    ['effusif', 'Suis une éruption effusive', 'Règle un magma pauvre en silice et en gaz, va jusqu’au jour 30 et enregistre.', 'Silice 50 %, gaz 2 %.', (s) => releve(s, (d) => finie(d) && d.genre === 'effusif' && d.viscosite < 4)],
    ['explosif', 'Suis une éruption explosive', 'Règle un magma riche en silice et en gaz, va jusqu’au jour 30 et enregistre.', 'Silice 70 %, gaz 4 %.', (s) => releve(s, (d) => finie(d) && d.genre === 'explosif')],
    ['parties', 'Légende le volcan', 'Trouve les six parties et enregistre.', 'Commence par le réservoir, tout en bas.', (s) => releve(s, (d) => d.trouves.length === PARTIES.length)],
    ['produits', 'Range les produits', 'Place les huit produits dans le bon bac et enregistre.', 'Les cendres sont de la roche en poudre.', (s) => releve(s, (d) => d.produits === PRODUITS.length)],
    ['monde', 'Classe huit volcans', 'Lis l’indice de chaque volcan, choisis son type et enregistre.', 'Coulées ou explosion ?', (s) => releve(s, (d) => d.volcans === VOLCANS.length)],
  ],
  questions: [
    qChoix('q1', 'Quelle est la différence entre magma et lave ?', ['aucune', 'le magma est sous terre, la lave est sortie', 'la lave est froide'], 1, 'En sortant, le magma perd ses gaz et devient de la lave.'),
    qChoix('q2', 'Une nuée ardente est…', ['une coulée de lave fluide', 'un nuage brûlant de gaz, de cendres et de blocs qui dévale la pente', 'une pluie d’orage'], 1, 'Elle accompagne les éruptions explosives.'),
    qChoix('q3', 'Quel signe annonce souvent une éruption ?', ['de nombreux petits séismes', 'une pluie forte', 'la pleine lune'], 0, 'Le magma qui monte casse les roches et gonfle le sol.'),
    qNombre('q4', 'Le volcan compte 6 séismes par jour, puis 78. De combien le nombre a-t-il augmenté ?', 72, 'séismes par jour', '78 − 6 = 72.'),
    qChoix('q5', 'Lequel est un produit gazeux ?', ['les cendres', 'la pierre ponce', 'la vapeur d’eau'], 2, 'Les cendres et la ponce sont solides.'),
    qChoix('q6', 'La plupart des volcans actifs se trouvent…', ['au hasard sur la Terre', 'au bord des plaques', 'au centre des continents'], 1, 'La ceinture de feu entoure l’océan Pacifique.'),
  ],
  conclusion: 'Un volcan est une ouverture par où sort du magma venu d’une chambre magmatique. Avant l’éruption, de petits séismes se multiplient, le sol gonfle et des gaz s’échappent. Si le magma est pauvre en silice, il est très chaud et fluide : les gaz sortent facilement et la lave coule loin. C’est l’éruption effusive, qui bâtit un volcan large. Si le magma est riche en silice, il est épais : il bouche la cheminée, le gaz s’accumule puis tout explose. C’est l’éruption explosive, avec dôme, panache de cendres et nuées ardentes. Un volcan rejette des produits solides (cendres, lapilli, bombes, ponces), liquides (lave) et gazeux (vapeur d’eau, dioxyde de carbone, dioxyde de soufre). Les volcans actifs sont surtout alignés au bord des plaques. Ils détruisent, mais donnent aussi des sols fertiles, des pierres et de la chaleur.',
  defis: [
    defi<S>('evacuer', 'Le bon moment', 'Magma explosif : évacue le village après les premiers signes nets, entre le jour 6 et le jour 11, va jusqu’au jour 30 et enregistre.', (s) => releve(s, (d) => finie(d) && d.genre === 'explosif' && d.evacue !== null && d.evacue >= 6 && d.evacue < JOUR_ERUPTION), 'Bravo : ni trop tôt, ni trop tard.', 'Avance de 3 jours en 3 jours et surveille les deux courbes.'),
    defi<S>('dome', 'Un dôme sans explosion', 'Trouve un magma épais qui fait pousser un dôme sans exploser. Va au jour 30 et enregistre.', (s) => releve(s, (d) => finie(d) && d.style === 'dome'), 'Bravo : épais, mais presque sans gaz, il ne peut pas exploser.', 'Garde beaucoup de silice et baisse le gaz.'),
    defi<S>('cinq', 'Les cinq éruptions', 'Obtiens les cinq façons d’entrer en éruption et enregistre la dernière.', (s) => releve(s, (d) => d.vusStyles.length === 5), 'Bravo : coulées, fontaines, dôme, panache et nuées ardentes.', 'Croise peu ou beaucoup de silice avec peu ou beaucoup de gaz.'),
  ],
  limites: ['La maquette n’est ni chaude ni à la bonne échelle : elle montre seulement le rôle du gaz et de la fluidité.', 'Une règle simple décide du type d’éruption ; un vrai volcan peut changer de comportement.', 'Les signes durent ici une dizaine de jours : en vrai, de quelques heures à plusieurs années.', 'La carte montre une partie des volcans actifs, avec des positions arrondies.'],
  pistes: ['Les Mamelles de Dakar sont un volcan éteint : cherche les roches noires de la corniche.', 'Pourquoi des villages se réinstallent-ils au pied du volcan de Fogo ?', 'Cherche ce que l’on appelle un point chaud.', 'Prépare un exposé : un volcan, ses dangers, ses intérêts.'],
  exercices: [
    ['Deux carnets', 'Carnet 1 : « La lave descend depuis trois jours, on la regarde de loin. » Carnet 2 : « Un bruit énorme, puis la nuit en plein jour sous les cendres. » Donne le type de chaque éruption et la fluidité probable du magma.', 'Carnet 1 : effusive, magma fluide. Carnet 2 : explosive, magma épais et riche en gaz.'],
    ['La coulée', 'Une coulée avance de 40 m par heure. Un champ est à 1 200 m. Combien d’heures avant qu’elle l’atteigne ?', '1 200 ÷ 40 = 30. La coulée atteint le champ en 30 heures.'],
    ['Ordre', 'Range : explosion du dôme ; petits séismes ; montée d’un dôme de lave épaisse ; nuée ardente sur la pente.', 'Petits séismes, montée du dôme, explosion du dôme, nuée ardente.'],
  ],
  analyse: (s) => {
    const notes: string[] = [];
    for (const d of donnees(s).filter(finie).slice(-3)) notes.push(`Silice ${d.silice} %, gaz ${d.gaz} % : éruption ${d.genre === 'explosif' ? 'explosive' : 'effusive'}, projections jusqu’à ${hauteurDite(d.hauteur)}, magma à ${fr(d.temperature, 0)} °C.`);
    return tableau(['n°', 'Situation', 'Résultat'], s.mesures.map(({ n, donnees: x }) => [n, x.texte, x.valeur]), notes);
  },
  montage: (_m, d) => (d ? volcanismeDepart({ poste: 'eruption', silice: d === 'evacuer' ? 70 : 60, gaz: 4 }) : volcanismeDepart()),
});
