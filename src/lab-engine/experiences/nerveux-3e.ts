/**
 * SVT 3e, leçon L1 « Le fonctionnement du système nerveux ». Atelier : suivre un message nerveux au ralenti, trouver les
 * organes nécessaires à un réflexe, explorer les aires du cerveau. Contenu original SymLab.
 */
import { atelier3e, defi, qChoix, qNombre, tableau, vuTout } from '../core/atelier';
import { PATIENTS, nerveuxDepart, type Nerveux, type Poste } from '../models/nerveux/modele';
import { moteurNerveux, type MesureNerveux } from '../models/nerveux/moteur';

type S = { montage: Nerveux; mesures: { n: number; donnees: MesureNerveux }[]; vus: string[] };
const note = (s: S, f: (d: MesureNerveux) => boolean) => s.mesures.map((m) => m.donnees).filter(Boolean).some(f);
const gre = (s: S, f: (d: MesureNerveux) => boolean) => note(s, (d) => d.poste === 'grenouille' && f(d));
const cer = (s: S, f: (d: MesureNerveux) => boolean) => note(s, (d) => d.poste === 'cerveau' && f(d));

export const nerveux3e = atelier3e({
  id: 'systeme-nerveux-3e',
  moteur: moteurNerveux,
  dossier: 'nerveux',
  chapitre: 'svt-3e:L1',
  titre: 'Du stimulus à la réponse',
  duree: 60,
  problematique: 'Pourquoi retire-t-on le pied d’une épine avant même d’avoir mal, alors qu’il faut réfléchir pour tirer dans un ballon ?',
  objectifs: ['Suivre le trajet d’un message nerveux, du récepteur à l’effecteur.', 'Trouver par l’expérience les organes nécessaires à un réflexe.', 'Comparer un réflexe et un acte volontaire.', 'Localiser des aires motrices, sensitives et du langage à la surface du cerveau.'],
  competences: ['Raisonner en changeant un seul élément à la fois', 'Relier un symptôme à un organe', 'Construire un schéma fonctionnel'],
  prerequis: ['Les organes des sens (cycle primaire).', 'Le muscle se contracte et fait bouger les os (6e).'],
  materiel: [
    ['eleve-nerveux', 'Un élève transparent : on voit son cerveau, sa moelle épinière et ses nerfs.'],
    ['stimuli-nerveux', 'Une épine d’acacia ou un ballon : c’est le stimulus.'],
    ['coupe-moelle', 'Une tranche agrandie de la moelle, là où le message change de direction.'],
    ['grenouille-spinale', 'Reconstitution d’expériences anciennes : le cerveau est hors service, la moelle est intacte.'],
    ['pince-ether', 'La pince excite la peau ; l’éther l’endort.'],
    ['stimulateur-nerf', 'Il envoie une petite décharge à un bout du nerf coupé.'],
    ['maquette-cerveau', 'L’hémisphère gauche, vu de côté. L’avant est à droite.'],
    ['electrode-cortex', 'Elle excite une seule petite zone du cerveau.'],
    ['imageur-cerveau', 'Il colore les zones qui travaillent pendant une activité.'],
  ],
  securite: ['On n’opère aucun animal en classe : ces expériences anciennes sont reconstituées ici pour ne plus avoir à les faire.', 'Pied piqué par une épine : lave, désinfecte et fais vérifier ton vaccin contre le tétanos.', 'Choc sur la tête, puis vomissements, somnolence ou membre qui ne bouge plus : va tout de suite au poste de santé.'],
  hypothese: ['Un pied se pose sur une épine. Quel organe donne l’ordre de le retirer ?', ['le cerveau', 'la moelle épinière', 'le muscle lui-même']],
  protocole: [
    ['materiel', 'Découvre le matériel', 'Touche les neuf éléments du matériel.', 'Boîte à matériel ou scène ; change de poste pour les voir en place.', vuTout('eleve-nerveux', 'stimuli-nerveux', 'coupe-moelle', 'grenouille-spinale', 'pince-ether', 'stimulateur-nerf', 'maquette-cerveau', 'electrode-cortex', 'imageur-cerveau')],
    ['reflexe', 'Le pied et l’épine', 'Déroule le film jusqu’au bout, puis trace le trajet du message en touchant les cinq éléments dans l’ordre. Enregistre.', 'Récepteur, nerf, centre nerveux, nerf, effecteur. Le message bleu monte, le rouge descend.', (s) => note(s, (d) => d.situation === 'epine' && d.fini && d.trace)],
    ['volontaire', 'Le ballon', 'Fais la même chose avec le tir dans le ballon, et enregistre.', 'Le stimulus est la lumière : le trajet commence à la rétine et passe par le cerveau.', (s) => note(s, (d) => d.situation === 'ballon' && d.fini && d.trace)],
    ['temoin', 'La grenouille témoin', 'Au poste « Expériences sur la grenouille », pince une patte sans rien changer et enregistre.', 'Le cerveau est hors service : regarde si la patte se plie quand même.', (s) => gre(s, (d) => d.essai.startsWith('pince') && !d.ether && !d.coupe && !d.detruite)],
    ['suppressions', 'Une panne à la fois', 'Pince la patte gauche avec l’éther, puis avec le nerf coupé, puis avec la moelle détruite. Enregistre chaque essai.', 'Reprends une grenouille intacte entre deux essais : on ne change qu’une chose à la fois.', (s) => gre(s, (d) => d.essai === 'pince-g' && d.ether && !d.coupe && !d.detruite) && gre(s, (d) => d.essai === 'pince-g' && d.coupe && !d.ether && !d.detruite) && gre(s, (d) => d.essai === 'pince-g' && d.detruite && !d.ether && !d.coupe)],
    ['sens', 'Dans quel sens ?', 'Coupe le nerf gauche, excite chacun de ses deux bouts et enregistre.', 'Un bout mène aux muscles, l’autre mène à la moelle.', (s) => gre(s, (d) => d.essai === 'choc-pied') && gre(s, (d) => d.essai === 'choc-moelle')],
    ['aires', 'La carte du cerveau', 'Au poste « Aires du cerveau », enregistre l’effet de l’électrode sur une aire motrice et sur une aire sensitive, puis l’effet d’une lésion.', 'Touche les zones de part et d’autre du long sillon du milieu.', (s) => cer(s, (d) => d.outil === 'electrode' && d.type === 'motrice') && cer(s, (d) => d.outil === 'electrode' && d.type === 'sensitive') && cer(s, (d) => d.outil === 'lesion' && d.aire !== '')],
  ],
  questions: [
    qChoix('q1', 'Quel est l’ordre correct dans un réflexe ?', ['récepteur, nerf sensitif, moelle, nerf moteur, muscle', 'muscle, nerf moteur, cerveau, nerf sensitif, récepteur', 'récepteur, cerveau, nerf moteur, muscle'], 0, 'Le message part du récepteur, arrive au centre nerveux par des fibres sensitives, et repart vers le muscle par des fibres motrices.'),
    qNombre('q2', 'Un message parcourt 1 m de nerf à 50 m/s. Combien de millisecondes met-il ?', 20, 'ms', '1 ÷ 50 = 0,02 s, c’est-à-dire 20 ms.', 0.5),
    qChoix('q3', 'La peau est endormie par l’éther et la patte pincée ne bouge plus. Quel élément manque ?', ['les récepteurs de la peau', 'le nerf', 'les muscles'], 0, 'Le nerf, la moelle et les muscles sont intacts, mais aucun message ne naît dans la peau.'),
    qChoix('q4', 'M. Sarr ne peut plus bouger la main droite. Sa main, ses nerfs et sa moelle sont sains. Où est la lésion ?', ['dans l’aire motrice de l’hémisphère gauche', 'dans l’aire de la vue', 'dans l’aire motrice de l’hémisphère droit'], 0, 'Chaque hémisphère commande la moitié opposée du corps.'),
    qNombre('q5', 'Le pied est levé à 80 ms et la douleur est sentie à 220 ms. Combien de temps sépare les deux ?', 140, 'ms', '220 − 80 = 140 ms : le réflexe protège avant la conscience de la douleur.', 1),
  ],
  conclusion: 'Un stimulus excite un récepteur, qui fait naître un message nerveux. Le nerf conduit ce message sensitif jusqu’à un centre nerveux ; le centre envoie un message moteur, conduit par le nerf jusqu’à un effecteur, le muscle. Dans un réflexe, le centre est la moelle épinière : la réponse est rapide, automatique, toujours la même, et elle arrive avant la sensation de douleur. Si l’un des cinq éléments de l’arc réflexe manque, la réponse disparaît. Dans un acte volontaire, le cerveau analyse, décide et commande : la réponse est plus lente et peut changer. À la surface du cerveau, des aires spécialisées reçoivent les sensations, commandent les mouvements ou servent au langage ; l’hémisphère gauche s’occupe de la moitié droite du corps.',
  defis: [
    defi<S>('arc', 'Panne à trouver', 'Cette grenouille ne plie plus la patte gauche quand on la pince, mais la droite répond. Fais bouger la patte gauche sans la réparer, et enregistre.', (s) => gre(s, (d) => d.coupe && d.essai === 'choc-pied' && d.gauche), 'Bravo : le nerf est coupé, mais en excitant le bout relié à la patte, les muscles se contractent.', 'La moelle et les muscles vont bien. Où peut-on mettre l’électrode ?'),
    defi<S>('patient', 'Le diagnostic', `${PATIENTS[0].texte} Montre la zone abîmée et enregistre.`, (s) => cer(s, (d) => d.outil === 'lesion' && d.aire === PATIENTS[0].aire), 'Bravo : l’aire de la parole est abîmée. Comprendre et parler sont deux aires différentes.', 'Prends l’outil « zone abîmée » et essaie les aires du langage, vers l’avant du cerveau.'),
    defi<S>('instant', 'Avant d’avoir mal', 'Arrête le film de l’épine à un instant où le pied est déjà levé, mais où l’élève n’a encore rien senti. Enregistre.', (s) => note(s, (d) => d.situation === 'epine' && d.t >= 80 && d.t < 220), 'Bravo : entre 80 et 220 ms, la moelle a déjà fait lever le pied et le cerveau n’est pas encore au courant.', 'Compare l’heure de fin du mouvement et celle du « Aïe ! ».'),
  ],
  limites: ['Les durées sont des ordres de grandeur : elles changent avec la taille, l’âge, la fatigue et la personne.', 'La vitesse de 50 m/s est une moyenne ; les fibres de la douleur lente sont bien moins rapides.', 'Le vrai nerf contient des milliers de fibres ; on en montre deux.', 'Les expériences sur la grenouille sont reconstituées d’après des travaux anciens ; la réponse de l’autre patte dépend de la force de l’excitation.', 'Les aires sont dessinées avec des bords nets : en réalité elles varient d’une personne à l’autre et travaillent toujours en réseau.'],
  pistes: ['Laisse pendre ta jambe et fais frapper doucement sous ton genou par un camarade : que fait ton pied ?', 'Place-toi devant un miroir, cache un œil puis découvre-le : que fait ta pupille ?', 'Demande à un adulte ce que disent les campagnes de sécurité routière sur la fatigue, l’alcool et le téléphone au volant.'],
  exercices: [
    ['Réflexe ou volontaire ?', 'Classe : éternuer, écrire son nom, retirer la main d’une marmite, lever le doigt en classe, fermer l’œil quand un insecte approche.', 'Réflexes : éternuer, retirer la main, fermer l’œil. Actes volontaires : écrire son nom, lever le doigt.'],
    ['La marmite', 'Awa touche une marmite brûlante. Cite, dans l’ordre, les cinq éléments de l’arc réflexe.', 'Peau de la main (récepteur), fibres sensitives du nerf, moelle épinière (centre), fibres motrices du nerf, muscles du bras (effecteur).'],
    ['Deux malades', 'A ne sent plus sa main droite mais la bouge ; B la sent mais ne la bouge plus. Quelle aire est touchée chez chacun ?', 'A : l’aire de la sensibilité (main) ; B : l’aire motrice (main), toutes deux dans l’hémisphère gauche.'],
  ],
  analyse: (s) => {
    const ligne = ({ n, donnees: d }: S['mesures'][number]) => {
      const [a, ...b] = d.texte.split(' : ');
      return [n, { trajet: 'trajet', grenouille: 'grenouille', cerveau: 'cerveau' }[d.poste] ?? '', a, b.join(' : ')];
    };
    const conclusions: string[] = [];
    if (note(s, (d) => d.situation === 'epine' && d.fini) && note(s, (d) => d.situation === 'ballon' && d.fini)) conclusions.push('Le réflexe (80 ms) est plus rapide que l’acte volontaire (250 ms) : il ne passe pas par une décision du cerveau.');
    if (gre(s, (d) => d.essai === 'pince-g' && d.gauche) && gre(s, (d) => d.essai === 'pince-g' && !d.gauche)) conclusions.push('Peau, nerf et moelle sont tous nécessaires : si un seul manque, la patte pincée ne se plie plus.');
    if (cer(s, (d) => d.type === 'motrice') && cer(s, (d) => d.type === 'sensitive')) conclusions.push('Les aires motrices sont en avant du sillon central, les aires de la sensibilité juste en arrière.');
    return tableau(['n°', 'Poste', 'Essai', 'Résultat'], s.mesures.filter((x) => x.donnees).map(ligne), conclusions);
  },
  montage: (mode, d) => (d === 'arc' ? nerveuxDepart('grenouille', { coupe: true }) : d === 'patient' ? nerveuxDepart('cerveau', { outil: 'lesion', patient: 0 }) : d === 'instant' ? nerveuxDepart('trajet') : nerveuxDepart((['trajet', 'grenouille', 'cerveau'].includes(mode as string) ? mode : 'trajet') as Poste)),
});
