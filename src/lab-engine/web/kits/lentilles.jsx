'use client';
// Kit « De la loupe aux lunettes » (PC 3e, P1).
import dynamic from 'next/dynamic';
import { BookOpen, Eye, Glasses, Lightbulb, MoveHorizontal, Ruler, ScanEye, Sparkles, Target, ZoomIn } from 'lucide-react';
import { moteurLentilles, nomVerre, signe } from '@/lab-engine/models/lentilles/moteur';
import * as M from '@/lab-engine/models/lentilles/modele';
import { fr, lire } from '@/lab-engine/core/atelier';
import Vue2D from '../lentilles/Vue2D';
import { Choix, Saisie, fabriquerKit } from './atelier';
import { Curseur } from './commun';

const Scene3D = dynamic(() => import('../lentilles/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const POSTES = [['foyer', 'Foyer : faisceau parallèle'], ['image', 'Image : objet et écran'], ['oeil', 'Œil et lunettes']];
const ORDRE = Object.keys(M.LENTILLES);

function gestes(o) {
  const placer = (quoi, x) => {
    const avant = o.m();
    if (M.placer(avant, quoi, x)[quoi] !== avant[quoi]) o.faire((m) => M.placer(m, quoi, x));
  };
  const lentille = (v) => {
    o.faire((m) => M.changerLentille(m, v));
    o.voir('jeu-lentilles');
    o.dire(o.r().message, 'info');
  };
  return {
    poste(v) {
      o.faire((m) => M.changerPoste(m, v));
      o.ui({ vue: 'banc' });
    },
    lentille,
    suivante: () => lentille(ORDRE[(ORDRE.indexOf(o.m().lentille) + 1) % ORDRE.length]),
    objet: (v) => o.faire((m) => M.changerObjet(m, v)),
    placer,
    rayons: () => o.ui({ rayons: o.extra().rayons === false }),
    vue(v) {
      const vue = (o.extra().vue ?? 'banc') === v ? 'banc' : v;
      o.ui({ vue });
      if (vue === 'loupe') {
        o.faire(M.regarderDedans);
        o.dire(M.image(o.m()).reelle || !M.convergente(o.m()) ? 'Pour servir de loupe, une lentille convergente doit être plus près de l’objet que sa distance focale.' : 'L’image est droite et agrandie : la lentille sert de loupe.', 'info');
      }
    },
    patient(v) {
      o.faire((m) => M.choisirPatient(m, v));
      o.voir('maquette-oeil');
      o.dire(M.PATIENTS[v].plainte, 'info');
    },
    regarder(v) {
      o.faire((m) => M.regarder(m, v));
      o.dire(o.r().message, o.r().vision.nette ? 'succes' : 'attention');
    },
    verre: (v) => o.faire((m) => M.essayer(m, v)),
    trouble: (trouble) => o.ui({ trouble }),
    prescrire() {
      const m = o.m();
      const t = o.extra().trouble ?? 'aucun';
      const p = M.PATIENTS[m.patient];
      o.voir('verres-essai');
      if (m.patient === 'temoin') return o.dire('Cet œil n’a pas de défaut : choisis une personne qui voit mal.', 'attention');
      o.faire((k) => M.prescrire(k, t));
      if (t !== p.trouble) return o.dire('Ce n’est pas le bon défaut : compare la vue de loin et la vue de près, sans verre.', 'attention');
      if (m.verre !== M.prescription(m.patient)) return o.dire(p.trouble === 'presbytie' ? 'Bon défaut. Cherche le verre le plus faible qui rend le livre net.' : 'Bon défaut. Cherche le verre qui rend le tableau net sans aucun effort de l’œil.', 'attention');
      return o.dire(`${M.TROUBLES[t]} : ${nomVerre(m.verre)}. ${p.nom} voit net !`, 'succes');
    },
    proposer(v) {
      if (!Number.isFinite(v)) return o.dire('Écris un nombre de dioptries.', 'attention'), false;
      o.faire((m) => M.proposer(m, v));
      const ok = o.m().resolues.includes('mystere') && Math.abs(v - 8) <= 0.1;
      o.dire(ok ? 'Juste : f′ = 12,5 cm, donc C = 8 δ.' : 'Ce n’est pas la bonne vergence : mesure f′ au poste « Foyer », puis calcule 1 ÷ f′ avec f′ en mètres.', ok ? 'succes' : 'attention');
      return ok;
    },
  };
}
const RAIL = ({ a, id, nom, v, min = 0 }) => <Curseur id={id} nom={nom} valeur={v} texte={`${fr(v)} cm`} min={min} max={M.RAIL} pas={0.5} onChange={(x) => a.placer(id, x)} />;

export default fabriquerKit({
  moteur: moteurLentilles,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a, extra }) =>
    m.poste === 'oeil'
      ? [['loin', 'Regarder le tableau', Eye, () => a.regarder('loin'), m.vue === 'loin'], ['pres', 'Regarder le livre', BookOpen, () => a.regarder('pres'), m.vue === 'pres'], '|', ['prescrire', 'Prescrire ce verre', Glasses, a.prescrire]]
      : [
          ['suivante', 'Changer de lentille', Sparkles, () => a.suivante()],
          ['rayons', 'Rayons', Lightbulb, a.rayons, extra.rayons !== false],
          m.poste === 'image' && ['ecran', 'Voir l’écran', ScanEye, () => a.vue('ecran'), extra.vue === 'ecran'],
          m.poste === 'image' && ['loupe', 'Regarder dans la lentille', ZoomIn, () => a.vue('loupe'), extra.vue === 'loupe'],
        ],
  frise: ({ m, r }) => [m.poste === 'foyer' ? 'Où la lentille rassemble-t-elle la lumière ?' : m.poste === 'image' ? 'Une image nette sur l’écran' : M.PATIENTS[m.patient].plainte, r.message],
  cartes: ({ m, r }) => {
    const i = r.image;
    if (m.poste === 'foyer')
      return [['ecran', MoveHorizontal, 'Lentille-écran', 'lu sur le rail', `${fr(i.e)} cm`], ['tache', Target, 'Diamètre de la tache', 'lu sur l’écran', `${fr(r.tache, 1)} cm`]];
    if (m.poste === 'image')
      return [['oa', Ruler, 'Objet-lentille OA', 'lu sur le rail', `${fr(i.OA)} cm`], ['ecran', MoveHorizontal, 'Lentille-écran', 'lu sur le rail', `${fr(i.e)} cm`], ['taille', Target, 'Taille de l’image', i.nette ? 'lue sur l’écran' : 'image à mettre au point', i.nette ? `${fr(i.taille, 1)} cm` : '—'], ['gamma', ZoomIn, 'Image ÷ objet', 'objet de 6 cm', i.nette ? fr(i.taille / M.AB) : '—']];
    return [['verre', Glasses, 'Verre d’essai', 'devant l’œil', m.verre === 0 ? 'aucun' : `${signe(m.verre)} δ`], ['effort', Eye, 'Effort de l’œil', 'accommodation', `${fr(r.vision.effort)} δ`], ['nette', Target, 'Vision', m.vue === 'loin' ? 'tableau, à 5 m' : 'livre, à 33 cm', r.vision.nette ? 'nette' : 'floue']];
  },
  reglages: ({ m, a, extra }) => (
    <>
      <Choix id="poste" nom="Poste" valeur={m.poste} options={POSTES} onChange={a.poste} />
      {m.poste !== 'oeil' && (
        <>
          <Choix id="lentille" nom="Lentille" valeur={m.lentille} options={Object.entries(M.LENTILLES).map(([k, l]) => [k, l.nom])} onChange={(v) => a.lentille(v)} />
          {m.poste === 'image' && <Choix id="objet" nom="Objet" valeur={m.objet} options={[['lettre', 'Lettre F lumineuse'], ['bougie', 'Flamme de bougie']]} onChange={a.objet} />}
          {m.poste === 'image' && <RAIL a={a} id="xo" nom="Position de l’objet" v={m.xo} />}
          <RAIL a={a} id="xl" nom="Position de la lentille" v={m.xl} />
          <RAIL a={a} id="xe" nom="Position de l’écran" v={m.xe} />
          {m.lentille === 'x' && <Saisie champs={[['vergence', 'Vergence trouvée (δ)', 'decimal']]} bouton="Vérifier" geste="verifier" onValide={(v) => a.proposer(lire(v.vergence))} />}
        </>
      )}
      {m.poste === 'oeil' && (
        <>
          <Choix id="patient" nom="Personne" valeur={m.patient} options={Object.entries(M.PATIENTS).map(([k, p]) => [k, k === 'temoin' ? p.nom : `${p.nom}, ${p.age} ans`])} onChange={a.patient} />
          <Curseur id="verre" nom="Verre d’essai" valeur={m.verre} texte={m.verre === 0 ? 'sans verre' : `${signe(m.verre)} δ`} min={-4} max={4} pas={1} onChange={a.verre} />
          <Choix id="trouble" nom="Défaut de l’œil" valeur={extra.trouble ?? 'aucun'} options={Object.entries(M.TROUBLES)} onChange={a.trouble} />
        </>
      )}
    </>
  ),
  objet: (m) => ({ foyer: 'lampe-faisceau', image: 'objet-lumineux', oeil: 'maquette-oeil' })[m.poste],
  schemaTitre: 'Convergente ou divergente ?',
  schema: () => (
    <>
      <svg viewBox="0 0 220 110" className="gf-schema" role="img" aria-label="La lentille convergente rassemble les rayons, la lentille divergente les écarte">
        <g stroke="#e08a00" strokeWidth="2" fill="none">
          <path d="M6 25H46L96 50M6 50H100M6 75H46L96 50" />
          <path d="M118 25H158L212 6M118 50H214M118 75H158L212 94" />
        </g>
        <path d="M46 10c9 25 9 55 0 80c-9-25-9-55 0-80z" fill="#9ed8f3" stroke="#2f7fd6" strokeWidth="2" opacity=".85" />
        <path d="M150 10h16c-6 25-6 55 0 80h-16c6-25 6-55 0-80z" fill="#c5e8f8" stroke="#2f7fd6" strokeWidth="2" opacity=".85" />
        <circle cx="96" cy="50" r="4" fill="#d92d20" />
        <text x="98" y="68" fontSize="12" fontWeight="700" textAnchor="middle" fill="#d92d20">F′</text>
        <text x="46" y="106" fontSize="11" fontWeight="700" textAnchor="middle" fill="#1553c1">bords minces</text>
        <text x="158" y="106" fontSize="11" fontWeight="700" textAnchor="middle" fill="#1553c1">bords épais</text>
      </svg>
      <p className="gd-note">Vergence : C = 1 ÷ f′, en dioptries (δ), avec f′ en mètres. C est négative pour une lentille divergente.</p>
    </>
  ),
  libre: 'Mode libre : monte la lentille de ton choix et cherche où se forme l’image.',
});
