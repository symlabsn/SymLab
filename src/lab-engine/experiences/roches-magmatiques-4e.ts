/**
 * SVT 4e, leçon L12 « La formation des roches magmatiques ». Atelier : soufre fondu, échantillons,
 * lames minces, magma qui refroidit, granite altéré. Contenu original SymLab.
 */
import { atelier4e, defi, donnees, fr, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { DUREE_MAGMA, DUREE_SOUFRE, ECHANTILLONS, LAMES_TP, magmaDepart, type Magma } from '../models/magma/modele';
import { aiguillesDites, moteurMagma, type MesureMagma } from '../models/magma/moteur';

type S = { montage: Magma; mesures: { n: number; donnees: MesureMagma }[]; vus: string[] };
const releve = (s: S, f: (d: MesureMagma) => boolean) => donnees(s).some(f);
const refroidi = (d: MesureMagma) => d.poste === 'magma' && d.avance >= DUREE_MAGMA;

export const rochesMagmatiques4e = atelier4e({
  id: 'roches-magmatiques-4e',
  moteur: moteurMagma,
  dossier: 'magma',
  chapitre: 'svt-4e:L12',
  titre: 'Pourquoi le granite a-t-il de gros grains ?',
  duree: 60,
  problematique: 'Le granite, le basalte et l’obsidienne viennent tous d’un magma. Pourquoi se ressemblent-ils si peu ?',
  objectifs: ['Relier la vitesse de refroidissement et la taille des cristaux.', 'Décrire la structure d’une roche à l’œil nu et à la loupe.', 'Reconnaître les textures grenue, microlitique et vitreuse au microscope.', 'Expliquer où et comment se forment les roches plutoniques et volcaniques.', 'Décrire l’altération du granite.'],
  competences: ['Expérimenter en changeant un seul facteur', 'Observer à la loupe et au microscope', 'Relier un modèle à la réalité'],
  prerequis: ['Le magma, la lave et la chambre magmatique (leçon 11).', 'Fusion et solidification.'],
  materiel: [
    ['plaque-soufre', 'Soufre fondu, à verser dans trois milieux.'],
    ['loupe-soufre', 'Montre les cristaux de soufre qui grandissent.'],
    ['echantillons-roches', 'Huit roches et trois bacs.'],
    ['loupe-roches', 'Agrandit la surface de la roche choisie.'],
    ['microscope-polarisant', 'Filtres polarisants et platine tournante.'],
    ['vue-lame', 'Champ vu dans l’oculaire.'],
    ['coupe-croute', 'Chambre magmatique, volcan et mer.'],
    ['loupe-magma', 'Suit la même goutte de magma.'],
    ['bloc-granite', 'Cinq blocs de granite soumis à l’eau.'],
    ['tamis-arene', 'Sépare les grains de quartz et l’argile.'],
  ],
  securite: ['Le soufre fondu brûle et ses vapeurs irritent : en vrai, seul l’enseignant le chauffe, sous une hotte, loin de toute flamme.', 'Porte des lunettes quand on casse une roche au marteau.', 'Un éclat d’obsidienne coupe comme du verre.', 'Ne marche jamais seul dans une carrière.'],
  hypothese: ['Les cristaux d’une roche sont grands quand le magma…', ['refroidit très vite', 'refroidit très lentement', 'est de couleur claire']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les dix éléments.', 'Boîte à matériel ou scène.', vuTout('plaque-soufre', 'loupe-soufre', 'echantillons-roches', 'loupe-roches', 'microscope-polarisant', 'vue-lame', 'coupe-croute', 'loupe-magma', 'bloc-granite', 'tamis-arene')],
    ['soufre', 'Refroidis le soufre de trois façons', 'Verse-le dans l’eau glacée, à l’air, puis dans l’étuve. Enregistre à la fin.', 'Regarde la loupe et la courbe.', (s) => releve(s, (d) => d.essais.length === 3)],
    ['echantillons', 'Range huit roches', 'Observe chaque roche à la loupe et choisis son bac. Enregistre.', 'Vois-tu tous les grains, quelques-uns ou aucun ?', (s) => releve(s, (d) => d.bienRanges === ECHANTILLONS.length)],
    ['mineraux', 'Trouve trois minéraux du granite', 'Sur la lame de granite, croise les filtres et touche des cristaux. Enregistre.', 'Le mica est brun, le feldspath rayé, le quartz sans fente.', (s) => releve(s, (d) => d.mineraux.length === 3 && d.vuPolarise.includes('granite'))],
    ['textures', 'Nomme la texture de quatre lames', 'Granite, basalte, gabbro, obsidienne : croise les filtres, puis choisis. Enregistre.', 'Le verre reste noir entre les filtres croisés.', (s) => releve(s, (d) => d.bonnesTextures === LAMES_TP.length)],
    ['magma', 'Fabrique les trois textures', 'Change le séjour et la sortie du magma pour obtenir les trois textures. Enregistre chaque résultat.', 'En profondeur, à l’air, dans l’eau.', (s) => ['grenue', 'microlitique', 'vitreuse'].every((t) => releve(s, (d) => refroidi(d) && d.texture === t))],
    ['alteration', 'Altère le granite', 'Laisse agir l’eau au moins 150 000 ans, lave l’arène et enregistre.', 'Compare le quartz et le feldspath.', (s) => releve(s, (d) => d.poste === 'alteration' && d.ans >= 150000 && d.lave)],
  ],
  questions: [
    qChoix('q1', 'Dans quel cas les cristaux de soufre sont-ils les plus grands ?', ['dans l’eau glacée', 'à l’air', 'dans l’étuve'], 2, 'L’étuve ralentit le refroidissement.'),
    qChoix('q2', 'Une roche dont tous les cristaux se touchent a une texture…', ['grenue', 'microlitique', 'vitreuse'], 0, 'C’est le cas du granite et du gabbro.'),
    qChoix('q3', 'Les grands cristaux d’un basalte se sont formés…', ['dans la coulée', 'dans la chambre magmatique', 'dans la mer'], 1, 'Ils ont eu le temps de grandir avant la sortie de la lave.'),
    qChoix('q4', 'Le verre volcanique se forme quand le magma refroidit…', ['très lentement', 'en deux temps', 'brutalement'], 2, 'Les cristaux n’ont pas le temps de naître.'),
    qNombre('q5', 'Un cristal grandit d’environ 3 mm en 1 000 ans. Combien d’années pour 12 mm, à la même vitesse ?', 4000, 'ans', '12 ÷ 3 = 4 et 4 × 1 000 = 4 000.'),
    qChoix('q6', 'Quel minéral du granite reste dans l’arène sans se transformer ?', ['le feldspath', 'le mica', 'le quartz'], 2, 'Les feldspaths et les micas donnent de l’argile.'),
  ],
  conclusion: 'Une roche magmatique vient du refroidissement d’un magma. Quand le magma refroidit lentement en profondeur, tous les cristaux ont le temps de grandir et se touchent : la texture est grenue. C’est une roche plutonique, comme le granite (claire) ou le gabbro (sombre). Quand le magma séjourne dans la chambre puis sort, il refroidit en deux temps : de grands cristaux naissent en profondeur, puis de minuscules baguettes, les microlites, et du verre se forment en surface. La texture est microlitique : c’est une roche volcanique, comme le basalte. Quand la lave refroidit d’un coup, elle devient du verre : texture vitreuse, comme l’obsidienne. À la surface, l’eau altère le granite. Les feldspaths et les micas donnent de l’argile, le quartz reste : le tout forme l’arène granitique, que l’eau emporte peu à peu.',
  defis: [
    defi<S>('soufre', 'Des aiguilles sur mesure', 'Règle l’étuve pour obtenir des aiguilles de soufre entre 4 et 6 mm, va jusqu’au bout et enregistre.', (s) => releve(s, (d) => d.poste === 'soufre' && d.milieu === 'etuve' && d.secondes >= DUREE_SOUFRE && d.aiguilles >= 4 && d.aiguilles <= 6), 'Bravo : une étuve moins chaude refroidit plus vite, les aiguilles sont plus courtes.', 'À 90 °C elles sont trop longues, à 60 °C trop courtes.'),
    defi<S>('mystere', 'La lame mystère', 'Donne la texture de la lame mystère après l’avoir vue entre les filtres croisés, puis enregistre.', (s) => releve(s, (d) => d.textures.andesite === 'microlitique' && d.vuPolarise.includes('andesite')), 'Bravo : de grands feldspaths dans une pâte de microlites et de verre. C’est une andésite, roche volcanique.', 'Croise les filtres : y a-t-il du noir entre les baguettes ?'),
    defi<S>('six', 'Six roches, deux magmas', 'Obtiens les six roches possibles avec les deux magmas et enregistre la dernière.', (s) => releve(s, (d) => d.obtenues.length === 6), 'Bravo : granite, rhyolite, obsidienne, gabbro, basalte et verre basaltique.', 'Trois refroidissements pour chaque magma.'),
  ],
  limites: ['Le soufre n’est pas un magma : il montre seulement l’effet de la vitesse de refroidissement.', 'Les lames minces sont dessinées par calcul, avec des couleurs simplifiées.', 'Les tailles et les durées de cristallisation sont des ordres de grandeur.', 'Une vraie roche dépend aussi de l’eau et des gaz du magma.', 'L’altération est accélérée et sa durée varie beaucoup selon le climat.'],
  pistes: ['Observe les graviers d’un chantier : vois-tu des grains ?', 'Le basalte de Diack, près de Thiès, sert à construire des routes : pourquoi cette roche ?', 'Refais l’expérience en classe avec de la vanilline, plus sûre que le soufre, sous la conduite de l’enseignant.', 'Cherche d’où vient le sable de quartz d’une plage.'],
  exercices: [
    ['Trois fiches', 'Fiche A : cristaux de 5 mm, tous serrés. Fiche B : pâte noire avec quelques cristaux verts. Fiche C : roche noire, lisse, coupante. Donne la texture et le lieu de refroidissement de chaque roche.', 'A : grenue, en profondeur. B : microlitique, chambre puis surface. C : vitreuse, refroidissement brutal en surface.'],
    ['Le bon ordre', 'Range : la lave s’étale et fige ; de grands cristaux naissent dans la chambre ; le magma monte ; des microlites apparaissent.', 'De grands cristaux naissent dans la chambre, le magma monte, la lave s’étale et fige, avec l’apparition des microlites.'],
    ['L’arène', 'Un kilogramme de granite contient 30 % de quartz. Quelle masse de quartz reste après une altération complète ?', '1 000 × 0,30 = 300. Il reste 300 g de quartz.'],
  ],
  analyse: (s) => {
    const notes: string[] = [];
    for (const d of donnees(s).filter(refroidi).slice(-3)) notes.push(`${d.nomRoche} : texture ${d.texture}, cristaux nés en profondeur : ${d.phenocristaux ? `${fr(d.phenocristaux, 1)} mm` : 'aucun'}.`);
    const f = donnees(s).filter((d) => d.poste === 'soufre' && d.secondes >= DUREE_SOUFRE).slice(-1)[0];
    if (f) notes.push(`Dernier essai de soufre : ${aiguillesDites(f.aiguilles)}.`);
    return tableau(['n°', 'Situation', 'Résultat'], s.mesures.map(({ n, donnees: x }) => [n, x.texte, x.valeur]), notes);
  },
  montage: (_m, d) => (d === 'mystere' ? magmaDepart({ poste: 'lames', lame: 'andesite' }) : d === 'six' ? magmaDepart({ poste: 'magma' }) : d ? magmaDepart({ milieu: 'etuve' }) : magmaDepart()),
});
