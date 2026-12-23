'use client';
// Vue 2D légère de l'atelier d'anatomie : planche dessinée à partir des mêmes sculptures que la 3D
// (scripts/sculpture/planches.mjs). Chaque os, organe ou muscle se touche comme en 3D.
import { useEffect, useState } from 'react';
import { useStore } from 'zustand';
import * as M from '@/lab-engine/models/anatomie/modele';

const cache = new Map();
function usePlanche(id) {
  const [etat, setEtat] = useState({ id: null, p: null, erreur: false });
  useEffect(() => {
    let vivant = true;
    if (!cache.has(id)) {
      const q = fetch(`/modeles/anatomie/${id}.json`).then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json();
      });
      q.catch(() => cache.delete(id));
      cache.set(id, q);
    }
    cache.get(id).then(
      (p) => vivant && setEtat({ id, p, erreur: false }),
      () => vivant && setEtat({ id, p: null, erreur: true }),
    );
    return () => {
      vivant = false;
    };
  }, [id]);
  return etat.id === id ? etat : { p: null, erreur: false };
}

export default function Vue2D({ store, actions }) {
  const s = useStore(store, (x) => x.montage);
  const bpm = useStore(store, (x) => x.resultat.bpm);
  const isoler = useStore(store, (x) => !!x.extra?.isoler);
  const { p, erreur } = usePlanche(s.animal);
  const a = M.animal(s.animal);
  if (erreur) return <p className="lb-chargement">La planche de cet animal n’a pas pu être chargée. Vérifie ta connexion, puis choisis-le à nouveau.</p>;
  if (!p) return <div className="lb-chargement">Chargement de la planche…</div>;
  const q = s.quiz.question;
  const choisi = q ? q.partie : s.selection;
  const c = s.couche;
  const corps = c === 'entier';
  const groupes = c === 'transparent' ? ['squelette', 'organes'] : [c];
  const forme = (g) => (x) => {
    const fiche = M.partie(s.animal, c, x.id);
    const on = x.id === choisi;
    return (
      <path
        key={`${g}-${x.id}`}
        d={x.d}
        data-partie2d={x.id}
        className={`an2-piece${on ? ' is-choisi' : ''}${corps ? ' is-zone' : ''}${choisi && isoler && !on ? ' is-efface' : ''}${x.id === 'coeur' ? ' an2-coeur' : ''}`}
        style={{ fill: corps ? undefined : (x.c ?? 'transparent'), fillOpacity: x.voile ? 0.28 : undefined, animationDuration: x.id === 'coeur' ? `${60 / bpm}s` : undefined }}
        onClick={fiche && !q ? () => actions.toucher(x.id) : undefined}
      >
        {!q && fiche && <title>{fiche.nom}</title>}
      </path>
    );
  };
  return (
    <div className="an2" data-vue2d={s.animal}>
      <svg viewBox={`0 0 ${p.w} ${p.h}`} role="img" aria-label={`${a.nom} : ${M.NOM_COUCHE[c].toLowerCase()}`} preserveAspectRatio="xMidYMid meet">
        <image href={`/modeles/anatomie/${s.animal}.webp`} width={p.w} height={p.h} opacity={corps ? 1 : c === 'organes' ? 0.38 : c === 'muscles' ? 0 : 0.14} />
        <path d={p.silhouette} className="an2-silhouette" />
        {groupes.map((g) => (
          <g key={g} opacity={c === 'transparent' && g === 'squelette' ? 0.55 : 1}>
            {p[g].map(forme(g))}
          </g>
        ))}
      </svg>
      <p className="an2-titre">
        {a.nom} · {M.NOM_COUCHE[c].toLowerCase()} · {s.animal === 'grenouille' ? 'vu de dessus' : 'vu de côté'}
      </p>
    </div>
  );
}
