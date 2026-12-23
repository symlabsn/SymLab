/**
 * SVT 5e, leçon 11 « Origine des roches sédimentaires ».
 * Atelier : suivre des grains de la montagne à la mer, user un grain de quartz, empiler puis enfouir des couches,
 * tester cinq roches et retrouver leur origine. Contenu original SymLab, à relire par un professeur de SVT.
 */
import type { DefinitionExperience, EtatSession } from '../core/session';
import { GRAINS, ORIGINES, ROCHES, TYPES_GRAIN, couche, originesJustes, sablesJustes, sedimentsInitiaux, testsDe, type Sediments, type TypeCouche } from '../models/sediments/modele';
import { nomZone, type MesureSediments, type ResultatSediments } from '../models/sediments/moteur';

type Etat = EtatSession<Sediments, ResultatSediments, MesureSediments>;
const mesures = (s: Etat) => s.mesures.map((m) => m.donnees).filter((d): d is MesureSediments => !!d);
const au = (s: Etat, p: MesureSediments['poste']) => mesures(s).filter((d) => d.poste === p);
const fr = (x: number) => x.toLocaleString('fr-FR');
const OBJETS = ['riviere-coupee', 'vitrine-grains', 'bassin-coupe', 'cinq-roches'];
const COUPE: TypeCouche[] = ['galets', 'sable', 'argile', 'coquilles', 'sel'];

export const rochesSedimentaires5e: DefinitionExperience<Sediments, ResultatSediments, MesureSediments> = {
  id: 'roches-sedimentaires-5e',
  version: '1.0.0',
  statut: 'a-verifier-scientifiquement',
  revues: { calculs: null, consignes: null, animations: null, pedagogie: null },
  moteur: 'roches-sedimentaires',
  modele: { id: 'roches-sedimentaires', version: '1.0.0', documentation: 'docs/lab/modeles/roches-sedimentaires.md' },
  discipline: 'svt',
  disciplineLabel: 'SVT',
  classe: '5e',
  chapitre: 'svt-5e:L11',
  chapitreTitre: 'Leçon 11 · Origine des roches sédimentaires',
  chapitreUrl: '/bibliotheque/5e/svt/l11-origine-des-roches-sedimentaires',
  titre: 'De la montagne à la roche : le voyage des sédiments',
  dureeMinutes: 60,
  modes: ['guide', 'libre', 'defi'],
  problematique: 'Dans une falaise, on voit des couches superposées : des galets, du sable, de l’argile, un calcaire plein de coquilles. Comment ces couches se sont-elles formées, et comment du sable mou est-il devenu une roche dure ?',
  objectifs: ['Expliquer pourquoi les galets, le sable et l’argile ne se déposent pas au même endroit.', 'Reconnaître un grain non usé, émoussé-luisant ou rond-mat et en déduire son transport.', 'Montrer que les couches se superposent, la plus ancienne en bas.', 'Décrire le passage d’un sédiment à une roche : tassement, départ de l’eau, cimentation.', 'Classer cinq roches selon leur origine détritique, biologique ou chimique.'],
  competences: ['Comparer deux essais en changeant un seul réglage', 'Observer à la loupe et décrire', 'Lire une coupe de la base vers le sommet', 'Faire un test et interpréter son résultat'],
  prerequis: ['Les constituants du sol et l’altération des roches (leçons 9 et 10).'],
  materiel: [
    { equipement: 'riviere-coupee', quantite: 1, role: 'Paysage coupé de la montagne à la mer : on règle le débit et la pente.' },
    { equipement: 'vitrine-grains', quantite: 1, role: 'Un grain de quartz très agrandi, et trois sables sous des loupes.' },
    { equipement: 'bassin-coupe', quantite: 1, role: 'Bassin dont on voit la coupe : on y empile des couches, puis on les enfouit.' },
    { equipement: 'cinq-roches', quantite: 5, role: 'Grès, argile, calcaire coquillier, craie et sel gemme, avec de quoi les tester.' },
  ],
  securite: ['Dans une vraie classe, seul le professeur manipule l’acide dilué. On porte des lunettes et des gants.', 'Ne goûte jamais une roche pour la reconnaître.', 'Reste loin du bord et du pied d’une falaise ou d’une carrière.'],
  hypothese: { question: 'Une rivière transporte des galets, du sable et de l’argile. Lesquels iront le plus loin en mer ?', propositions: ['les galets, car ils sont lourds', 'le sable', 'l’argile, car ses particules sont très fines', 'tous s’arrêtent au même endroit'] },
  protocole: [
    { id: 'materiel', titre: 'Découvre le matériel', consigne: 'Touche les quatre objets de la boîte à matériel et lis leur fiche.', aide: 'La fiche de l’objet choisi s’affiche en bas des réglages.', fait: (s) => OBJETS.every((x) => s.vus.includes(x)) },
    { id: 'voyage', titre: 'Lâche les grains', consigne: 'Au poste « La rivière », garde un débit de 100 m³/s et une pente de 1 %. Lâche les grains, regarde où chacun s’arrête, puis enregistre. Recommence avec un débit de 300 m³/s ou plus, sans toucher à la pente.', aide: 'Changer un réglage emporte les anciens dépôts : lâche de nouveau les grains avant d’enregistrer.', fait: (s) => au(s, 'voyage').some((d) => d.lache && d.debit === 100 && d.pente === 1) && au(s, 'voyage').some((d) => d.lache && d.debit >= 300 && d.pente === 1) },
    { id: 'grains', titre: 'Use un grain de quartz', consigne: 'Au poste « Les grains », fais voyager le grain dans l’eau jusqu’à ce qu’il soit émoussé-luisant et enregistre. Fais de même avec le vent jusqu’au grain rond-mat.', aide: 'Avance le trajet avec le curseur, ou lance le film accéléré.', fait: (s) => ['emousse-luisant', 'rond-mat'].every((t) => au(s, 'grains').some((d) => d.type === t)) },
    { id: 'sables', titre: 'Reconnais trois sables', consigne: 'Touche chaque loupe et dis si ses grains sont non usés, émoussés-luisants ou ronds-mats. Le nom du sable apparaît quand ta réponse est juste.', aide: 'Regarde deux choses : les pointes du grain, puis son éclat.', fait: (s) => sablesJustes(s.montage) === 3 },
    { id: 'bassin', titre: 'Remplis le bassin', consigne: 'Au poste « Le bassin », dépose au moins quatre couches de trois sortes différentes. Repère la plus ancienne, puis enregistre.', aide: 'Chaque bouton est une situation : crue, courant moyen, eau calme, mer chaude, évaporation.', fait: (s) => au(s, 'bassin').some((d) => d.pile.length >= 4 && new Set(d.pile).size >= 3 && d.enfoui === 0) },
    { id: 'enfouir', titre: 'Transforme les dépôts en roches', consigne: 'Enfouis le bassin jusqu’à 2 000 m au moins. Compare l’épaisseur des couches avant et après, puis enregistre.', aide: 'Quand la profondeur augmente, l’eau est chassée, les couches se tassent, puis un ciment soude les grains.', fait: (s) => au(s, 'bassin').some((d) => d.pile.length >= 4 && d.enRoche) },
    { id: 'roches', titre: 'Teste les cinq roches', consigne: 'Au poste « Les roches », observe chaque roche à la loupe et dépose une goutte d’acide. Trouve ensuite l’origine de chacune, puis enregistre.', aide: 'Les bulles montrent le calcaire. À la loupe, cherche des grains, des coquilles ou des cristaux.', fait: (s) => ROCHES.every((r) => ['loupe', 'acide'].every((t) => testsDe(s.montage, r.id).includes(t as 'loupe'))) && au(s, 'roches').some((d) => d.originesJustes) },
  ],
  questions: [
    { id: 'q1', question: 'Pourquoi l’argile se dépose-t-elle au large, loin des galets ?', type: 'choix', options: ['parce qu’elle est plus lourde', 'parce que ses particules très fines ne tombent que dans une eau presque immobile', 'parce qu’elle flotte'], correct: 1, explication: 'Un courant très faible suffit à garder l’argile dans l’eau. Elle ne se dépose que là où l’eau est très calme.' },
    { id: 'q2', question: 'Un sable a des grains ronds et mats. Qui les a transportés ?', type: 'choix', options: ['une rivière', 'les vagues', 'le vent'], correct: 2, explication: 'Poussés par le vent, les grains s’entrechoquent : ils deviennent ronds et leur surface se dépolit.' },
    { id: 'q3', question: 'Une couche de boue de 8 m ne mesure plus que 4 m après avoir été tassée. Quel pourcentage de son épaisseur a-t-elle perdu ?', type: 'nombre', unite: '%', tolerance: 0, attendu: () => 50, explication: '8 − 4 = 4 : elle a perdu 4 m sur 8, et 4 ÷ 8 = 0,5, soit 50 %. L’eau qui remplissait les vides a été chassée.' },
    { id: 'q4', question: 'De l’argile se dépose au rythme de 0,1 mm par an. Combien d’années faut-il pour une couche de 6 m ?', type: 'nombre', unite: 'ans', tolerance: 0, attendu: () => 60000, explication: '6 m font 6 000 mm, et 6 000 ÷ 0,1 = 60 000 : soixante mille ans.' },
    { id: 'q5', question: 'Quelle roche naît quand une eau salée s’évapore ?', type: 'choix', options: ['le grès', 'la craie', 'le sel gemme'], correct: 2, explication: 'L’eau part dans l’air, le sel dissous reste et forme des cristaux : c’est une origine chimique.' },
  ],
  conclusionAttendue: 'L’eau et le vent transportent les débris des roches. Les grains s’usent en chemin : l’eau les arrondit et les polit, le vent les arrondit et les dépolit. Quand l’eau ralentit, les galets se déposent d’abord, puis le sable, et l’argile en dernier, loin en mer. Les sédiments s’empilent en couches : la plus ancienne est en bas. Enfouis sous d’autres dépôts, ils se tassent, perdent leur eau, puis un ciment naturel soude leurs grains : ils deviennent des roches sédimentaires. Certaines sont faites de débris (grès, argile), d’autres de restes d’êtres vivants (calcaire coquillier, craie), d’autres de substances dissoutes (sel gemme).',
  defis: [
    {
      id: 'galets-embouchure',
      titre: 'Des galets jusqu’à la mer',
      enonce: 'Garde une pente de 1 %. Trouve le plus petit débit, à 10 m³/s près, qui amène les galets jusqu’à l’embouchure. Lâche les grains et enregistre.',
      reussi: (s) => (au(s, 'voyage').some((d) => d.lache && d.pente === 1 && d.depots.galets.zone === 'embouchure' && d.debit <= 280) ? { ok: true, message: 'Bravo : une crue rend l’eau plus rapide, et les galets voyagent plus loin.' } : { ok: false, message: 'À 100 m³/s, les galets s’arrêtent dans la rivière. Augmente le débit peu à peu, sans dépasser le nécessaire.' }),
    },
    {
      id: 'coupe-falaise',
      titre: 'Reconstituer la falaise',
      enonce: 'Une falaise montre, de la base au sommet : un conglomérat, un grès, une argile compacte, un calcaire coquillier et du sel gemme. Refais son histoire dans le bassin, enfouis-la pour obtenir ces roches, puis enregistre.',
      reussi: (s) => (au(s, 'bassin').some((d) => d.enRoche && d.pile.join() === COUPE.join()) ? { ok: true, message: 'Bravo : le courant s’est calmé, la mer s’est installée, puis elle s’est évaporée. La coupe raconte cette histoire.' } : { ok: false, message: 'La couche de la base s’est déposée la première. Quelle situation donne des galets ? Et as-tu enfoui la pile à 2 000 m au moins ?' }),
    },
    {
      id: 'grain-dune',
      titre: 'Un grain de dune en 150 km',
      enonce: 'Fabrique un grain rond-mat en 150 km au plus, puis enregistre.',
      reussi: (s) => (au(s, 'grains').some((d) => d.type === 'rond-mat' && d.km <= 150) ? { ok: true, message: 'Bravo : dans l’air, les chocs sont plus forts que dans l’eau. Le vent use les grains plus vite.' } : { ok: false, message: 'Mat ou luisant : qui dépolit les grains, l’eau ou le vent ?' }),
    },
  ],
  limites: [
    'Le paysage est très raccourci : il y a souvent des centaines de kilomètres entre la montagne et la mer.',
    'Chaque famille de grains s’arrête à une seule vitesse. En vrai, les dépôts se mélangent un peu.',
    'Les distances d’usure d’un grain sont des exemples : elles changent beaucoup avec sa taille et son trajet.',
    'La profondeur de 2 000 m est un repère choisi. Certains sédiments durcissent plus près de la surface, d’autres plus bas.',
    'L’argile compacte et le sel ne sont pas toujours soudés par un ciment : ils durcissent surtout en se tassant et en perdant leur eau.',
  ],
  pistesLibres: ['Que deviennent les dépôts quand la pente passe de 0,2 % à 5 % ?', 'Compare un grain après 200 km dans l’eau et après 200 km avec le vent.', 'Quelle couche perd le plus d’épaisseur quand on enfouit le bassin ? Pourquoi ?', 'Mets de la terre et de l’eau dans un bocal, agite, puis laisse reposer : dans quel ordre les grains tombent-ils ?', 'Observe à la loupe une pincée de sable de ton quartier sur un papier noir.'],
  exercicesComplementaires: [
    { titre: 'Les trois sachets de Fatou', enonce: 'Fatou a trois sachets de sable sans étiquette. Les grains du sachet A sont arrondis et brillants. Ceux du B ont des arêtes vives. Ceux du C sont ronds et mats. L’un vient d’une plage, l’autre d’une dune, le dernier du pied d’un rocher. Remets les étiquettes et justifie.', reponse: 'A vient de la plage : les vagues ont roulé et poli les grains. B vient du pied du rocher : les grains n’ont presque pas voyagé. C vient de la dune : le vent a entrechoqué les grains, qui sont devenus ronds et mats.' },
    { titre: 'La carrière d’Ibrahima', enonce: 'Dans une carrière, Ibrahima note du haut vers le bas : 3 m de calcaire coquillier, 5 m d’argile, 4 m de grès. Quelle est la couche la plus ancienne ? Quelle est l’épaisseur totale ? Raconte l’histoire du lieu.', reponse: 'La plus ancienne est le grès, en bas. L’épaisseur totale : 3 + 5 + 4 = 12 m. Un courant a d’abord apporté du sable. L’eau est ensuite devenue très calme et l’argile s’est déposée. Enfin, une mer chaude et claire a laissé des coquilles. Les dépôts enfouis sont devenus des roches.' },
  ],
  analyse: (s) => {
    const l = mesures(s);
    return {
      colonnes: ['n°', 'Poste', 'Réglage', 'Résultat'],
      lignes: s.mesures.map((m) => {
        const d = m.donnees;
        if (!d) return [String(m.n), ...Array(3).fill('—')];
        if (d.poste === 'voyage') return [String(m.n), 'rivière', `${fr(d.debit)} m³/s, pente ${fr(d.pente)} %`, d.lache ? GRAINS.map((g) => `${g.nom.toLowerCase()} : ${nomZone(d.depots[g.id].zone)}`).join(', ') : 'grains non lâchés'];
        if (d.poste === 'grains') return [String(m.n), 'grain', `${fr(d.km)} km ${d.agent === 'eau' ? 'dans l’eau' : 'avec le vent'}`, TYPES_GRAIN[d.type].nom.toLowerCase()];
        if (d.poste === 'bassin') return [String(m.n), 'bassin', `enfoui à ${fr(d.enfoui)} m`, d.pile.length ? `${d.pile.map((t) => (d.enRoche ? couche(t).roche : couche(t).depot)).join(', ')} (${fr(d.epaisseur)} m)` : 'vide'];
        return [String(m.n), 'roches', `${d.tests} test${d.tests > 1 ? 's' : ''}`, d.originesJustes ? 'cinq origines justes' : 'origines à compléter'];
      }),
      axes: { x: { nom: '', unite: '' }, y: { nom: '', unite: '' } },
      series: [],
      interpretation: (() => {
        const t: string[] = [];
        const v = l.filter((d) => d.poste === 'voyage' && d.lache).at(-1);
        if (v) t.push(`Avec ${fr(v.debit)} m³/s, les galets s’arrêtent dans la zone « ${nomZone(v.depots.galets.zone)} » et l’argile dans la zone « ${nomZone(v.depots.argile.zone)} » : plus un grain est fin, plus il va loin.`);
        const avant = l.filter((d) => d.poste === 'bassin' && d.enfoui === 0 && d.pile.length > 0).at(-1);
        const apres = avant && l.filter((d) => d.poste === 'bassin' && d.enRoche && d.pile.join() === avant.pile.join()).at(-1);
        if (avant && apres) t.push(`La pile mesurait ${fr(avant.epaisseur)} m, puis ${fr(apres.epaisseur)} m sous ${fr(apres.enfoui)} m d’autres dépôts : elle s’est tassée en perdant son eau.`);
        if (l.some((d) => d.originesJustes)) t.push(`Les cinq roches ont trois origines : ${ORIGINES.map((o) => o.nom).join(', ')}.`);
        return t;
      })(),
    };
  },
  montageInitial: () => sedimentsInitiaux(),
  boite: () => ({ ajoutables: [], restrictions: [] }),
};
