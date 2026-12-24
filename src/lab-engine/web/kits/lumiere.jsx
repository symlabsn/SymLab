'use client';
// Kit « sources et récepteurs de lumière » (PC 4e, P6).
import dynamic from 'next/dynamic';
import { ArrowRight, Eye, EyeOff, Flashlight, Lamp, Lightbulb, MoonStar, MoveHorizontal, NotebookPen, Power, RefreshCw, Square, Sun } from 'lucide-react';
import { moteurLumiere } from '@/lab-engine/models/lumiere/moteur';
import * as M from '@/lab-engine/models/lumiere/modele';
import { fr } from '@/lab-engine/core/atelier';
import Vue2D from '../lumiere/Vue2D';
import { Choix, fabriquerKit } from './atelier';
import { Curseur, Puces } from './commun';

const Scene3D = dynamic(() => import('../lumiere/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });
const majuscule = (t) => t[0].toUpperCase() + t.slice(1);
const suivantDans = (l, x) => l[(l.indexOf(x) + 1) % l.length];

function gestes(o) {
  const regler = (p) => o.faire((m) => M.regler(m, p));
  const direObjet = () => {
    const [m, r] = [o.m(), o.r()];
    const x = M.objetDe(m.objet);
    if (!x) return o.dire('Choisis un objet sur l’étagère.');
    if (m.plafond) return o.dire(`${majuscule(x.nom)} : on le voit, mais la salle est éclairée. Éteins le plafonnier pour savoir s’il produit sa propre lumière.`);
    if (x.commande && !m.allume) return o.dire(`${majuscule(x.nom)} : invisible tant qu’on ne l’allume pas. Allume l’objet et regarde encore.`);
    return o.dire(r.visible ? `${majuscule(x.nom)} : visible dans le noir complet. De la lumière est produite ici.` : `${majuscule(x.nom)} : invisible dans le noir complet.`, 'succes');
  };
  const direRecepteur = () => o.dire(`${majuscule(M.recepteurDe(o.m().recepteur).nom)} à ${o.m().d} cm de la lampe : ${fr(o.r().E, 0)} lx, ${o.r().texteV}.`);
  const a = {
    poste(p) {
      if (p !== o.m().poste) regler({ poste: p, plafond: p === 'noir' });
      o.ui({ parLOeil: false });
      if (p === 'noir') direObjet();
      else if (p === 'oeil') o.dire('Où la lumière passe-t-elle ? Déplace la torche et le carton, prévois ce que voit l’œil, puis vérifie.');
      else direRecepteur();
    },
    plafonnier() {
      o.voir('plafonnier-salle');
      regler({ plafond: !o.m().plafond });
      if (o.m().poste === 'noir') return direObjet();
      if (o.m().poste === 'recepteurs') return direRecepteur();
      return o.dire(o.m().plafond ? 'Le plafonnier éclaire toute la salle, donc aussi la balle.' : 'Plafonnier éteint.');
    },
    objet(id) {
      o.voir('etagere-objets');
      const x = M.objetDe(id);
      regler({ poste: 'noir', objet: o.m().objet === id ? null : id, allume: false });
      if (o.m().objet && x.commande && !o.m().plafond) return o.dire(`${majuscule(x.nom)} : rien ne brille encore. Allume l’objet.`);
      return direObjet();
    },
    suivant: () => a.objet(suivantDans(M.OBJETS.map((x) => x.id), o.m().objet)),
    allumer() {
      const x = M.objetDe(o.m().objet);
      if (!x) return o.dire('Choisis d’abord un objet.', 'attention');
      if (!x.commande) return o.dire(x.classe === 'secondaire' ? `${majuscule(x.nom)} : rien à allumer, cet objet ne produit pas de lumière.` : `${majuscule(x.nom)} : pas d’interrupteur, la lumière est naturelle.`);
      regler({ allume: !o.m().allume });
      return direObjet();
    },
    classer(c) {
      const x = M.objetDe(o.m().objet);
      if (!x) return o.dire('Choisis d’abord un objet.', 'attention');
      if (!o.m().testes.includes(x.id)) return o.dire(x.commande ? 'Observe-le d’abord dans le noir complet, allumé.' : 'Observe-le d’abord dans le noir complet.', 'attention');
      o.faire((m) => M.classer(m, x.id, c));
      const ok = c === x.classe;
      return o.dire(ok ? `Oui. ${x.dit}` : `Pas tout à fait. ${M.primaire(x) ? 'Il était visible dans le noir : il produit sa lumière. Est-elle naturelle, ou fabriquée par l’être humain ?' : 'Il était invisible dans le noir complet.'}`, ok ? 'succes' : 'attention');
    },
    viser(v) {
      o.voir('torche-bras');
      regler({ poste: 'oeil', visee: v });
      o.dire({ eteinte: 'Torche éteinte.', balle: 'La torche éclaire la balle.', mur: 'La torche éclaire le mur blanc, qui renvoie de la lumière dans toute la salle.' }[v]);
    },
    toucherTorche: () => a.viser(suivantDans(M.VISEES.map((v) => v[0]), o.m().visee)),
    carton(c) {
      o.voir('carton-noir');
      regler({ poste: 'oeil', carton: c });
      o.dire({ aucun: 'Carton retiré.', avant: 'Le carton est entre la torche et la balle.', apres: 'Le carton est entre la balle et l’œil.' }[c]);
    },
    toucherCarton: () => a.carton(suivantDans(M.CARTONS.map((v) => v[0]), o.m().carton)),
    prevoir(dit) {
      o.faire((m) => M.prevoir(m, dit));
      const e = M.essaiEnCours(o.m());
      const pourquoi = e.vu ? 'de la lumière renvoyée par la balle entre dans l’œil' : o.m().carton === 'apres' ? 'le carton arrête la lumière qui va de la balle à l’œil' : 'la balle ne reçoit aucune lumière';
      o.dire(`${e.juste ? 'Bien prévu' : 'Non'} : ${pourquoi}.`, e.juste ? 'succes' : 'attention');
    },
    sens(s) {
      if (!s) return;
      o.faire((m) => ({ ...m, sens: s }));
      o.dire(s === 'source' ? 'Oui : la lumière part de la source, arrive sur l’objet, puis entre dans l’œil.' : 'Non : l’œil ne lance rien. Dans le noir complet, un œil ouvert ne voit pas la balle.', s === 'source' ? 'succes' : 'attention');
    },
    parLOeil() {
      regler({ poste: 'oeil' });
      o.ui({ parLOeil: !o.extra().parLOeil });
      o.dire(o.extra().parLOeil ? 'Tu regardes à la place de l’œil.' : 'Retour à la vue d’ensemble.');
    },
    trajets: () => o.faire((m) => ({ ...m, trajets: !m.trajets })),
    recepteur(id) {
      o.voir('recepteurs-quatre');
      regler({ poste: 'recepteurs', recepteur: id });
      direRecepteur();
    },
    autreRecepteur: () => a.recepteur(suivantDans(M.RECEPTEURS.map((x) => x.id), o.m().recepteur)),
    distance(d) {
      o.voir('lampe-rail');
      regler({ poste: 'recepteurs', d: Math.min(M.D_MAX, Math.max(M.D_MIN, d)) });
      direRecepteur();
    },
    rapprocher: () => a.distance(o.m().d - 10),
    eloigner: () => a.distance(o.m().d + 10),
    toucherLampe() {
      o.voir('lampe-rail');
      regler({ poste: 'recepteurs', lampe: !o.m().lampe });
      direRecepteur();
    },
    noter() {
      o.voir('luxmetre-ecran');
      o.faire(M.noter);
      const n = o.m().notes.filter((x) => x.id === o.m().recepteur).length;
      o.dire(`Noté : ${fr(o.r().E, 0)} lx, ${o.r().texteV}. ${n > 1 ? `${n} points pour ce récepteur.` : 'Change la distance et note encore.'}`, 'succes');
    },
    effet(e) {
      if (!e) return;
      const x = M.recepteurDe(o.m().recepteur);
      o.faire((m) => ({ ...m, effets: { ...m.effets, [x.id]: e } }));
      const ok = e === x.effet;
      o.dire(ok ? `Oui : pour ce récepteur (${x.nom}), la lumière ${M.EFFETS.find((k) => k[0] === e)[1]}.` : 'Observe ce qui change quand tu rapproches la lampe.', ok ? 'succes' : 'attention');
    },
    auMateriel(id) {
      const p = { 'etagere-objets': 'noir', 'torche-bras': 'oeil', 'ballon-jaune': 'oeil', 'oeil-modele': 'oeil', 'carton-noir': 'oeil', 'mur-blanc': 'oeil', 'lampe-rail': 'recepteurs', 'recepteurs-quatre': 'recepteurs', 'luxmetre-ecran': 'recepteurs' }[id];
      if (p && p !== o.m().poste) a.poste(p);
    },
  };
  return a;
}

export default fabriquerKit({
  moteur: moteurLumiere,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, r, extra, a }) => {
    const x = M.objetDe(m.objet);
    return [
      ['poste-noir', 'Chambre noire', MoonStar, () => a.poste('noir'), m.poste === 'noir'],
      ['poste-oeil', 'De l’objet à l’œil', Eye, () => a.poste('oeil'), m.poste === 'oeil'],
      ['poste-recepteurs', 'Récepteurs', Sun, () => a.poste('recepteurs'), m.poste === 'recepteurs'],
      '|',
      ['plafonnier', m.plafond ? 'Éteindre le plafonnier' : 'Allumer le plafonnier', Lamp, a.plafonnier, m.plafond],
      ...(m.poste === 'noir'
        ? [
            ['objet-suivant', 'Objet suivant', RefreshCw, a.suivant],
            ['allumer', m.allume ? 'Éteindre l’objet' : 'Allumer l’objet', Power, a.allumer, m.allume],
            '|',
            ...M.CLASSES.map(([id, nom]) => [`classe-${id}`, majuscule(nom), null, () => a.classer(id), !!x && m.classement[x.id] === id]),
          ]
        : m.poste === 'oeil'
          ? [
              ['torche', 'Orienter la torche', Flashlight, a.toucherTorche, m.visee !== 'eteinte'],
              ['carton', 'Déplacer le carton', Square, a.toucherCarton, m.carton !== 'aucun'],
              '|',
              ['prevoir-vu', 'Je prévois : balle vue', Eye, () => a.prevoir(true)],
              ['prevoir-non', 'Je prévois : balle non vue', EyeOff, () => a.prevoir(false)],
              '|',
              ['par-oeil', 'Regarder à la place de l’œil', Eye, a.parLOeil, !!extra.parLOeil],
              ['trajets', 'Trajet de la lumière', ArrowRight, a.trajets, m.trajets],
            ]
          : [
              ['recepteur-suivant', 'Récepteur suivant', RefreshCw, a.autreRecepteur],
              ['rapprocher', 'Rapprocher la lampe', MoveHorizontal, a.rapprocher, false, m.d <= M.D_MIN],
              ['eloigner', 'Éloigner la lampe', MoveHorizontal, a.eloigner, false, m.d >= M.D_MAX],
              ['lampe', m.lampe ? 'Éteindre la lampe' : 'Allumer la lampe', Lightbulb, a.toucherLampe, m.lampe],
              ['noter', 'Noter la mesure', NotebookPen, a.noter],
            ]),
    ].filter((g) => g && r);
  },
  frise: ({ m, r }) => {
    const x = M.objetDe(m.objet);
    if (m.poste === 'noir') return [x ? majuscule(x.nom) : 'Plateau vide', x ? `${m.plafond ? 'salle éclairée' : 'noir complet'} : objet ${r.visible ? 'visible' : 'invisible'}` : 'choisis un objet sur l’étagère'];
    if (m.poste === 'oeil') return [M.VISEES.find((v) => v[0] === m.visee)[1].replace(/^t/, 'T'), M.CARTONS.find((v) => v[0] === m.carton)[1]];
    return [`${majuscule(M.recepteurDe(m.recepteur).nom)}, lampe à ${m.d} cm`, `${fr(r.E, 0)} lx : ${r.texteV}`];
  },
  cartes: ({ m, r }) => [
    m.poste === 'recepteurs' ? ['eclairement', Sun, 'Éclairement', 'luxmètre, au niveau du récepteur', `${fr(r.E, 0)} lx`] : ['classes', MoonStar, 'Objets bien classés', 'après observation dans le noir', `${M.bienClasses(m.classement).length} sur ${M.OBJETS.length}`],
    m.poste === 'recepteurs' ? ['reponse', Lightbulb, majuscule(M.recepteurDe(m.recepteur).grandeur), M.recepteurDe(m.recepteur).nom, r.texteV] : ['essais', Eye, 'Prévisions justes', 'situations différentes', `${m.essais.filter((e) => e.juste).length} sur ${m.essais.length}`],
    ['effets', Power, 'Effets reconnus', 'quatre récepteurs', `${M.effetsJustes(m.effets).length} sur 4`],
  ],
  reglages: ({ m, a }) => (
    <>
      <Choix id="poste" nom="Poste" valeur={m.poste} options={[['noir', 'Chambre noire'], ['oeil', 'De l’objet à l’œil'], ['recepteurs', 'Récepteurs']]} onChange={a.poste} />
      {m.poste === 'noir' && <Puces attribut="objet" options={M.OBJETS.map((x) => [x.id, x.nom])} valeur={m.objet} onChange={a.objet} />}
      {m.poste === 'oeil' && (
        <>
          <Choix id="visee" nom="Torche" valeur={m.visee} options={M.VISEES} onChange={a.viser} />
          <Choix id="carton" nom="Carton noir" valeur={m.carton} options={M.CARTONS} onChange={a.carton} />
          <Choix id="sens" nom="Dans quel sens va la lumière ?" valeur={m.sens ?? ''} options={[['', '…'], ['source', 'de la source à l’objet, puis à l’œil'], ['oeil', 'de l’œil vers l’objet']]} onChange={a.sens} />
        </>
      )}
      {m.poste === 'recepteurs' && (
        <>
          <Choix id="recepteur" nom="Récepteur" valeur={m.recepteur} options={M.RECEPTEURS.map((x) => [x.id, x.nom])} onChange={a.recepteur} />
          <Curseur id="distance" nom="Distance de la lampe" valeur={m.d} min={M.D_MIN} max={M.D_MAX} pas={5} texte={`${m.d} cm`} onChange={a.distance} />
          <Choix id="effet" nom="Ici, la lumière…" valeur={m.effets[m.recepteur] ?? ''} options={[['', '…'], ...M.EFFETS]} onChange={a.effet} />
        </>
      )}
    </>
  ),
  objet: (m) => ({ noir: 'etagere-objets', oeil: 'oeil-modele', recepteurs: 'recepteurs-quatre' })[m.poste],
  schemaTitre: 'Voir un objet',
  schema: () => (
    <>
      <svg viewBox="0 0 250 104" className="gf-schema" role="img" aria-label="La lumière va de la source à l’objet, puis à l’œil">
        <circle cx="34" cy="34" r="15" fill="#ffd24a" stroke="#c98a12" strokeWidth="2" />
        <path d="M34 12v-7M34 63v-7M12 34h-7M63 34h-7M18 18l-5-5M50 18l5-5M18 50l-5 5M50 50l5 5" stroke="#e0a21c" strokeWidth="2.5" />
        <rect x="106" y="56" width="32" height="24" rx="3" fill="#8fb8ea" stroke="#1553c1" strokeWidth="2" />
        <path d="M196 34q18 -20 36 0q-18 20 -36 0z" fill="#fff" stroke="#6f452a" strokeWidth="2.5" />
        <circle cx="211" cy="34" r="7" fill="#5a3216" />
        <path d="M52 41L98 62M144 62L190 42" stroke="#e08a00" strokeWidth="3" />
        <path d="M104 65l-13 -1l5 -9zM197 39l-13 0l5 9z" fill="#e08a00" />
        <text x="34" y="88" fontSize="10.5" fontWeight="800" textAnchor="middle">source primaire</text>
        <text x="122" y="96" fontSize="10.5" fontWeight="800" textAnchor="middle">source secondaire</text>
        <text x="214" y="70" fontSize="10.5" fontWeight="800" textAnchor="middle">récepteur</text>
      </svg>
      <p className="gd-note">Une source primaire produit la lumière qu’elle émet. Une source secondaire renvoie une partie de la lumière qu’elle reçoit. On voit un objet quand de la lumière venant de lui entre dans l’œil.</p>
    </>
  ),
  libre: 'Mode libre : observe les dix objets, invente des situations et compare les récepteurs.',
});
