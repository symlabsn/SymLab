// Exercices de SVT des sujets blancs n° 1 à 4 du BFEM.
// Format d'un sujet : maîtrise des connaissances (5 points), deux exercices de compétences
// méthodologiques (14 points), expression et présentation (1 point, ajouté par la page).
import { bfem, choix, md, nombre, ouverte } from './commun.js';
import { figure, graphe, schema } from './figures.js';

const ex = bfem('svt');
const connaissances = (n, refs, questions) => ex(`connaissances-${n}`, `Maîtrise des connaissances (série ${n})`, refs, { niveau: 2, duree: 20,
  statement: md`**Questions 1 :** une seule réponse est juste. **Questions 2 :** réponds par vrai ou faux. Écris tes réponses sur ta copie.`, questions });
const vf = (id, texte, vrai, solution) => choix(id, 0.25, texte, ['Vrai', 'Faux'], vrai ? 0 : 1, solution);

// Coupe géologique : couches A, B, C, faille F, filon V, surface d'érosion, couche D.
const coupe = (() => {
  const xf = (y) => Math.round((250 + ((y - 90) * 40) / 170) * 10) / 10;
  const gauche = (h, b) => [[20, h], [xf(h), h], [xf(b), b], [20, b]];
  const droite = (h, b) => [[xf(h), h], [440, h], [440, b], [xf(b), b]];
  return figure('Coupe géologique : trois couches A, B, C empilées, cassées et décalées par une faille F ; un filon V traverse les couches et la faille ; une surface d’érosion est recouverte par une couche horizontale D', 460, 290, [
    ['z', [[20, 50], [440, 50], [440, 90], [20, 90]], 'zone-b'],
    ['z', gauche(90, 130), 'zone-a'], ['z', droite(90, 165), 'zone-a'],
    ['z', gauche(130, 185), 'zone-c'], ['z', droite(165, 220), 'zone-c'],
    ['z', gauche(185, 260), 'plein-gris'], ['z', droite(220, 260), 'plein-gris'],
    ['z', [[60, 260], [95, 260], [425, 90], [390, 90]], 'zone-d'],
    ['l', 250, 90, xf(133), 133, 'trait'], ['l', xf(168), 168, 290, 260, 'trait'], ['l', 20, 90, 440, 90, 'trait'],
    ['t', 230, 75, 'D', 'middle', 'fort'], ['t', 100, 115, 'C', 'middle', 'fort'], ['t', 300, 120, 'C', 'middle', 'fort'], ['t', 100, 162, 'B', 'middle', 'fort'], ['t', 410, 197, 'B', 'middle', 'fort'],
    ['t', 40, 225, 'A', 'middle', 'fort'], ['t', 410, 245, 'A', 'middle', 'fort'], ['t', 188, 208, 'V', 'middle', 'fort'], ['t', 298, 276, 'F', 'middle', 'fort'],
  ], 'A : grès. B : argile. C : calcaire à ammonites. D : calcaire à nummulites. F : faille. V : filon de basalte.');
})();

const anticorps = graphe('Taux d’anticorps contre la toxine du tétanos en fonction du temps : petite réponse après la première injection, grande réponse après le rappel du 60e jour', {
  x: { min: 0, max: 140, pas: 20, nom: 'temps (jours)' }, y: { min: 0, max: 100, pas: 20, nom: 'anticorps (unités arbitraires)' }, h: 300,
  series: [{ pts: [[0, 0], [8, 0], [12, 4], [16, 14], [20, 20], [26, 16], [34, 9], [45, 4], [60, 2], [63, 2], [66, 30], [69, 65], [74, 90], [85, 85], [100, 74], [120, 62], [140, 54]], style: 'a' }],
  reperes: [{ y: 10, nom: 'seuil de protection' }, { x: 60, nom: 'rappel' }],
  legende: 'Injection du vaccin contre le tétanos au jour 0, puis rappel au jour 60.',
});

const cardiaque = graphe('Rythme cardiaque d’Awa : 70 battements par minute au repos, montée jusqu’à 160 pendant la course, retour à 70 cinq minutes après l’arrêt', {
  x: { min: 0, max: 14, pas: 1, nom: 'temps (min)' }, y: { min: 40, max: 180, pas: 20, nom: 'battements par minute' }, h: 280,
  series: [{ pts: [[0, 70], [3, 70], [4, 120], [5, 145], [6, 160], [8, 160], [9, 120], [10, 98], [11, 85], [12, 76], [13, 70], [14, 70]], style: 'b' }],
  legende: 'Document 1 : le rythme cardiaque d’Awa. Elle court de la 3ᵉ à la 8ᵉ minute.',
});

export const BFEM_SVT_SUJETS = [
  // ---------- Sujet n° 1 ----------
  connaissances(1, ['L1', 'L2', 'L7', 'L12'], [
    choix('1a', 0.5, md`Dans un réflexe, le message nerveux passe dans l’ordre par :`, ['nerf moteur, moelle épinière, nerf sensitif', 'nerf sensitif, moelle épinière, nerf moteur', 'nerf sensitif, muscle, moelle épinière'], 1,
      md`Le récepteur (la peau) envoie le message par le **nerf sensitif** à la **moelle épinière**, qui commande le muscle par le **nerf moteur**.`),
    choix('1b', 0.5, md`Dans un œil normal, l’image des objets se forme sur :`, ['la rétine', 'la cornée', 'l’iris'], 0,
      md`La **rétine** porte les cellules sensibles à la lumière. La cornée et le cristallin font converger la lumière ; l’iris règle son passage.`),
    choix('1c', 0.5, md`Les anticorps sont fabriqués par :`, ['les globules rouges', 'les polynucléaires', 'les lymphocytes B'], 2,
      md`Les **lymphocytes B** fabriquent les anticorps après un contact avec l’antigène.`),
    choix('1d', 0.5, md`Une dorsale océanique est une zone où deux plaques :`, ['se rapprochent', 's’écartent', 'glissent l’une contre l’autre sans s’écarter'], 1,
      md`À la dorsale, les plaques **s’écartent** et du basalte neuf se forme : c’est l’accrétion.`),
    vf('2a', md`Un réflexe est un acte volontaire.`, false, md`Un réflexe est involontaire, rapide et toujours le même pour un même stimulus.`),
    vf('2b', md`Pour regarder un objet proche, le cristallin devient plus bombé.`, true, md`C’est l’accommodation : l’image reste nette sur la rétine.`),
    vf('2c', md`La phagocytose est une défense non spécifique.`, true, md`Les phagocytes mangent toutes sortes de microbes.`),
    vf('2d', md`Une limite de plaque est toujours un bord de continent.`, false, md`La plaque africaine porte aussi la moitié est de l’Atlantique Sud.`),
    ouverte('3', 1, md`Définis : stimulus ; antigène.`,
      md`**Stimulus** : changement de l’environnement capable d’exciter un récepteur (chaleur, lumière, piqûre).

**Antigène** : élément étranger à l’organisme, capable de déclencher la fabrication d’anticorps.`),
    ouverte('4', 1, md`Associe chaque partie de l’œil à son rôle.

Parties : iris ; cristallin ; rétine ; nerf optique.

Rôles : a) conduit le message nerveux au cerveau ; b) règle la quantité de lumière ; c) met l’image au point ; d) reçoit l’image.`,
      md`iris : **b** ; cristallin : **c** ; rétine : **d** ; nerf optique : **a**. (0,25 point par association juste.)`),
  ]),

  ex('levures-temperature', 'La pâte qui lève', ['L5'], {
    duree: 35,
    statement: md`Une boulangère de Thiès remarque que sa pâte lève mal les matins de janvier. Pour comprendre, des élèves placent la même quantité de levures et de glucose, **sans air**, à différentes températures. Au bout de 30 minutes, ils mesurent le volume de gaz dégagé. Ce gaz trouble l’eau de chaux.

| Température (°C) | 5 | 20 | 35 | 50 | 70 |
|---|---|---|---|---|---|
| Volume de gaz (mL) | 2 | 18 | 60 | 15 | 0 |`,
    questions: [
      ouverte('1', 1.75, md`Trace la courbe du volume de gaz en fonction de la température (1 cm pour 10 °C ; 1 cm pour 10 mL).`,
        md`On attend un titre, deux axes gradués avec leurs unités, cinq points bien placés et reliés.`,
        { figureCorrige: graphe('Volume de gaz dégagé en fonction de la température : maximum à 35 °C, zéro à 70 °C', {
          x: { min: 0, max: 80, pas: 10, nom: 'température (°C)' }, y: { min: 0, max: 70, pas: 10, nom: 'volume de gaz (mL)' },
          series: [{ pts: [[5, 2], [20, 18], [35, 60], [50, 15], [70, 0]], style: 'a' }, { pts: [[5, 2], [20, 18], [35, 60], [50, 15], [70, 0]], nuage: true, style: 'b' }],
        }) }),
      nombre('2', 0.5, md`À quelle température, parmi les mesures, les levures dégagent-elles le plus de gaz ?`, [35, '°C'], md`Le volume le plus grand, 60 mL, est obtenu à **35 °C**.`),
      ouverte('3', 1.25, md`Explique les résultats obtenus à 5 °C et à 70 °C.`,
        md`À 5 °C, les levures sont **ralenties** par le froid : elles sont vivantes mais travaillent très peu. À 70 °C, elles sont **tuées** par la chaleur : il n’y a plus de dégagement.`),
      ouverte('4', 1.25, md`Quel gaz est dégagé ? Nomme le phénomène et écris son bilan.`,
        md`L’eau de chaux se trouble : c’est du **dioxyde de carbone**. Sans air, c’est la **fermentation alcoolique** :

glucose → alcool + dioxyde de carbone + un peu d’énergie.`),
      ouverte('5', 1.25, md`Explique pourquoi la pâte lève mal les matins froids, puis donne un conseil à la boulangère.`,
        md`Le dioxyde de carbone forme des bulles qui gonflent la pâte. Quand il fait froid, les levures en produisent peu : la pâte lève lentement. **Conseil** : laisser reposer la pâte dans un endroit tiède (vers 30 à 35 °C), ou attendre plus longtemps.`),
      nombre('6', 1, md`Pour 1 g de glucose, la respiration libère environ 16 kJ et la fermentation alcoolique environ 1,2 kJ. Combien de grammes de glucose les levures doivent-elles faire fermenter pour obtenir l’énergie que donne la respiration de 3 g de glucose ?`, [40, 'g'],
        md`Respiration de 3 g : $3 \times 16 = 48$ kJ. Fermentation : $\dfrac{48}{1{,}2} = 40$ g.

La fermentation libère bien moins d’énergie, car il en reste beaucoup dans l’alcool.`),
    ],
  }),

  ex('coupe-geologique', 'Raconter l’histoire d’une coupe', ['L13', 'L15'], {
    duree: 35,
    statement: md`Dans une carrière, un géologue dessine la coupe ci-dessous. Les couches n’ont pas été renversées. Le basalte du filon V a été daté : il a 60 millions d’années (Ma).

Repères : les ammonites ont vécu au Mésozoïque (de 252 à 66 Ma) ; les nummulites sont apparues au Cénozoïque (après 66 Ma).`,
    figure: coupe,
    questions: [
      ouverte('1', 2, md`Range dans l’ordre, du plus ancien au plus récent : le dépôt de A, de B, de C et de D, la faille F, la mise en place du filon V, l’érosion.`,
        md`1. dépôt de **A**, puis de **B**, puis de **C** ;
2. **faille F** ;
3. **filon V** ;
4. **érosion** ;
5. dépôt de **D**.`),
      ouverte('2', 1.25, md`Énonce les deux principes que tu as utilisés et donne un exemple de chacun sur la coupe.`,
        md`**Superposition** : une couche est plus récente que celle qu’elle recouvre. B recouvre A : B est plus récente que A.

**Recoupement** : un événement est plus récent que ce qu’il coupe. Le filon V coupe la faille F sans être décalé : V est plus récent que F.`),
      ouverte('3', 0.75, md`À quelle ère le calcaire C s’est-il déposé ? Justifie.`,
        md`Au **Mésozoïque** (ère secondaire) : il contient des ammonites, qui sont des fossiles de cette ère.`),
      ouverte('4', 1, md`Au contact du filon V, le calcaire C est devenu du marbre. Nomme ce phénomène et explique-le.`,
        md`C’est un **métamorphisme de contact** : la chaleur du magma a transformé le calcaire à l’état solide. Il a recristallisé en marbre, sans fondre.`),
      ouverte('5', 0.5, md`Que peux-tu dire de l’âge de la couche D ?`,
        md`D recouvre la surface d’érosion qui coupe le filon : elle a **moins de 60 Ma**. C’est en accord avec les nummulites qu’elle contient.`),
      nombre('6', 1, md`Dans une grotte creusée dans D, on trouve du charbon de bois. Il ne contient plus que 12,5 % de son carbone 14. La période du carbone 14 est 5 730 ans. Calcule l’âge du charbon.`, [17190, 'ans'],
        md`100 % → 50 % → 25 % → 12,5 % : trois périodes se sont écoulées. Âge : $3 \times 5\,730 = 17\,190$ ans.`),
      ouverte('7', 0.5, md`Peut-on dater le calcaire C avec le carbone 14 ? Pourquoi ?`,
        md`**Non.** Après 50 000 ans environ, il ne reste presque plus de carbone 14, et C a plus de 66 millions d’années.`),
    ],
  }),

  // ---------- Sujet n° 2 ----------
  connaissances(2, ['L5', 'L6', 'L8', 'L13'], [
    choix('1a', 0.5, md`La fermentation alcoolique produit :`, ['de l’alcool et du dioxygène', 'de l’acide lactique seulement', 'de l’alcool et du dioxyde de carbone'], 2,
      md`glucose → **alcool + dioxyde de carbone** + un peu d’énergie.`),
    choix('1b', 0.5, md`L’urée est éliminée surtout par :`, ['les reins', 'les poumons', 'la vessie'], 0,
      md`Les **reins** retirent l’urée du sang. La vessie ne fait que garder l’urine.`),
    choix('1c', 0.5, md`Les lymphocytes T deviennent actifs dans :`, ['la rate', 'le thymus', 'les ganglions'], 1,
      md`Ils naissent dans la moelle rouge des os, puis passent par le **thymus**.`),
    choix('1d', 0.5, md`L’ardoise est une roche métamorphique qui vient de :`, ['l’argile', 'le calcaire', 'le granite'], 0,
      md`**L’argile** donne l’ardoise, puis le micaschiste et le gneiss. Le calcaire donne le marbre.`),
    vf('2a', md`Les globules blancs naissent dans la moelle épinière.`, false, md`Ils naissent dans la moelle **rouge des os**. La moelle épinière appartient au système nerveux.`),
    vf('2b', md`La fermentation libère moins d’énergie que la respiration.`, true, md`Il reste beaucoup d’énergie dans l’alcool ou dans l’acide lactique.`),
    vf('2c', md`L’urine d’une personne en bonne santé contient du glucose.`, false, md`Le glucose filtré est entièrement réabsorbé. Sa présence dans l’urine fait penser au diabète.`),
    vf('2d', md`Une roche métamorphique se forme à l’état solide.`, true, md`Si la roche fond, elle donne un magma, puis une roche magmatique.`),
    ouverte('3', 1, md`Définis : milieu intérieur ; métamorphisme.`,
      md`**Milieu intérieur** : ensemble des liquides qui baignent les cellules, c’est-à-dire le sang, la lymphe et le liquide qui entoure les cellules.

**Métamorphisme** : transformation d’une roche à l’état solide, sous l’effet de la température et de la pression.`),
    ouverte('4', 1, md`a) Range dans l’ordre du trajet de l’urine : vessie, rein, urètre, uretère.

b) Classe en organes primaires et secondaires : rate, thymus, ganglion lymphatique, moelle rouge des os.`,
      md`a) **rein → uretère → vessie → urètre** (0,5 point).

b) Primaires : **thymus, moelle rouge des os**. Secondaires : **rate, ganglion lymphatique** (0,5 point).`),
  ]),

  ex('reflexe-experiences', 'Le retrait de la patte', ['L1'], {
    duree: 35,
    statement: md`Quand on pose une goutte d’acide dilué sur la patte arrière d’une grenouille, la patte se plie aussitôt. Voici les résultats d’expériences réalisées au siècle dernier.

| Expérience | Résultat |
|---|---|
| 1. Le cerveau est détruit ; on pose l’acide sur la patte. | La patte se plie. |
| 2. On endort la peau de la patte avec un anesthésique, puis on pose l’acide. | Aucune réaction. |
| 3. On coupe le nerf de la patte, puis on pose l’acide. | Aucune réaction. |
| 4. Après la coupure, on excite le bout du nerf relié au muscle. | La patte se plie. |
| 5. Le cerveau et la moelle épinière sont détruits ; on pose l’acide. | Aucune réaction. |`,
    questions: [
      ouverte('1', 2.5, md`Que montre chacune des cinq expériences ?`,
        md`1. Le **cerveau n’est pas nécessaire** à cette réaction.
2. La **peau** est l’organe qui reçoit le stimulus : endormie, elle ne le détecte plus.
3. Le **nerf** conduit le message : coupé, il ne le transmet plus.
4. Le nerf commande le muscle : le message moteur va **vers le muscle**.
5. La **moelle épinière** est le centre nerveux de cette réaction.

(0,5 point par interprétation juste.)`),
      ouverte('2', 0.75, md`Cette réaction est-elle un réflexe ou un acte volontaire ? Justifie avec deux arguments.`,
        md`C’est un **réflexe** : la réponse est immédiate et toujours la même, et elle a lieu sans le cerveau.`),
      ouverte('3', 1, md`Pour cette réaction, nomme le stimulus, le récepteur, le centre nerveux et l’organe qui répond.`,
        md`Stimulus : la **goutte d’acide**. Récepteur : la **peau**. Centre nerveux : la **moelle épinière**. Organe qui répond (effecteur) : le **muscle** de la patte.`),
      ouverte('4', 1.5, md`Fais le schéma du trajet du message nerveux, de la peau au muscle.`,
        md`C’est l’**arc réflexe**. Le message sensitif va vers la moelle épinière ; le message moteur en repart.`,
        { figureCorrige: schema('Arc réflexe : la peau envoie un message sensitif à la moelle épinière, qui envoie un message moteur au muscle', {
          h: 170, boites: { P: [75, 50, 110, 44, ['Peau', 'récepteur'], 'zone-b'], M: [235, 120, 130, 44, ['Moelle épinière', 'centre nerveux'], 'zone-a'], U: [390, 50, 110, 44, ['Muscle', 'effecteur'], 'zone-d'] },
          fleches: [['P', 'M', ['nerf sensitif'], { dx: -40, dy: 12 }], ['M', 'U', ['nerf moteur'], { dx: 44, dy: 12 }]],
        }) }),
      ouverte('5', 1.25, md`Après un accident de la route, un homme a la moelle épinière coupée au milieu du dos. Il ne sent plus ses jambes et ne peut plus les bouger. Pourtant, quand le médecin frappe sous son genou, sa jambe se tend. Explique.`,
        md`La marche est un acte **volontaire** : l’ordre part du cerveau. La moelle est coupée, l’ordre ne passe plus, et les messages venus des jambes n’arrivent plus au cerveau.

Le mouvement du genou est un **réflexe** : son centre est dans la partie de la moelle située **sous la coupure**, qui est restée intacte.`),
    ],
  }),

  ex('expansion-oceanique', 'L’Atlantique s’ouvre', ['L12'], {
    duree: 35,
    statement: md`Des forages traversent les sédiments de l’Atlantique Sud et atteignent le basalte du fond. On mesure l’âge du basalte à différentes distances de l’axe de la dorsale, vers l’est.

| Distance à la dorsale (km) | 0 | 200 | 600 | 1 000 | 1 500 |
|---|---|---|---|---|---|
| Âge du basalte (Ma) | 0 | 10 | 30 | 50 | 75 |

Vers l’ouest, on trouve les mêmes âges aux mêmes distances. 1 Ma = 1 million d’années.`,
    questions: [
      ouverte('1', 1, md`Comment l’âge du basalte varie-t-il quand on s’éloigne de la dorsale ? Que remarques-tu de part et d’autre ?`,
        md`Plus on s’éloigne de la dorsale, plus le basalte est **vieux**. Les âges sont **symétriques** de part et d’autre de l’axe.`),
      ouverte('2', 1.25, md`Explique cette observation. Nomme le phénomène.`,
        md`À la dorsale, le magma monte et refroidit : il forme du basalte neuf (**accrétion**). Ce basalte est ensuite écarté de chaque côté par celui qui arrive après lui. C’est l’**expansion océanique**.`),
      nombre('3', 1.25, md`Calcule la vitesse à laquelle le fond de l’océan s’éloigne de la dorsale, d’un seul côté, en centimètres par an.`, [2, 'cm/an'],
        md`En 10 Ma, le basalte a parcouru 200 km : $\dfrac{200 \times 100\,000\ \text{cm}}{10 \times 1\,000\,000\ \text{ans}} = \dfrac{20\,000\,000}{10\,000\,000} = 2$ cm par an.`),
      nombre('4', 1.25, md`À quelle vitesse l’Afrique et l’Amérique du Sud s’éloignent-elles l’une de l’autre ? En gardant cette vitesse, en combien de millions d’années l’océan a-t-il atteint une largeur de 4 800 km ?`, [120, 'Ma', 0, 'Durée'],
        md`Les deux côtés s’écartent : $2 \times 2 = 4$ cm par an, soit 40 km par million d’années. Durée : $\dfrac{4\,800}{40} = 120$ Ma.`),
      ouverte('5', 1.25, md`La Terre ne grossit pas. Que devient le plancher océanique ancien dans d’autres régions du globe, comme le long des Andes ?`,
        md`Il disparaît par **subduction** : la lithosphère océanique, froide et lourde, plonge sous une autre plaque. On observe une fosse, des séismes de plus en plus profonds et des volcans souvent explosifs.`),
      ouverte('6', 1, md`En 1912, Wegener pensait déjà que l’Afrique et l’Amérique du Sud avaient été réunies. Cite deux de ses arguments.`,
        md`Deux arguments parmi : la **forme des côtes**, qui s’emboîtent ; les mêmes **fossiles** des deux côtés, comme le mésosaure ; la même **flore** fossile ; des roches et des traces de glaciers qui se prolongent d’un continent à l’autre.`),
    ],
  }),

  // ---------- Sujet n° 3 ----------
  connaissances(3, ['L9', 'L10', 'L14', 'L15'], [
    choix('1a', 0.5, md`Les globules rouges d’une personne du groupe O portent :`, ['l’antigène A', 'ni l’antigène A ni l’antigène B', 'les antigènes A et B'], 1,
      md`Le groupe O n’a **aucun** des deux antigènes ; son plasma contient des anticorps anti-A et anti-B.`),
    choix('1b', 0.5, md`Un vaccin contient :`, ['un antigène rendu inoffensif', 'des anticorps', 'un antibiotique'], 0,
      md`Un vaccin contient un microbe ou une toxine **rendus inoffensifs** : l’organisme fabrique lui-même ses anticorps. Les anticorps tout prêts sont dans le sérum.`),
    choix('1c', 0.5, md`Une roche magmatique se forme par :`, ['dépôt de sédiments', 'transformation à l’état solide', 'refroidissement d’un magma'], 2,
      md`Le magma **refroidit** et cristallise : lentement en profondeur (granite), vite en surface (basalte).`),
    choix('1d', 0.5, md`Dans une coupe non renversée, une couche est :`, ['plus récente que celle qu’elle recouvre', 'plus ancienne que celle qu’elle recouvre', 'du même âge que celle qu’elle recouvre'], 0,
      md`C’est le **principe de superposition**.`),
    vf('2a', md`Les antibiotiques agissent contre les virus.`, false, md`Ils agissent contre des bactéries. Ils ne soignent ni la grippe ni le rhume.`),
    vf('2b', md`Un sérum protège vite, mais pour peu de temps.`, true, md`Il apporte des anticorps déjà prêts, qui disparaissent en quelques semaines.`),
    vf('2c', md`Une faille est plus ancienne que les couches qu’elle coupe.`, false, md`Elle est plus récente : c’est le principe de recoupement.`),
    vf('2d', md`Une roche sédimentaire peut devenir une roche métamorphique.`, true, md`L’argile donne l’ardoise, le calcaire donne le marbre.`),
    ouverte('3', 1, md`Définis : sérothérapie ; fossile stratigraphique.`,
      md`**Sérothérapie** : traitement qui consiste à injecter un sérum contenant des anticorps déjà fabriqués, dirigés contre un antigène précis.

**Fossile stratigraphique** : fossile d’une espèce qui a vécu peu de temps à l’échelle géologique et sur de vastes régions ; il sert à dater les couches.`),
    ouverte('4', 1, md`Associe chaque transformation à son résultat dans le cycle des roches.

Transformations : fusion ; érosion ; compaction et cimentation ; refroidissement.

Résultats : a) sédiments ; b) magma ; c) roche magmatique ; d) roche sédimentaire.`,
      md`fusion : **b** ; érosion : **a** ; compaction et cimentation : **d** ; refroidissement : **c**. (0,25 point par association juste.)`),
  ]),

  ex('rein-analyses', 'Lire une analyse de sang et d’urine', ['L6'], {
    duree: 35,
    statement: md`Au laboratoire de l’hôpital, on compare trois liquides chez une personne en bonne santé : le plasma sanguin, l’urine primitive (le liquide filtré au début du néphron) et l’urine définitive. Les valeurs sont en grammes par litre.

| Substance | Plasma | Urine primitive | Urine définitive |
|---|---|---|---|
| Protéines | 75 | 0 | 0 |
| Glucose | 1 | 1 | 0 |
| Urée | 0,3 | 0,3 | 18 |
| Sels minéraux | 7 | 7 | 10 |

En une journée, les deux reins forment 180 L d’urine primitive et 1,5 L d’urine définitive.`,
    questions: [
      ouverte('1', 1.25, md`Compare le plasma et l’urine primitive. Quel est le rôle de la paroi du néphron à cet endroit ?`,
        md`L’urine primitive a la composition du plasma, **sans les protéines**. La paroi agit comme un **filtre** : l’eau et les petites molécules passent, les grosses molécules (protéines) et les cellules du sang restent dans le vaisseau.`),
      ouverte('2', 1.5, md`Compare l’urine primitive et l’urine définitive pour le glucose et pour l’urée. Que se passe-t-il dans le tube du néphron ?`,
        md`Le **glucose** disparaît : il est entièrement **réabsorbé** et retourne dans le sang.

L’**urée** est 60 fois plus concentrée ($18 \div 0{,}3 = 60$) : l’eau est réabsorbée, l’urée très peu. Elle est éliminée dans un petit volume d’eau.`),
      nombre('3', 1, md`Calcule le pourcentage de l’eau filtrée qui est réabsorbée chaque jour (arrondi au dixième).`, [99.2, '%', 0.05],
        md`Eau réabsorbée : $180 - 1{,}5 = 178{,}5$ L. Pourcentage : $\dfrac{178{,}5}{180} \times 100 \approx 99{,}2$ %.`),
      nombre('4', 0.75, md`Calcule la masse de glucose filtrée en une journée.`, [180, 'g'],
        md`$180 \times 1 = 180$ g. Sans la réabsorption, l’organisme perdrait 180 g de sucre par jour.`),
      ouverte('5', 1.5, md`Chez M. Sow, on trouve 2,6 g/L de glucose dans le plasma et 12 g/L dans l’urine. De quelle maladie souffre-t-il ? Explique la présence de glucose dans l’urine.`,
        md`M. Sow a un **diabète** : le glucose du plasma dépasse 1,8 g/L. L’urine primitive est trop riche en glucose et le tube ne peut pas tout réabsorber : l’excès passe dans l’urine.`),
      ouverte('6', 1, md`Donne deux conseils pour garder des reins en bonne santé.`,
        md`Deux conseils parmi : boire assez d’eau, surtout quand il fait chaud ; manger moins salé et moins sucré ; faire contrôler sa tension et sa glycémie ; ne pas prendre de médicaments sans avis médical.`),
    ],
  }),

  ex('vih-lymphocytes', 'L’infection par le VIH', ['L11'], {
    duree: 35,
    statement: md`Une personne contaminée par le VIH n’a reçu aucun traitement. On a suivi pendant dix ans le nombre de ses lymphocytes T4 et la quantité de virus dans son sang.

| Années après la contamination | 0 | 1 | 3 | 5 | 7 | 9 | 10 |
|---|---|---|---|---|---|---|---|
| Lymphocytes T4 (par mm³) | 1 000 | 700 | 600 | 480 | 350 | 180 | 80 |
| Virus (milliers par mL) | 0 | 10 | 15 | 30 | 70 | 250 | 700 |

Le stade sida commence au-dessous de 200 lymphocytes T4 par mm³.`,
    questions: [
      ouverte('1', 1.75, md`Trace la courbe du nombre de lymphocytes T4 en fonction du temps (1 cm pour 1 an ; 1 cm pour 100 T4 par mm³). Trace en pointillés le seuil du sida.`,
        md`On attend un titre, deux axes gradués, sept points reliés et le trait horizontal à 200 T4 par mm³.`,
        { figureCorrige: graphe('Nombre de lymphocytes T4 en fonction du temps : il baisse de 1 000 à 80 en dix ans et passe sous 200 avant la neuvième année', {
          x: { min: 0, max: 10, pas: 1, nom: 'années' }, y: { min: 0, max: 1000, pas: 200, nom: 'lymphocytes T4 (par mm³)' },
          series: [{ pts: [[0, 1000], [1, 700], [3, 600], [5, 480], [7, 350], [9, 180], [10, 80]], style: 'a' }], reperes: [{ y: 200, nom: 'seuil du sida' }],
        }) }),
      ouverte('2', 0.5, md`Vers quelle année le stade sida est-il atteint ?`,
        md`La courbe passe sous 200 T4 par mm³ entre la 8ᵉ et la 9ᵉ année.`),
      ouverte('3', 1, md`Compare l’évolution du nombre de T4 et celle de la quantité de virus. Quel lien peux-tu établir ?`,
        md`Le nombre de T4 **diminue** pendant que la quantité de virus **augmente**. Le virus se multiplie dans les T4 et les détruit ; moins il y a de T4, moins l’organisme freine le virus.`),
      ouverte('4', 1.25, md`Explique pourquoi la destruction des T4 affaiblit toutes les défenses de l’organisme.`,
        md`Les T4 **activent** les autres lymphocytes. Sans eux, les lymphocytes B fabriquent moins d’anticorps et les lymphocytes T tueurs détruisent moins de cellules infectées. Des microbes d’habitude arrêtés provoquent des **maladies opportunistes**.`),
      ouverte('5', 1, md`À la cinquième année, cette personne est-elle séropositive ? A-t-elle le sida ? Justifie.`,
        md`Elle est **séropositive** : elle est infectée et son sang contient des anticorps anti-VIH. Elle **n’a pas le sida** : elle a encore 480 T4 par mm³, au-dessus du seuil de 200.`),
      ouverte('6', 0.75, md`Que deviendraient les deux courbes si la personne prenait chaque jour des antirétroviraux ?`,
        md`La quantité de virus baisserait jusqu’à devenir très faible, et le nombre de T4 **remonterait**. Le virus resterait caché dans des cellules : le traitement doit continuer toute la vie.`),
      ouverte('7', 0.75, md`Réponds par vrai ou faux : a) le VIH se transmet en mangeant dans le même plat ; b) il se transmet par une aiguille souillée ; c) le préservatif protège du VIH.`,
        md`a) **Faux.** b) **Vrai.** c) **Vrai.** Le VIH se transmet par le sang, par les relations sexuelles non protégées et de la mère à l’enfant.`),
    ],
  }),

  // ---------- Sujet n° 4 ----------
  connaissances(4, ['L2', 'L6', 'L11', 'L12'], [
    choix('1a', 0.5, md`Un œil myope voit mal :`, ['les objets éloignés', 'les objets proches', 'les couleurs'], 0,
      md`L’image des objets **éloignés** se forme en avant de la rétine : elle est floue. Un verre divergent corrige ce défaut.`),
    choix('1b', 0.5, md`Le VIH détruit surtout :`, ['les globules rouges', 'les plaquettes', 'les lymphocytes T4'], 2,
      md`Le virus se fixe sur les récepteurs des **lymphocytes T4** et se multiplie à l’intérieur.`),
    choix('1c', 0.5, md`La subduction est :`, ['l’écartement de deux plaques', 'l’enfoncement d’une plaque océanique sous une autre plaque', 'la formation d’un pli'], 1,
      md`La lithosphère océanique, froide et lourde, **plonge** sous une autre plaque.`),
    choix('1d', 0.5, md`Une personne séropositive au VIH a dans son sang :`, ['des anticorps anti-VIH', 'moins de 200 T4 par mm³ dans tous les cas', 'aucun virus'], 0,
      md`Séropositif veut dire : présence d’**anticorps anti-VIH**. Le nombre de T4 peut encore être normal.`),
    vf('2a', md`Le VIH se transmet par les piqûres de moustique.`, false, md`Le virus ne survit pas et ne se multiplie pas dans le moustique.`),
    vf('2b', md`Un verre convergent corrige l’hypermétropie.`, true, md`L’image se formait en arrière de la rétine ; le verre convergent la ramène en avant.`),
    vf('2c', md`L’Himalaya est né d’une collision entre deux continents.`, true, md`L’Inde a rencontré l’Asie il y a environ 50 millions d’années.`),
    vf('2d', md`Le rein fabrique l’urée.`, false, md`L’urée est déjà dans le plasma. Le rein l’**élimine**.`),
    ouverte('3', 1, md`Définis : maladie opportuniste ; plaque lithosphérique.`,
      md`**Maladie opportuniste** : maladie due à un microbe d’habitude arrêté par l’organisme, et qui se développe quand les défenses sont affaiblies.

**Plaque lithosphérique** : grand morceau rigide de lithosphère, stable au centre et limité par des zones actives (séismes, volcans).`),
    ouverte('4', 1, md`Range dans l’ordre les étapes de l’ouverture d’un océan : dorsale et océan large ; rift ; mer étroite. Donne un exemple actuel pour chacune.`,
      md`1. **Rift** : l’Est de l’Afrique.
2. **Mer étroite** : la mer Rouge.
3. **Dorsale et océan large** : l’Atlantique.`),
  ]),

  ex('effort-muscle', 'Awa court le 1 000 mètres', ['L3', 'L4'], {
    duree: 35,
    statement: md`**Document 1 (graphique).** Awa porte un cardiofréquencemètre pendant une séance d’endurance.

**Document 2.** On mesure ce que reçoit et ce que consomme 1 kg de muscle pendant une heure (valeurs simplifiées).

| | Au repos | En activité |
|---|---|---|
| Sang qui traverse le muscle (L) | 12 | 57 |
| Dioxygène consommé (L) | 0,3 | 5,1 |
| Dioxyde de carbone rejeté (L) | 0,25 | 5,0 |
| Glucose consommé (g) | 2 | 8 |`,
    figure: cardiaque,
    questions: [
      ouverte('1', 1, md`Sur le document 1, lis le rythme cardiaque d’Awa au repos et sa valeur maximale. Combien de temps après l’arrêt retrouve-t-elle son rythme de repos ?`,
        md`Repos : **70** battements par minute. Maximum : **160** battements par minute. Awa s’arrête à la 8ᵉ minute et retrouve 70 à la 13ᵉ : il lui faut **5 minutes**.`),
      nombre('2a', 0.5, md`Par combien la consommation de dioxygène du muscle est-elle multipliée pendant l’activité ?`, [17], md`$\dfrac{5{,}1}{0{,}3} = 17$.`),
      ouverte('2b', 1.25, md`Décris les autres changements montrés par le document 2.`,
        md`Pendant l’activité, le muscle reçoit presque 5 fois plus de sang ($57 \div 12 = 4{,}75$), consomme 4 fois plus de glucose et rejette 20 fois plus de dioxyde de carbone.`),
      ouverte('3', 1, md`Explique l’intérêt de l’accélération du cœur pendant la course.`,
        md`Le cœur envoie plus de sang aux muscles à chaque minute. Le sang leur apporte plus de **dioxygène** et de **glucose**, et emporte plus vite le dioxyde de carbone.`),
      ouverte('4', 1, md`Écris le bilan de la respiration dans les cellules du muscle.`,
        md`glucose + dioxygène → dioxyde de carbone + eau + **énergie**.`),
      ouverte('5', 0.75, md`Sous quelles formes l’énergie libérée apparaît-elle ? Donne un indice visible chez Awa.`,
        md`Sous forme de **mouvement** et de **chaleur**. Awa transpire et sa peau devient chaude : son corps évacue la chaleur produite.`),
      ouverte('6', 1.5, md`Construis le schéma fonctionnel du muscle en activité.`,
        md`Le schéma montre ce qui entre, ce qui se passe et ce qui sort.`,
        { figureCorrige: schema('Schéma fonctionnel du muscle : il reçoit du glucose et du dioxygène, rejette du dioxyde de carbone et de l’eau, et libère de l’énergie sous forme de mouvement et de chaleur', {
          h: 230, boites: {
            E: [80, 65, 130, 56, ['Sang qui entre', 'riche en glucose', 'et en dioxygène'], 'zone-d'], M: [235, 65, 116, 56, ['Muscle', 'respiration', 'des cellules'], 'zone-b'], S: [390, 65, 130, 56, ['Sang qui sort', 'riche en dioxyde', 'de carbone'], 'zone-a'],
            V: [150, 185, 110, 34, 'Mouvement', 'zone-c'], C: [320, 185, 110, 34, 'Chaleur', 'zone-c'],
          },
          fleches: [['E', 'M'], ['M', 'S'], ['M', 'V', 'énergie', { dx: -30, dy: 4 }], ['M', 'C', 'énergie', { dx: 30, dy: 4 }]],
        }) }),
    ],
  }),

  ex('vaccin-tetanos', 'Le vaccin contre le tétanos et son rappel', ['L7', 'L10'], {
    duree: 35,
    statement: md`Le tétanos est dû à une toxine fabriquée par une bactérie qui vit dans la terre. On suit le taux d’anticorps contre cette toxine chez un enfant vacciné, puis revacciné 60 jours plus tard.`,
    figure: anticorps,
    questions: [
      ouverte('1', 1.25, md`Après la première injection, combien de jours faut-il attendre pour voir les premiers anticorps ? Quel est le taux maximal, et à quelle date ?`,
        md`Les premiers anticorps apparaissent après **8 jours** environ. Le taux maximal est de **20 unités**, vers le **20ᵉ jour**.`),
      ouverte('2', 1.5, md`Compare la réponse qui suit le rappel et celle qui suit la première injection (délai, taux maximal, durée).`,
        md`| | 1ʳᵉ injection | Rappel |
|---|---|---|
| Délai | 8 jours environ | 3 jours environ |
| Taux maximal | 20 unités | 90 unités |
| Durée | le taux passe sous 10 dès le 33ᵉ jour environ | encore 54 unités 80 jours après |

La réponse secondaire est **plus rapide, plus forte et plus longue**.`),
      ouverte('3', 1, md`Explique cette différence.`,
        md`Après le premier contact, l’organisme garde des **cellules mémoire** qui reconnaissent la toxine. Au deuxième contact, elles réagissent aussitôt : c’est la **mémoire immunitaire**.`),
      ouverte('4', 1, md`À partir de la courbe, montre que le rappel est nécessaire.`,
        md`Après une seule injection, le taux redescend sous le **seuil de protection** (10 unités) avant le 40ᵉ jour : l’enfant n’est plus protégé. Après le rappel, le taux reste très au-dessus du seuil.`),
      ouverte('5', 1.5, md`Un maçon jamais vacciné se blesse avec un clou rouillé couvert de terre. À l’hôpital, on lui injecte le même jour un sérum et un vaccin. Explique le rôle de chacun.`,
        md`Le **sérum** contient des anticorps déjà prêts : il protège **tout de suite**, mais seulement quelques semaines. Le **vaccin** pousse l’organisme à fabriquer ses propres anticorps : la protection est **lente à venir mais durable**. Ensemble, ils couvrent toute la période : c’est la sérovaccination.`),
      ouverte('6', 0.75, md`Cet enfant est-il protégé contre la rougeole grâce à ce vaccin ? Pourquoi ?`,
        md`**Non.** Un anticorps est **spécifique** : ceux qui neutralisent la toxine du tétanos ne reconnaissent pas le virus de la rougeole.`),
    ],
  }),
];
