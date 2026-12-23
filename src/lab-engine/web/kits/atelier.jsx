'use client';
// Fabrique de kits (4e) : un atelier décrit ses gestes, ses boutons, ses mesures et ses réglages en
// données ; la boîte à matériel, la barre d'outils, la frise et les cartes sont les mêmes partout.
import { useStore } from 'zustand';
import { equipement } from '@/lab-engine/equipement/catalogue';
import { Presentation } from '../circuit/Reglages';
import { Bouton, Carte, Frise, Materiel, Separateur } from './commun';

/** Raccourcis donnés aux gestes d'un atelier. */
function outiller(store) {
  const get = () => store.getState();
  return {
    get,
    m: () => get().montage,
    r: () => get().resultat,
    extra: () => get().extra,
    faire: (f) => get().modifier(typeof f === 'function' ? f : () => f),
    dire: (texte, niveau = 'info') => get().annoncer(niveau, texte),
    ui: (patch) => get().ui({ extra: { ...get().extra, ...patch } }),
    voir: (id) => get().voir(id),
  };
}

/**
 * - `gestes(o)` : actions de l'élève ; `o.auMateriel(id)` est appelé quand il touche un matériel ;
 * - `outils(c)` : liste de [id, libellé, icône, action, enfoncé, désactivé] ou '|' ;
 * - `frise(c)` : [titre, note] ; `cartes(c)` : liste de [id, icône, titre, source, valeur] ;
 * - `reglages(c)` : JSX ; `objet(m)` : matériel présenté quand rien n'est choisi ;
 * où c = { m, r, extra, a (actions), selection }.
 */
export function fabriquerKit({ moteur, Vue3D, Vue2D, gestes, outils, frise, cartes, reglages, objet, schema, schemaTitre = 'À retenir', libre, graphique = false, evolution = false, mesure }) {
  const useAtelier = (store, actions) => {
    const m = useStore(store, (s) => s.montage);
    const r = useStore(store, (s) => s.resultat);
    const extra = useStore(store, (s) => s.extra);
    const selection = useStore(store, (s) => s.selection);
    return { m, r, extra, selection, a: actions };
  };
  function Outils({ store, actions }) {
    const c = useAtelier(store, actions);
    return (
      <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes de l’atelier">
        {outils(c)
          .filter(Boolean)
          .map((o, i) => (o === '|' ? <Separateur key={`s${i}`} /> : <Bouton key={o[0]} id={o[0]} label={o[1]} Icon={o[2]} onClick={o[3]} on={o[4]} desactive={o[5]} />))}
      </div>
    );
  }
  function EnCours({ store, actions }) {
    const [titre, note] = frise(useAtelier(store, actions));
    return <Frise titre={titre} note={note} />;
  }
  function MesuresDirectes({ store, actions }) {
    return cartes(useAtelier(store, actions))
      .filter(Boolean)
      .map(([id, Icon, titre, source, valeur]) => <Carte key={id} {...{ id, Icon, titre, source, valeur }} />);
  }
  function Reglages({ store, actions }) {
    const c = useAtelier(store, actions);
    return (
      <div className="rg">
        <div className="rg-bloc">{reglages(c)}</div>
        <Presentation type={c.selection && equipement(c.selection) ? c.selection : objet(c.m)} />
      </div>
    );
  }
  return {
    moteur,
    Vue3D,
    commandes: true,
    Vue2D,
    creerInteractions: (store) => {
      const o = outiller(store);
      const api = gestes(o);
      return {
        ...api,
        voir(id) {
          o.voir(id);
          o.get().ui({ selection: id });
          api.auMateriel?.(id);
        },
      };
    },
    Boite: Materiel,
    Outils,
    EnCours,
    MesuresDirectes,
    Reglages,
    Schema: ({ etat }) => schema(etat),
    schemaTitre,
    apresEnregistrement: (store) => (x) => store.getState().annoncer('info', `Mesure n° ${x.n} : ${mesure ? mesure(x.donnees) : (x.donnees?.texte ?? '')}.`),
    graphique,
    evolution,
    libre,
    /** Textes calculés, lus aussi par les tests. */
    textes: { outils, frise, cartes },
  };
}

/** Liste déroulante des réglages : `options` = [[valeur, libellé], …]. */
export function Choix({ id, nom, valeur, options, onChange }) {
  return (
    <label className="gf-angle-cible">
      <span>{nom}</span>
      <select value={String(valeur)} data-reglage={id} onChange={(e) => onChange(options.find(([v]) => String(v) === e.target.value)[0])}>
        {options.map(([v, l]) => (
          <option key={v} value={String(v)}>
            {l}
          </option>
        ))}
      </select>
    </label>
  );
}

/** Petit formulaire : champs = [[id, libellé], …] ; `onValide(valeurs)` renvoie true pour vider. */
export function Saisie({ champs, bouton, geste, onValide, defauts = {} }) {
  return (
    <form
      className="gf-angle-cible sr-saut"
      onSubmit={(e) => {
        e.preventDefault();
        const f = e.currentTarget;
        const v = Object.fromEntries(champs.map(([id]) => [id, f.elements[id].value]));
        if (onValide(v)) f.reset();
      }}
    >
      {champs.map(([id, nom, mode = 'text']) => (
        <label key={id}>
          <span>{nom}</span>
          <input name={id} type="text" inputMode={mode} defaultValue={defauts[id] ?? ''} data-reglage={id} autoComplete="off" />
        </label>
      ))}
      <button type="submit" className="lb-outil" data-geste={geste}>
        {bouton}
      </button>
    </form>
  );
}

/** Saisie d'une fraction : numérateur au-dessus, dénominateur en dessous. */
export function SaisieFraction({ id, nom, bouton, geste, unite = '', onValide }) {
  return (
    <form
      className="gf-angle-cible sr-saut at-fraction"
      onSubmit={(e) => {
        e.preventDefault();
        const f = e.currentTarget;
        const [n, d] = ['n', 'd'].map((k) => String(f.elements[k].value).replace(/\s/g, '').replace('−', '-'));
        if (onValide(n === '' ? NaN : Number(n), d === '' ? 1 : Number(d))) f.reset();
      }}
    >
      <span>{nom}</span>
      <span className="at-frac">
        <input name="n" type="text" inputMode="text" size={4} aria-label={`${nom}, numérateur`} data-reglage={`${id}-n`} autoComplete="off" />
        <input name="d" type="text" inputMode="numeric" size={4} aria-label={`${nom}, dénominateur`} data-reglage={`${id}-d`} autoComplete="off" />
      </span>
      {unite && <span>{unite}</span>}
      <button type="submit" className="lb-outil" data-geste={geste}>
        {bouton}
      </button>
    </form>
  );
}
