/**
 * Physique-chimie 4e, chapitre P6 « Sources et récepteurs de lumière ». Atelier : chambre noire,
 * trajet de la lumière jusqu'à l'œil et quatre récepteurs devant une lampe.
 * Contenu original SymLab.
 */
import { atelier4e, defi, donnees, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { SEUIL_LAMPADAIRE, lumiereDepart, type Lumiere } from '../models/lumiere/modele';
import { moteurLumiere, type MesureLumiere } from '../models/lumiere/moteur';

type S = { montage: Lumiere; mesures: { n: number; donnees: MesureLumiere }[]; vus: string[] };
const releve = (s: S, f: (d: MesureLumiere) => boolean) => donnees(s).some(f);
const SECONDAIRES = ['cahier', 'lune', 'miroir', 'ballon', 'catadioptre'];
const notes = (d: MesureLumiere, id: string) => d.notes.filter((n) => n.id === id);

export const lumiere4e = atelier4e({
  id: 'sources-lumiere-4e',
  moteur: moteurLumiere,
  dossier: 'lumiere',
  chapitre: 'pc-4e:P6',
  titre: 'Éteins tout : qui brille encore ?',
  duree: 55,
  problematique: 'La nuit, la Lune éclaire le chemin et le catadioptre d’un vélo brille dans les phares. Ces objets produisent-ils vraiment de la lumière ?',
  objectifs: ['Distinguer une source primaire d’une source secondaire par une expérience.', 'Expliquer à quelle condition on voit un objet.', 'Citer des récepteurs de lumière et l’effet produit sur chacun.', 'Mesurer l’éclairement et l’effet de la distance.'],
  competences: ['Observer et conclure', 'Prévoir puis vérifier', 'Mesurer', 'Lire un graphique'],
  prerequis: ['Savoir qu’il faut de la lumière pour voir.'],
  materiel: [
    ['etagere-objets', 'Dix objets à observer sur le plateau.'],
    ['plafonnier-salle', 'Il éclaire la salle ; éteint, le noir est complet.'],
    ['torche-bras', 'Torche orientable vers la balle ou vers le mur.'],
    ['ballon-jaune', 'L’objet que l’œil cherche à voir.'],
    ['oeil-modele', 'Modèle d’œil agrandi, dont la pupille réagit.'],
    ['carton-noir', 'Il arrête la lumière.'],
    ['mur-blanc', 'Il renvoie la lumière dans toutes les directions.'],
    ['lampe-rail', 'Lampe qui glisse sur un rail gradué de 0 à 100 cm.'],
    ['recepteurs-quatre', 'Panneau solaire, lampadaire automatique, élodée et œil.'],
    ['luxmetre-ecran', 'Il affiche l’éclairement en lux et trace les points notés.'],
  ],
  securite: ['Ne regarde jamais le Soleil en face, même pendant une éclipse.', 'Ne dirige jamais une torche puissante ou un laser vers des yeux.', 'Une bougie et des braises brûlent : éloigne le papier et les cheveux.'],
  hypothese: ['On éteint toutes les lumières. Parmi ces objets, lequel reste visible ?', ['le miroir', 'le catadioptre du vélo', 'les braises du fourneau']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les dix éléments.', 'Boîte à matériel ou scène.', vuTout('etagere-objets', 'plafonnier-salle', 'torche-bras', 'ballon-jaune', 'oeil-modele', 'carton-noir', 'mur-blanc', 'lampe-rail', 'recepteurs-quatre', 'luxmetre-ecran')],
    ['noir', 'Dans le noir complet', 'Éteins le plafonnier et observe au moins cinq objets, dont deux qui restent invisibles. Allume les objets qui ont un interrupteur, puis enregistre.', 'Prends un objet, éteins le plafonnier, puis passe au suivant.', (s) => releve(s, (d) => d.testes.length >= 5 && d.testes.filter((x) => SECONDAIRES.includes(x)).length >= 2)],
    ['classer', 'Trois familles', 'Classe au moins huit objets : source primaire naturelle, source primaire artificielle ou source secondaire. Enregistre.', 'Un objet visible dans le noir complet produit sa lumière.', (s) => releve(s, (d) => d.justes.length >= 8)],
    ['oeil', 'Vue ou pas vue ?', 'Au poste « De l’objet à l’œil », prévois ce que voit l’œil dans quatre situations différentes, puis enregistre avec quatre prévisions justes.', 'Change la torche, le carton ou le plafonnier.', (s) => releve(s, (d) => d.essais.filter((e) => e.juste).length >= 4 && d.essais.some((e) => e.vu) && d.essais.some((e) => !e.vu))],
    ['mur', 'Le mur éclaire aussi', 'Vise le mur blanc, prévois ce que voit l’œil, puis indique dans les réglages le sens de la lumière. Enregistre.', 'Le mur devient une source secondaire.', (s) => releve(s, (d) => d.sens === 'source' && d.essais.some((e) => e.visee === 'mur' && e.juste && e.vu))],
    ['effets', 'À chacun son effet', 'Pour chacun des quatre récepteurs, indique l’effet de la lumière, puis enregistre.', 'Rapproche et éloigne la lampe pour voir ce qui change.', (s) => releve(s, (d) => d.effets.length === 4)],
    ['panneau', 'Plus près, plus fort', 'Avec le panneau solaire, note l’intensité du courant pour au moins quatre distances, puis enregistre.', 'Regarde comment les points se placent sur l’écran.', (s) => releve(s, (d) => notes(d, 'panneau').length >= 4)],
    ['nuit', 'Le lampadaire décide', 'Note une situation où le lampadaire est allumé et une où il est éteint, puis enregistre.', 'Éteins le plafonnier et éloigne la lampe.', (s) => releve(s, (d) => notes(d, 'lampadaire').some((n) => n.v) && notes(d, 'lampadaire').some((n) => !n.v))],
  ],
  questions: [
    qChoix('q1', 'Dans le noir complet, un objet reste visible. C’est donc…', ['une source primaire', 'une source secondaire', 'un récepteur'], 0, 'Il produit lui-même la lumière qui arrive dans l’œil.'),
    qChoix('q2', 'La Lune nous éclaire parce que…', ['elle produit de la lumière', 'elle renvoie la lumière du Soleil', 'elle est très chaude'], 1, 'La Lune est une source secondaire.'),
    qChoix('q3', 'Le carton est entre la balle éclairée et l’œil. La balle…', ['est vue, car elle est éclairée', 'n’est pas vue, car sa lumière n’arrive pas à l’œil'], 1, 'Il ne suffit pas que l’objet soit éclairé : sa lumière doit entrer dans l’œil.'),
    qNombre('q4', 'La lampe donne 1 000 lx à 20 cm. Quand la distance double, l’éclairement est divisé par 4. Combien de lux à 40 cm ?', 250, 'lx', '1 000 : 4 = 250.'),
    qChoix('q5', 'Quand la lumière augmente, la pupille…', ['s’agrandit', 'rétrécit', 'ne change pas'], 1, 'Elle laisse entrer moins de lumière et protège la rétine.'),
    qChoix('q6', 'Dans un panneau solaire, la lumière produit surtout…', ['un effet électrique', 'un message nerveux', 'de la matière organique'], 0, 'Un courant électrique circule.'),
  ],
  conclusion: 'Une source primaire produit la lumière qu’elle émet : elle reste visible dans le noir complet. Une source secondaire, comme la Lune, un cahier ou un mur, renvoie seulement une partie de la lumière qu’elle reçoit. On voit un objet quand de la lumière venant de lui entre dans l’œil : la lumière va de la source à l’objet, puis à l’œil. Un récepteur est un objet sur lequel la lumière produit un effet : courant dans un panneau solaire, message nerveux dans l’œil, matière organique dans une feuille. Plus la lampe est proche, plus l’éclairement est grand.',
  defis: [
    defi<S>('sans-faute', 'Dix sur dix', 'Classe les dix objets sans une seule erreur, puis enregistre.', (s) => releve(s, (d) => d.justes.length === 10 && d.erreurs === 0), 'Bravo : dix objets bien classés, aucune erreur.', 'Observe chaque objet dans le noir complet avant de le classer. Relance le défi après une erreur.'),
    defi<S>('detour', 'La lumière fait un détour', 'Le carton reste entre la torche et la balle, et le plafonnier reste éteint. Fais voir la balle à l’œil, puis enregistre.', (s) => releve(s, (d) => d.poste === 'oeil' && d.carton === 'avant' && !d.plafond && d.vue), 'Bravo : le mur blanc a renvoyé la lumière vers la balle.', 'Quel autre objet de la salle peut renvoyer de la lumière ?'),
    defi<S>('veilleur', 'Juste avant la nuit', `Le lampadaire s’allume sous ${SEUIL_LAMPADAIRE} lx. Trouve, à 5 cm près, la plus petite distance de la lampe pour laquelle il est allumé, puis enregistre.`, (s) => releve(s, (d) => d.poste === 'recepteurs' && d.allumeLampadaire && d.E > 45), 'Bravo : à 90 cm, l’éclairement passe juste sous le seuil.', 'Garde la lampe allumée et avance de 5 cm en 5 cm autour du seuil.'),
  ],
  limites: ['La chambre noire est idéale : dans une vraie pièce, il reste presque toujours un peu de lumière.', 'L’éclairement est calculé pour une petite lampe de 40 candelas, sans les reflets de la salle.', 'Le courant du panneau, le nombre de bulles et le seuil du lampadaire sont des valeurs choisies, réalistes mais non mesurées.', 'L’œil est agrandi et il s’adapte en réalité en plusieurs minutes dans le noir.', 'Les flèches lentes montrent un trajet : la vraie lumière est beaucoup trop rapide pour être suivie.'],
  pistes: ['Pose le miroir sur le plateau et allume le plafonnier : que montre-t-il ?', 'Compare 40 cm et 80 cm au luxmètre : par combien l’éclairement est-il divisé ?', 'Chez toi, avec un adulte, éteins tout et liste ce qui reste visible.', 'Observe à la tombée de la nuit quels lampadaires s’allument les premiers.'],
  exercices: [
    ['Le vélo de nuit', 'Un cycliste n’a que des catadioptres, sans lampe. Pourquoi un piéton sans lampe ne le voit-il pas dans une rue noire, alors qu’un automobiliste le voit ?', 'Le catadioptre est une source secondaire : il renvoie la lumière des phares vers la voiture. Sans phare, il ne reçoit rien et ne renvoie rien.'],
    ['Trier', 'Classe : le Soleil, Vénus, un écran allumé, un tableau blanc, une étoile.', 'Sources primaires : le Soleil, l’étoile, l’écran allumé. Sources secondaires : Vénus et le tableau blanc.'],
    ['Distance', 'À 10 cm d’une lampe, on mesure 4 000 lx. Combien à 20 cm, puis à 40 cm ?', 'À 20 cm : 4 000 : 4 = 1 000 lx. À 40 cm : 1 000 : 4 = 250 lx.'],
  ],
  analyse: (s) => {
    const lignes = s.mesures.map(({ n, donnees: d }) => [n, d.texte, d.testes.length, d.justes.length, `${d.essais.filter((e) => e.juste).length}`, d.notes.length]);
    const p = donnees(s).at(-1)?.notes.filter((n) => n.id === 'panneau') ?? [];
    return tableau(['n°', 'Situation', 'Vus dans le noir', 'Bien classés', 'Prévisions justes', 'Points notés'], lignes, p.length >= 3 ? [`Le courant du panneau est proportionnel à l’éclairement : ${p.slice(0, 3).map((n) => `${fr(n.E, 0)} lx donne ${fr(n.v, 2)} mA`).join(' ; ')}.`] : []);
  },
  montage: (_m, d) => (d === 'detour' ? lumiereDepart({ poste: 'oeil', plafond: false, visee: 'balle', carton: 'avant' }) : d === 'veilleur' ? lumiereDepart({ poste: 'recepteurs', plafond: false, recepteur: 'lampadaire', d: 50 }) : lumiereDepart()),
});
