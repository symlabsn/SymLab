// Physique-chimie 3e, C3 : Propriétés chimiques des métaux usuels. Contenu original SymLab ; notions vérifiées dans
// le fascicule ADEM 3e, sans en reprendre les textes ni les exercices.
import { REDACTION, SANS_SIMULATION, references, sourcesAtelier } from './commun.js';

const C3 = {
  ref: 'pc-3e:C3',
  version: '0.1',
  redaction: REDACTION,
  objectifs: [
    'Distinguer l’aluminium, le zinc, le fer, le plomb et le cuivre par quelques propriétés simples.',
    'Décrire l’action de l’air humide sur les métaux et expliquer comment on les protège.',
    'Écrire l’équation-bilan de l’oxydation à chaud d’un métal et l’utiliser dans un calcul de masse.',
    'Prévoir l’action des acides chlorhydrique et sulfurique dilués sur un métal, identifier le dihydrogène et calculer son volume.',
  ],
  prerequis: ['Équation-bilan, ions (4e, C5).', 'Quantité de matière : n = m ÷ M (4e, C3).', 'Une solution acide contient des ions H⁺ (C2).'],
  cours: [
    {
      titre: '1. Cinq métaux de tous les jours',
      texte: `Le toit, la marmite, le fil électrique, la batterie de la voiture, la porte de la maison : ces objets ne sont pas faits du même métal.

| Métal | Symbole | Couleur | 1 cm³ pèse | Utilisation courante |
|---|---|---|---|---|
| Aluminium | Al | blanc argenté | 2,7 g | marmites, portes et fenêtres, canettes, câbles |
| Zinc | Zn | gris bleuté | 7,1 g | tôles et gouttières, protection du fer, piles |
| Fer | Fe | gris | 7,9 g | charpentes, portails, clous, ferraille du béton |
| Plomb | Pb | gris sombre | 11,3 g | batteries, plombs de pêche |
| Cuivre | Cu | rouge orangé | 8,9 g | fils électriques, tuyaux |

**Ce qu’ils ont en commun.** Ils brillent quand on les gratte, ils conduisent le courant électrique et la chaleur, on peut les étirer et les plier.

**Pour les distinguer** :
- la **couleur** : seul le cuivre est rouge orangé ;
- l’**aimant** : parmi ces cinq métaux, il n’attire que le fer ;
- la **masse volumique** : l’aluminium est très léger, le plomb très lourd ;
- la **dureté** : l’ongle raye le plomb.

L’**acier** est du fer qui contient un peu de carbone. La « tôle » des toits est souvent de l’acier recouvert de zinc.`,
    },
    {
      titre: '2. Les métaux à l’air humide',
      texte: `Une lame fraîchement décapée brille. Laissée dehors, elle se **ternit** : le métal réagit avec le dioxygène, l’eau et le dioxyde de carbone de l’air.

| Métal | Ce que l’on voit | Couche formée | Rôle de la couche |
|---|---|---|---|
| Fer | taches brun-rouge | **rouille** (oxyde de fer hydraté) | poreuse, **ne protège pas** |
| Aluminium | presque rien | **alumine** Al₂O₃, très mince | compacte, protège |
| Zinc | gris mat | oxyde et carbonate de zinc | compacte, protège |
| Cuivre | brun, puis vert | oxyde, puis **vert-de-gris** | compacte, protège |
| Plomb | gris mat | oxyde et carbonate de plomb | compacte, protège |

**La rouille.** Il faut à la fois du **dioxygène** et de l’**eau** pour faire rouiller le fer. Le sel accélère la réaction : près de la mer, à Dakar, à Saint-Louis ou à Joal, un portail de fer mal peint se perce en quelques années.

**Pourquoi des toits en zinc ?** La couche grise qui se forme arrête l’air et l’eau : le métal placé dessous ne s’use presque plus.

**Protéger le fer** : le peindre, le graisser, ou le couvrir de zinc. Le fer couvert de zinc est dit **galvanisé**.`,
    },
    {
      titre: '3. L’oxydation à chaud',
      texte: `Chauffe de la paille de fer, puis plonge-la dans un flacon de dioxygène : elle brûle en lançant des étincelles. Une **oxydation** est ici la réaction d’un métal avec le dioxygène. Elle donne un **oxyde**.

| Métal | Ce que l’on voit | Oxyde | Équation-bilan |
|---|---|---|---|
| Fer | étincelles, solide gris-noir | oxyde magnétique Fe₃O₄ | 3 Fe + 2 O₂ → Fe₃O₄ |
| Aluminium | lumière blanche éblouissante, poudre blanche | alumine Al₂O₃ | 4 Al + 3 O₂ → 2 Al₂O₃ |
| Zinc | flamme bleu-vert, fumée blanche | oxyde de zinc ZnO | 2 Zn + O₂ → 2 ZnO |
| Cuivre | pas de flamme, le métal noircit | oxyde de cuivre CuO | 2 Cu + O₂ → 2 CuO |
| Plomb | le métal fond, poudre jaune | oxyde de plomb PbO | 2 Pb + O₂ → 2 PbO |

**Dans l’air ou dans le dioxygène pur ?** Le produit est le même. Dans le dioxygène pur, la réaction est beaucoup plus vive, car l’air ne contient qu’un cinquième de dioxygène environ.

**Attention.** L’oxyde **magnétique** de fer Fe₃O₄, obtenu à chaud, n’est pas la rouille, qui se forme lentement à froid et en présence d’eau.`,
    },
    {
      titre: '4. La masse augmente',
      texte: `Pèse un métal avant et après son oxydation complète : le solide obtenu est **plus lourd**. La masse gagnée est celle du dioxygène fixé.

$$m(oxyde) = m(métal) + m(dioxygène)$$

**Exemple avec le fer.** L’équation 3 Fe + 2 O₂ → Fe₃O₄ se lit en moles, puis en masses :

| | 3 Fe | 2 O₂ | Fe₃O₄ |
|---|---|---|---|
| moles | 3 | 2 | 1 |
| masses | 3 × 56 = 168 g | 2 × 32 = 64 g | 232 g |

Vérification : 168 + 64 = 232. La masse se conserve.

**Combien de dioxygène pour 8,4 g de fer ?** On utilise la proportionnalité : 8,4 × 64 ÷ 168 = 3,2 g. On obtient 8,4 + 3,2 = 11,6 g d’oxyde magnétique.`,
    },
    {
      titre: '5. L’action des acides dilués',
      texte: `Dans cinq tubes, on place un morceau de chaque métal, puis on verse de l’**acide chlorhydrique dilué**.

| Métal | Ce que l’on voit | Bilan |
|---|---|---|
| Zinc | bulles tout de suite | Zn + 2 H⁺ → Zn²⁺ + H₂ |
| Aluminium | rien au début, puis des bulles nombreuses | 2 Al + 6 H⁺ → 2 Al³⁺ + 3 H₂ |
| Fer | bulles plus lentes | Fe + 2 H⁺ → Fe²⁺ + H₂ |
| Cuivre | rien | pas de réaction |
| Plomb | rien de visible | pratiquement pas de réaction |

**Interprétation.** Le métal disparaît : ses atomes deviennent des **ions** qui passent en solution. Les ions H⁺ de l’acide deviennent du **dihydrogène** H₂. Les ions Cl⁻ ne réagissent pas : ils sont spectateurs.

**Équation globale**, en ajoutant les ions Cl⁻ : Zn + 2 HCl → ZnCl₂ + H₂.

**Pourquoi l’aluminium attend-il ?** L’acide doit d’abord détruire la couche d’alumine qui protège le métal.

**L’acide sulfurique dilué** agit de la même façon : il attaque l’aluminium, le zinc et le fer, pas le cuivre ni le plomb. On peut donc le garder dans un pot en cuivre, mais pas dans un pot en fer ou en zinc.`,
    },
    {
      titre: '6. Reconnaître et mesurer le dihydrogène',
      texte: `**Le test.** On approche une flamme de l’ouverture du tube : on entend une petite **détonation**, un « aboiement ». Le dihydrogène a brûlé : 2 H₂ + O₂ → 2 H₂O.

**Le recueillir.** Le dihydrogène est très peu soluble dans l’eau. On le conduit sous une éprouvette pleine d’eau retournée dans une cuve : il chasse l’eau et on lit son volume.

**Le calculer.** À la température d’une salle, une mole de gaz occupe environ 24 L.

**Exemple.** On attaque 1,3 g de zinc (M = 65 g/mol) par un excès d’acide.
- Zinc : n vaut 1,3 ÷ 65 = 0,02 mol.
- Une mole de zinc donne une mole de H₂ : on obtient 0,02 mol de H₂.
- Volume : 0,02 × 24 = 0,48 L.
- Acide nécessaire : 2 × 0,02 = 0,04 mol de H⁺, soit 400 mL d’acide à 0,1 mol/L.

**Le réactif limitant.** S’il n’y a pas assez d’acide, la réaction s’arrête avant la disparition du métal : c’est alors l’acide qui fixe le volume de gaz.`,
    },
    {
      titre: '7. Métaux et sécurité',
      texte: `**Le dihydrogène explose.** Un mélange de dihydrogène et d’air explose à la moindre étincelle. Dans un entrepôt où un acide coule sur du zinc, du fer ou de l’aluminium, il ne faut ni flamme, ni cigarette, ni **allumer la lumière** : l’étincelle de l’interrupteur suffit. On ouvre les portes, on sort et on prévient les secours. Pour la même raison, on charge une batterie dans un lieu aéré.

**Le plomb est toxique.** Il s’accumule dans le corps et abîme le cerveau des enfants. On ne fond pas de batteries à la maison, on ne cuisine pas dans des marmites faites avec des métaux de récupération non contrôlés, et on se lave les mains après avoir touché du plomb.

**Dans la cuisine.** Le citron, le tamarin et le vinaigre sont acides : ils attaquent lentement l’aluminium. On prépare les sauces acides dans un plat en verre, en émail ou en inox, et on ne les garde pas dans une marmite en aluminium.

**Recycler.** Refondre de l’aluminium demande environ vingt fois moins d’énergie que le fabriquer à partir du minerai. Les canettes et la ferraille ont de la valeur : on les trie.`,
    },
    {
      titre: '8. Méthode et erreurs fréquentes',
      texte: `**Méthode pour un calcul de masse ou de volume** :
- écrire et équilibrer l’équation-bilan ;
- calculer la quantité de matière du réactif connu : n = m ÷ M ;
- utiliser les nombres de l’équation pour trouver la quantité cherchée ;
- revenir à une masse (m = n × M) ou à un volume de gaz (V = n × 24 L) ;
- vérifier l’unité et l’ordre de grandeur.

**Erreurs fréquentes** :
- oublier de vérifier les **charges** : dans 2 Al + 6 H⁺ → 2 Al³⁺ + 3 H₂, il y a 6 charges + de chaque côté ;
- confondre la rouille et l’oxyde magnétique Fe₃O₄ ;
- croire que tous les métaux rouillent : seul le fer rouille ;
- croire que l’aluminium ne s’oxyde pas : il s’oxyde tout de suite, et c’est sa couche d’alumine qui le protège ;
- écrire Fe³⁺ pour l’action de l’acide chlorhydrique dilué sur le fer : on obtient Fe²⁺.`,
    },
  ],
  essentiel: [
    { type: 'propriete', titre: 'À l’air humide', texte: 'La rouille est poreuse et ne protège pas le fer. Les couches formées sur l’aluminium, le zinc, le cuivre et le plomb sont compactes et protègent le métal.' },
    { type: 'definition', titre: 'Oxydation à chaud', texte: 'Un métal chauffé réagit avec le dioxygène et donne un oxyde : 3 Fe + 2 O₂ → Fe₃O₄ ; 4 Al + 3 O₂ → 2 Al₂O₃ ; 2 Zn + O₂ → 2 ZnO ; 2 Cu + O₂ → 2 CuO.' },
    { type: 'formule', titre: 'Conservation de la masse', texte: 'masse d’oxyde = masse de métal + masse de dioxygène fixé.' },
    { type: 'propriete', titre: 'Action des acides dilués', texte: 'Les acides chlorhydrique et sulfurique dilués attaquent l’aluminium, le zinc et le fer : il se forme des ions Al³⁺, Zn²⁺ ou Fe²⁺ et du dihydrogène. Ils n’attaquent pas le cuivre.' },
    { type: 'methode', titre: 'Reconnaître le dihydrogène', texte: 'On approche une flamme de l’ouverture d’un petit tube : le dihydrogène brûle avec une petite détonation.' },
  ],
  visualisations: [
    { widget: 'labo-3e', titre: 'Un métal devant le dioxygène ou un acide', consigne: 'Choisis un métal et un réactif : prévois ce qui se passe, puis lis l’équation-bilan et compte les atomes.', props: { mode: 'metaux' } },
    { widget: 'labo-3e', titre: 'Du métal au volume de gaz', consigne: 'Change le métal, sa masse et la quantité d’acide. Quel réactif s’épuise le premier ? Quel volume de dihydrogène obtient-on ?', props: { mode: 'dihydrogene' } },
  ],
  exemples: [
    {
      titre: 'Identifier un métal',
      enonce: 'Un bloc gris de 50 cm³ a une masse de 135 g. L’aimant ne l’attire pas. L’acide chlorhydrique dilué fait apparaître des bulles après quelques minutes. Quel est ce métal ?',
      etapes: ['Masse d’un centimètre cube : 135 ÷ 50 = 2,7 g.', 'C’est la valeur de l’aluminium. Il n’est pas attiré par l’aimant : ce n’est pas du fer.', 'Le retard des bulles s’explique par la couche d’alumine.'],
      reponse: 'Le bloc est en aluminium.',
    },
    {
      titre: 'Brûler de l’aluminium',
      enonce: 'On brûle complètement 2,7 g d’aluminium. Calcule la masse d’alumine obtenue. M(Al) = 27 g/mol, M(O) = 16 g/mol.',
      etapes: ['Équation : 4 Al + 3 O₂ → 2 Al₂O₃.', 'Aluminium : n vaut 2,7 ÷ 27 = 0,1 mol.', '4 moles de Al donnent 2 moles de Al₂O₃ : on obtient 0,1 ÷ 2 = 0,05 mol d’alumine.', 'M(Al₂O₃) vaut 2 × 27 + 3 × 16 = 102 g/mol, donc la masse vaut 0,05 × 102 = 5,1 g.'],
      reponse: 'On obtient 5,1 g d’alumine ; 2,4 g de dioxygène ont été fixés.',
    },
    {
      titre: 'Du fer dans l’acide',
      enonce: 'On fait réagir 2,8 g de fer (M = 56 g/mol) avec un excès d’acide chlorhydrique. Calcule le volume de dihydrogène obtenu (24 L/mol).',
      etapes: ['Équation : Fe + 2 H⁺ → Fe²⁺ + H₂.', 'Fer : n vaut 2,8 ÷ 56 = 0,05 mol.', 'Une mole de fer donne une mole de H₂ : 0,05 mol de H₂.', 'Volume : 0,05 × 24 = 1,2 L.'],
      reponse: 'On obtient 1,2 L de dihydrogène.',
    },
  ],
  exercices: [
    { niveau: 1, enonce: 'Parmi ces métaux, lequel est attiré par un aimant ?', reponse: { type: 'choix', options: ['le cuivre', 'l’aluminium', 'le fer', 'le zinc'], correct: 2 }, corrige: ['Parmi les cinq métaux usuels étudiés, seul le fer est attiré.'] },
    { niveau: 1, enonce: 'Comment s’appelle la couche compacte qui protège l’aluminium ?', reponse: { type: 'texte', attendu: ['alumine', 'l’alumine', 'oxyde d’aluminium', 'Al2O3', 'Al₂O₃'] }, corrige: ['C’est l’alumine, ou oxyde d’aluminium Al₂O₃.'] },
    { niveau: 1, enonce: 'Équilibre l’équation : a Zn + O₂ → 2 ZnO. Quelle est la valeur de a ?', reponse: { type: 'nombre', valeur: 2 }, corrige: ['À droite, il y a 2 atomes de zinc : il en faut 2 à gauche.', '2 Zn + O₂ → 2 ZnO.'] },
    { niveau: 1, enonce: 'On verse de l’acide chlorhydrique dilué sur des tournures de cuivre. Que se passe-t-il ?', reponse: { type: 'choix', options: ['Du dihydrogène se dégage.', 'Du dioxyde de carbone se dégage.', 'Il ne se passe rien.'], correct: 2 }, corrige: ['L’acide chlorhydrique dilué n’attaque pas le cuivre.'] },
    { niveau: 2, enonce: 'On brûle complètement 12,7 g de cuivre dans le dioxygène : 2 Cu + O₂ → 2 CuO. Quelle masse de dioxygène est fixée, en g ? M(Cu) = 63,5 g/mol, M(O) = 16 g/mol.', reponse: { type: 'nombre', valeur: 3.2 }, indice: '2 moles de cuivre fixent 1 mole de O₂.', corrige: ['Cuivre : 12,7 ÷ 63,5 = 0,2 mol.', 'Dioxygène : 0,2 ÷ 2 = 0,1 mol.', 'Masse : 0,1 × 32 = 3,2 g.'] },
    { niveau: 2, enonce: 'Combien d’ions H⁺ faut-il pour attaquer 2 atomes d’aluminium ?', reponse: { type: 'nombre', valeur: 6 }, corrige: ['Chaque atome Al devient un ion Al³⁺ : il apporte 3 électrons.', '2 × 3 = 6 électrons, donc 6 ions H⁺ et 3 molécules H₂.'] },
    { niveau: 2, enonce: 'On attaque 2,6 g de zinc (M = 65 g/mol) par un excès d’acide chlorhydrique. Quel volume de dihydrogène recueille-t-on, en L (24 L/mol) ?', reponse: { type: 'nombre', valeur: 0.96 }, corrige: ['Zinc : 2,6 ÷ 65 = 0,04 mol, donc 0,04 mol de H₂.', 'Volume : 0,04 × 24 = 0,96 L.'] },
    { niveau: 2, enonce: 'Un artisan doit choisir des vis pour une clôture à Joal, au bord de la mer. Quel choix est le plus durable ?', reponse: { type: 'choix', options: ['des vis en fer nu', 'des vis en fer peint au feutre', 'des vis en acier galvanisé'], correct: 2 }, corrige: ['Le zinc de l’acier galvanisé forme une couche compacte et empêche l’air salé d’atteindre le fer.'] },
    { niveau: 3, enonce: 'On veut préparer 0,6 L de dihydrogène (24 L/mol) avec de l’aluminium (M = 27 g/mol) et un excès d’acide. Quelle masse d’aluminium faut-il, en g ?', reponse: { type: 'nombre', valeur: 0.45 }, indice: '2 moles de Al donnent 3 moles de H₂.', corrige: ['Dihydrogène : 0,6 ÷ 24 = 0,025 mol.', 'Aluminium : 0,025 × 2 ÷ 3 mole, puis on multiplie par 27.', 'Masse : 0,025 × 2 × 27 ÷ 3 = 0,45 g.'] },
    { niveau: 3, enonce: 'On verse 50 mL d’acide chlorhydrique à 0,2 mol/L sur 0,65 g de zinc (M = 65 g/mol). Quel volume de dihydrogène obtient-on, en mL (24 L/mol) ?', reponse: { type: 'nombre', valeur: 120 }, indice: 'Compare les quantités : quel réactif manque ?', corrige: ['Zinc : 0,65 ÷ 65 = 0,01 mol. Il faudrait 0,02 mol de H⁺.', 'H⁺ apporté : 0,2 × 0,05 = 0,01 mol : c’est l’acide qui manque.', 'Dihydrogène : 0,01 ÷ 2 = 0,005 mol, et 0,005 × 24 = 0,12 L, soit 120 mL.'] },
    { niveau: 3, enonce: 'Un mélange de poudres de cuivre et de fer pèse 5 g. On ajoute un excès d’acide chlorhydrique : on recueille 1,2 L de dihydrogène (24 L/mol). Quel est le pourcentage en masse de cuivre ? M(Fe) = 56 g/mol.', reponse: { type: 'nombre', valeur: 44 }, indice: 'Seul le fer réagit.', corrige: ['Dihydrogène : 1,2 ÷ 24 = 0,05 mol, donc 0,05 mol de fer.', 'Masse de fer : 0,05 × 56 = 2,8 g.', 'Masse de cuivre : 5 − 2,8 = 2,2 g.', 'Pourcentage : 2,2 ÷ 5 × 100 = 44 %.'] },
    { niveau: 3, enonce: 'La nuit, un gardien sent une odeur piquante dans un entrepôt où des bidons d’acide chlorhydrique sont rangés près de tôles de zinc et de barres de fer. Une flaque d’acide touche les métaux. Explique le danger, dis ce qu’il ne doit pas faire et propose un meilleur rangement.', reponse: { type: 'libre' }, corrige: ['L’acide attaque le zinc et le fer : il se dégage du dihydrogène, qui forme avec l’air un mélange explosif.', 'Il ne doit ni allumer la lumière, ni utiliser de flamme : une étincelle suffit. Il sort, laisse les portes ouvertes et prévient les secours.', 'Il faut ranger les acides loin des métaux, dans un local aéré, dans des récipients en plastique ou en verre posés sur un bac.'] },
  ],
  questions: [
    { question: 'Pourquoi peint-on un portail en fer alors qu’on laisse nue une fenêtre en aluminium ?', reponse: 'La rouille est poreuse : l’air humide continue d’attaquer le fer, il faut l’isoler avec une peinture. L’aluminium fabrique lui-même une couche compacte d’alumine qui le protège.' },
    { question: 'Pourquoi un clou rouillé est-il plus lourd que le clou neuf ?', reponse: 'Le fer a fixé du dioxygène et de l’eau : leur masse s’ajoute à celle du fer.' },
    { question: 'Comment montrer que le gaz qui se dégage d’un tube est du dihydrogène ?', reponse: 'On approche une flamme de l’ouverture du tube : on entend une petite détonation.' },
    { question: 'Pourquoi peut-on conserver de l’acide sulfurique dilué dans un récipient en cuivre ?', reponse: 'L’acide sulfurique dilué n’attaque pas le cuivre. Il attaquerait un récipient en fer, en zinc ou en aluminium.' },
  ],
  activite: {
    type: 'tp',
    titre: 'TP : cinq métaux à l’épreuve',
    objectif: 'Comparer cinq métaux à l’air, dans la flamme et dans un acide dilué, puis mesurer un volume de dihydrogène.',
    consignes: ['Dans l’atelier 3D, laisse les lames dehors, sur la côte puis à l’intérieur du pays.', 'Brûle 3 g de fer dans le dioxygène pur : suis la masse sur la balance.', 'Verse l’acide dans les cinq tubes et présente une allumette à ceux qui font des bulles.', 'Mesure le volume de gaz donné par 0,65 g de zinc.'],
    questions: [
      { question: 'Quelle masse de dioxygène 4,2 g de fer fixent-ils ?', reponse: '4,2 × 64 ÷ 168 = 1,6 g.' },
      { question: 'Pourquoi l’aluminium réagit-il avec un retard dans l’acide ?', reponse: 'L’acide doit d’abord détruire la couche d’alumine qui recouvre le métal.' },
    ],
  },
  simulation: null,
  sansSimulation: SANS_SIMULATION,
  fiche: {
    type: 'tp',
    titre: 'Fiche de TP : l’action d’un acide dilué sur les métaux',
    duree: '1 h',
    objectifs: ['Observer l’action de l’acide chlorhydrique dilué sur cinq métaux.', 'Identifier le dihydrogène.', 'Écrire les équations-bilans.'],
    prerequis: ['Les ions H⁺ des solutions acides.', 'Équilibrer une équation-bilan.'],
    problematique: 'Tous les métaux sont-ils attaqués par un acide dilué ?',
    hypotheses: ['Oui, tous de la même façon.', 'Non, certains résistent.'],
    materiel: {
      virtuel: ['Cinq tubes avec un ruban de chaque métal', 'Acides chlorhydrique et sulfurique dilués, jus de citron', 'Allumette', 'Cuve à eau et éprouvette retournée'],
      reel: ['Cinq tubes à essai et un portoir', 'Grenaille de zinc, clous en fer, papier d’aluminium, fil de cuivre', 'Acide chlorhydrique dilué, versé par le professeur', 'Allumettes', 'Lunettes et gants'],
    },
    securite: ['Lunettes et gants obligatoires.', 'Une seule flamme, tenue par le professeur, sur un petit tube.', 'Salle aérée : le dihydrogène est explosif.', 'Le plomb se manipule avec des gants ; on peut s’en passer.'],
    protocole: [
      'Place un morceau de chaque métal dans un tube et note le nom sur une étiquette.',
      'Verse 3 mL d’acide chlorhydrique dilué dans chaque tube.',
      'Observe pendant 10 minutes : bulles, chaleur, couleur de la solution.',
      'Bouche un tube qui réagit avec le pouce ganté, puis approche une flamme de l’ouverture.',
      'Écris l’équation-bilan pour chaque métal attaqué.',
    ],
    tableau: {
      titre: 'Action de l’acide chlorhydrique dilué',
      colonnes: [{ nom: 'Métal' }, { nom: 'Observation' }, { nom: 'Test à la flamme' }, { nom: 'Ion formé' }],
      lignes: [['Aluminium', '', '', ''], ['Zinc', '', '', ''], ['Fer', '', '', ''], ['Plomb', '', '', ''], ['Cuivre', '', '', '']],
      attendu: ['Aluminium : bulles après un retard, détonation, Al³⁺.', 'Zinc : bulles tout de suite, détonation, Zn²⁺.', 'Fer : bulles lentes, détonation, Fe²⁺ ; la solution devient vert pâle.', 'Plomb et cuivre : aucune bulle, rien à la flamme.'],
    },
    observations: ['Classe les métaux attaqués du plus rapide au plus lent.', 'Touche le tube du zinc : la réaction dégage-t-elle de la chaleur ?'],
    questions: [
      { question: 'Quels métaux ne sont pas attaqués ?', reponse: 'Le cuivre, et pratiquement le plomb.' },
      { question: 'Quel gaz se dégage ? Comment le sais-tu ?', reponse: 'Du dihydrogène : il brûle avec une petite détonation.' },
      { question: 'Équilibre : Al + H⁺ → Al³⁺ + H₂.', reponse: '2 Al + 6 H⁺ → 2 Al³⁺ + 3 H₂.' },
    ],
    conclusion: 'L’acide chlorhydrique dilué attaque l’aluminium, le zinc et le fer : le métal donne des ions et il se dégage du dihydrogène. Il n’attaque pas le cuivre.',
    criteres: ['Un seul métal par tube, étiqueté.', 'Mêmes quantités d’acide dans tous les tubes.', 'Observations notées avant l’interprétation.', 'Équations équilibrées en atomes et en charges.'],
    sources: sourcesAtelier('Propriétés chimiques des métaux usuels', 'Cinq métaux à l’épreuve', 'metaux-usuels'),
  },
  quiz: [
    { question: 'Quel métal rouille ?', options: ['l’aluminium', 'le cuivre', 'le fer', 'le zinc'], correct: 2, explication: 'La rouille est un oxyde de fer hydraté.' },
    { question: 'Que donne l’aluminium brûlé dans le dioxygène ?', options: ['Al₂O₃', 'Fe₃O₄', 'AlCl₃', 'ZnO'], correct: 0, explication: '4 Al + 3 O₂ → 2 Al₂O₃.' },
    { question: 'Quel métal n’est pas attaqué par l’acide chlorhydrique dilué ?', options: ['le zinc', 'le fer', 'l’aluminium', 'le cuivre'], correct: 3, explication: 'On ne voit aucune bulle dans le tube du cuivre.' },
    { question: 'Pendant l’oxydation complète d’un métal, la masse du solide…', options: ['diminue', 'augmente', 'ne change pas', 'devient nulle'], correct: 1, explication: 'Le métal fixe du dioxygène, dont la masse s’ajoute.' },
    { question: 'Le dihydrogène se reconnaît parce qu’il…', options: ['trouble l’eau de chaux', 'rallume une braise', 'détone à la flamme', 'bleuit le BBT'], correct: 2, explication: 'Il brûle avec une petite détonation : 2 H₂ + O₂ → 2 H₂O.' },
  ],
  references: references('Propriétés chimiques des métaux usuels'),
};

export default C3;
