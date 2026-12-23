'use client';
// Kit « enquête et statistique » (Maths 4e, A6).
import dynamic from 'next/dynamic';
import { BarChart3, CircleDot, MessageCircleQuestion, PieChart, Sigma, Users } from 'lucide-react';
import { moteurEnquete } from '@/lab-engine/models/enquete/moteur';
import * as M from '@/lab-engine/models/enquete/modele';
import { fr, lire } from '@/lab-engine/core/atelier';
import Vue2D from '../enquete/Vue2D';
import { Choix, Saisie, fabriquerKit } from './atelier';

const Scene3D = dynamic(() => import('../enquete/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la scène en 3D…</div> });

function gestes(o) {
  const s = () => o.r().serie;
  const a = {
    interroger(i = o.m().vus.indexOf(false)) {
      o.voir('eleves-enquete');
      if (i < 0) return o.dire('Tous les élèves ont répondu.');
      o.faire((m) => M.interroger(m, i));
      return o.dire(`Réponse de l’élève n° ${i + 1} : ${s().modalites[o.m().donnees[i]]}. Un bâton de plus au tableau.`);
    },
    tous() {
      o.voir('tableau-depouillement');
      o.faire(M.interrogerTous);
      o.dire(`Dépouillement terminé : ${s().modalites.map((t, k) => `${t} ${o.m().effectifs[k]}`).join(', ')}. Contrôle : la somme des effectifs est ${o.r().total}.`, 'succes');
    },
    forme(f) {
      if (f !== 'cour') o.voir(f === 'cercle' ? 'corde-secteurs' : 'craie-sol');
      o.faire((m) => ({ ...m, forme: f }));
      if (f === 'colonnes') o.dire('Chaque élève prend place dans la colonne de sa réponse : la hauteur de la colonne est l’effectif.');
      if (f === 'cercle') o.dire('Le tour complet fait 360° pour tous les élèves ; chaque réponse reçoit un secteur proportionnel à son effectif.');
    },
    auMateriel(id) {
      if (id === 'craie-sol' && o.m().forme !== 'colonnes') a.forme('colonnes');
      if (id === 'corde-secteurs' && o.m().forme !== 'cercle') a.forme('cercle');
    },
    repondre(quoi, t, cible = 0) {
      const v = quoi === 'mode' ? Number(t) : lire(t);
      if (!Number.isFinite(v)) return o.dire('Écris un nombre.', 'attention'), false;
      if (!o.r().complet) return o.dire('Interroge d’abord tous les élèves.', 'attention'), false;
      o.faire((m) => M.repondre(m, quoi, v, cible));
      const ok = o.m().reponses[quoi].juste;
      const [e, N, nom] = [o.m().effectifs, o.r().total, s().modalites[cible]];
      const bien = {
        mode: () => `Oui : « ${s().modalites[v]} » a le plus grand effectif, ${e[v]}.`,
        moyenne: () => `Juste : la somme des valeurs divisée par ${N} donne ${fr(o.r().moyenne)}.`,
        frequence: () => `Juste : ${e[cible]} ÷ ${N} × 100, c’est ${fr(M.frequence(e, cible), 1)} %.`,
        angle: () => `Juste : 360 × ${e[cible]} ÷ ${N}, c’est ${fr(M.angle(e, cible), 1)}°.`,
        cumul: () => `Juste : ${v} élèves ont répondu ${nom} ou moins.`,
      };
      const aide = { mode: 'Le mode est la réponse la plus fréquente : cherche la plus grande colonne.', moyenne: 'Multiplie chaque valeur par son effectif, additionne, puis divise par l’effectif total.', frequence: 'Fréquence : effectif ÷ effectif total × 100.', angle: 'Angle : 360 × effectif ÷ effectif total.', cumul: 'Additionne les effectifs de cette valeur et de toutes les valeurs plus petites.' };
      o.dire(ok ? bien[quoi]() : aide[quoi], ok ? 'succes' : 'attention');
      return ok;
    },
    serie: (id) => o.faire((m) => M.ouvrir(m, id)),
    perso(v) {
      const e = ['e0', 'e1', 'e2', 'e3', 'e4'].map((k) => (String(v[k]).trim() === '' ? 0 : lire(v[k])));
      const n = M.seriePerso(o.m(), e);
      if (!n) return o.dire('Écris des effectifs entiers, pour un total de 4 à 24 élèves.', 'attention'), false;
      o.faire(n);
      o.dire(`Série de ${o.r().total} élèves prête.`, 'succes');
      return true;
    },
    cible: (k) => o.ui({ cible: k }),
  };
  return a;
}

export default fabriquerKit({
  moteur: moteurEnquete,
  Vue3D: Scene3D,
  Vue2D,
  gestes,
  outils: ({ m, a }) => [
    ['interroger', 'Interroger un élève', MessageCircleQuestion, () => a.interroger()],
    ['tous', 'Interroger tout le monde', Users, a.tous],
    '|',
    ['cour', 'Dans la cour', CircleDot, () => a.forme('cour'), m.forme === 'cour'],
    ['colonnes', 'Ranger en colonnes', BarChart3, () => a.forme('colonnes'), m.forme === 'colonnes'],
    ['cercle', 'Former le cercle', PieChart, () => a.forme('cercle'), m.forme === 'cercle'],
  ],
  frise: ({ m, r }) => [r.serie.question, r.complet ? `${r.total} réponses, caractère ${r.serie.type}` : `${m.vus.filter(Boolean).length} réponse(s) sur ${r.total}`],
  cartes: ({ m, r }) => [
    ['total', Users, 'Réponses recueillies', `population : ${r.total} élèves`, `${m.vus.filter(Boolean).length}`],
    ['effectifs', BarChart3, 'Effectifs', r.serie.modalites.join(' ; '), r.comptes.join(' ; ')],
    ['mode', CircleDot, 'Mode', 'la réponse la plus fréquente', m.reponses.mode?.juste ? r.serie.modalites[m.reponses.mode.v] : '—'],
    ['moyenne', Sigma, 'Moyenne', r.serie.valeurs ? 'somme des valeurs ÷ effectif total' : 'pas de moyenne : caractère qualitatif', m.reponses.moyenne?.juste ? fr(r.moyenne) : '—'],
  ],
  reglages: ({ m, r, a, extra }) => {
    const k = Math.min(extra.cible ?? 0, r.serie.modalites.length - 1);
    const nom = r.serie.modalites[k];
    return (
      <>
        <Choix id="serie" nom="Enquête" valeur={m.serie} options={[...M.SERIES.map((s) => [s.id, s.nom]), ['perso', 'Ma série']]} onChange={a.serie} />
        <Choix id="mode" nom="Le mode est" valeur={m.reponses.mode?.v ?? -1} options={[[-1, '…'], ...r.serie.modalites.map((t, i) => [i, t])]} onChange={(v) => v >= 0 && a.repondre('mode', v)} />
        <Choix id="cible" nom="Réponse étudiée" valeur={k} options={r.serie.modalites.map((t, i) => [i, t])} onChange={a.cible} />
        <Saisie key={`f${m.serie}${k}`} champs={[['v', `Fréquence de « ${nom} », en %`]]} bouton="Vérifier" geste="frequence" onValide={({ v }) => a.repondre('frequence', v, k)} />
        <Saisie key={`a${m.serie}${k}`} champs={[['v', `Angle du secteur « ${nom} », en °`]]} bouton="Vérifier" geste="angle" onValide={({ v }) => a.repondre('angle', v, k)} />
        {r.serie.valeurs && (
          <>
            <Saisie key={`c${m.serie}${k}`} champs={[['v', `Combien d’élèves ont ${nom} ou moins ?`]]} bouton="Vérifier" geste="cumul" onValide={({ v }) => a.repondre('cumul', v, k)} />
            <Saisie key={`m${m.serie}`} champs={[['v', 'Moyenne']]} bouton="Vérifier" geste="moyenne" onValide={({ v }) => a.repondre('moyenne', v)} />
          </>
        )}
        {m.serie === 'perso' && <Saisie champs={[0, 1, 2, 3, 4].map((i) => [`e${i}`, `${i}`])} bouton="Écrire mes effectifs" geste="perso" onValide={a.perso} />}
      </>
    );
  },
  objet: () => 'eleves-enquete',
  schemaTitre: 'Effectif, fréquence, angle',
  schema: () => (
    <>
      <table className="gd-tableau">
        <tbody>
          {[['Réponse', 'à pied', 'car', 'moto', 'charrette', 'Total'], ['Effectif', '12', '6', '4', '2', '24'], ['Fréquence', '50 %', '25 %', '16,7 %', '8,3 %', '100 %'], ['Angle', '180°', '90°', '60°', '30°', '360°']].map((l) => (
            <tr key={l[0]}>
              {l.map((c, i) => (i ? <td key={i}>{c}</td> : <th key={i}>{c}</th>))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="gd-note">Fréquence en % : effectif ÷ effectif total × 100. Angle : 360 × effectif ÷ effectif total. Le mode est la réponse la plus fréquente ; la moyenne se calcule seulement pour un caractère quantitatif.</p>
    </>
  ),
  libre: 'Mode libre : choisis une enquête ou écris ta propre série.',
});
