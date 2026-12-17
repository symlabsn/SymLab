'use client';
// Kit « laboratoire d'identification » (SVT 6e, L2) : collection naturaliste, loupe,
// radiographie, clé de détermination, arbre de classement et milieux de vie.
import dynamic from 'next/dynamic';
import { useStore } from 'zustand';
import { Bone, Bug, CheckCircle2, LocateFixed, MapPin, Search, Undo2, ZoomIn, ZoomOut } from 'lucide-react';
import { moteurClassification } from '@/lab-engine/models/classification/moteur';
import { CLE, MILIEUX, NOM_GROUPE, NOM_MILIEU, SPECIMENS, bienClasse, bienPlace, etape, groupeTrouve, specimen } from '@/lab-engine/models/classification/modele';
import { equipement } from '@/lab-engine/equipement/catalogue';
import Vue2D from '../classification/Vue2D';
import { creerInteractions } from '../classification/interactions';
import { Presentation } from '../circuit/Reglages';

const Scene3D = dynamic(() => import('../classification/Scene3D'), { ssr: false, loading: () => <div className="lb-chargement">Chargement de la collection naturaliste en 3D…</div> });
const MATERIEL = ['collection-naturaliste', 'loupe-collection', 'radiographie', 'cle-determination', 'maquette-milieux'];

function Materiel({ store, actions }) {
  const vus = useStore(store, (s) => s.vus);
  return (
    <div className="lb-boite" role="group" aria-label="Matériel">
      {MATERIEL.map((m) => (
        <button key={m} type="button" className={`lb-boite-item${vus.includes(m) ? ' is-vu' : ''}`} data-materiel={m} onClick={() => actions.voir(m)}>
          <span className={`am-icone cl-icone--${m}`} aria-hidden="true" />
          <span>{equipement(m)?.nomCourt ?? equipement(m)?.nom}</span>
        </button>
      ))}
    </div>
  );
}

function Outils({ store, actions, api }) {
  const c = useStore(store, (s) => s.montage);
  const b = (id, label, Icon, onClick, on) => (
    <button key={id} type="button" className={`lb-outil${on ? ' is-on' : ''}`} onClick={onClick} data-geste={id} aria-pressed={on === undefined ? undefined : on}>
      {Icon && <Icon size={17} aria-hidden="true" />}
      <span>{label}</span>
    </button>
  );
  return (
    <div className="lb-outils am-gestes" role="toolbar" aria-label="Gestes d’observation">
      {b('loupe', 'Loupe', Search, () => actions.couche('loupe'), c.loupe)}
      {b('radiographie', 'Radiographie', Bone, () => actions.couche('radiographie'), c.radiographie)}
      {b('revenir', 'Question précédente', Undo2, () => actions.revenir())}
      <span className="am-separateur" aria-hidden="true" />
      {b('zoom+', 'Zoomer', ZoomIn, () => api.current?.zoom(0.85))}
      {b('zoom-', 'Dézoomer', ZoomOut, () => api.current?.zoom(1.18))}
      {b('recentrer', 'Recentrer', LocateFixed, () => api.current?.recentrer())}
    </div>
  );
}

function MesuresDirectes({ store }) {
  const r = useStore(store, (s) => s.resultat);
  const c = useStore(store, (s) => s.montage);
  const s = r.courant ? specimen(r.courant) : null;
  const g = s ? groupeTrouve(c, s.id) : null;
  const carte = (id, Icon, titre, source, valeur) => (
    <div className="md-carte" data-mesure={id} key={id}>
      <span className="md-icone" aria-hidden="true">
        <Icon size={18} />
      </span>
      <div className="md-texte">
        <span className="md-titre">{titre}</span>
        <span className="md-source">{source}</span>
      </div>
      <output className="md-valeur" aria-live="polite">
        {valeur}
      </output>
    </div>
  );
  return (
    <>
      {carte('specimen', Bug, 'Spécimen observé', s ? `taille réelle ≈ ${String(s.tailleCm).replace('.', ',')} cm` : 'plateau vide', s ? s.nom : '—')}
      {carte('groupe', Search, 'Groupe trouvé', 'avec la clé', g ? NOM_GROUPE[g] : s ? 'clé en cours' : '—')}
      {carte('identifies', CheckCircle2, 'Bien identifiés', 'dans toute la collection', `${r.bilan.justes} / ${r.bilan.total}`)}
      {carte('places', MapPin, 'Bien placés', 'dans leur milieu', `${r.bilan.bienPlaces} / ${r.bilan.total}`)}
    </>
  );
}

/** Ligne d'un spécimen : ✓ / ✗ selon le classement, point vert s'il est bien placé. */
const marque = (c, id) => (groupeTrouve(c, id) ? (bienClasse(c, id) ? '✓' : '✗') : '');

function Cle({ c, actions }) {
  const s = c.courant ? specimen(c.courant) : null;
  if (!s) return <p className="gd-note">Touche un spécimen dans la collection (ou dans la liste ci-dessus) pour le poser sur le plateau d’observation.</p>;
  const reponses = c.reponses[s.id] ?? [];
  const n = etape(reponses);
  const q = CLE[n];
  const g = groupeTrouve(c, s.id);
  return (
    <div className="cl-cle" data-etape={n}>
      <ol className="cl-chemin">
        {reponses.map((r, i) => (
          <li key={i}>
            <span>{CLE[r.noeud].question}</span> <strong>{r.oui ? 'oui' : 'non'}</strong>
          </li>
        ))}
      </ol>
      {q ? (
        <div className="cl-question">
          <p>
            <strong>{q.question}</strong>
          </p>
          <div className="mi-choix">
            <button type="button" className="mi-bouton cl-oui" data-cle="oui" onClick={() => actions.repondre(true)}>
              Oui
            </button>
            <button type="button" className="mi-bouton cl-non" data-cle="non" onClick={() => actions.repondre(false)}>
              Non
            </button>
          </div>
        </div>
      ) : (
        <p className={`cl-resultat ${g && bienClasse(c, s.id) ? 'is-juste' : 'is-faux'}`} data-resultat={g ?? ''}>
          Groupe trouvé : <strong>{g ? NOM_GROUPE[g] : '—'}</strong> {bienClasse(c, s.id) ? '✓' : '✗ revois tes réponses'}
          <button type="button" className="mi-bouton" data-geste="recommencer-cle" onClick={() => actions.recommencerCle()}>
            Recommencer la clé
          </button>
        </p>
      )}
    </div>
  );
}

function Reglages({ store, actions }) {
  const c = useStore(store, (s) => s.montage);
  const sel = useStore(store, (s) => s.selection);
  const s = c.courant ? specimen(c.courant) : null;
  return (
    <div className="rg">
      <div className="rg-bloc">
        <p className="gd-note">
          <strong>Collection</strong> : touche un spécimen pour le poser sur le plateau.
        </p>
        <div className="cl-collection">
          {SPECIMENS.map((x) => (
            <button key={x.id} type="button" className={`cl-specimen${c.courant === x.id ? ' is-on' : ''}${bienPlace(c, x.id) ? ' is-place' : ''}`} data-specimen={x.id} onClick={() => actions.poser(x.id)} aria-pressed={c.courant === x.id}>
              <span className={`cl-vignette cl-vignette--${x.id}`} aria-hidden="true" />
              <span>{x.nom.replace(/ \(.*\)/, '')}</span>
              <span className="cl-marque">{marque(c, x.id)}</span>
            </button>
          ))}
        </div>
      </div>
      {s && (
        <div className="rg-bloc">
          <p className="gd-note">
            <strong>{s.nom}</strong> · taille réelle ≈ {String(s.tailleCm).replace('.', ',')} cm
          </p>
          {c.loupe ? (
            <ul className="cl-indices" aria-label="Caractères vus à la loupe">
              {s.indices.map((t) => (
                <li key={t}>{t}</li>
              ))}
              {c.radiographie && <li>{s.caracteres.colonne ? 'radiographie : colonne vertébrale' : 'radiographie : pas de squelette interne'}</li>}
            </ul>
          ) : (
            <p className="gd-note">Allume la loupe pour noter les caractères visibles{c.radiographie ? '' : ', et la radiographie pour voir le squelette'}.</p>
          )}
        </div>
      )}
      <div className="rg-bloc">
        <p className="gd-note">
          <strong>Clé de détermination</strong>
        </p>
        <Cle c={c} actions={actions} />
      </div>
      {s && (
        <div className="rg-bloc">
          <p className="gd-note">
            <strong>Milieu de vie</strong> : où vit cet animal ?
          </p>
          <div className="mi-choix">
            {MILIEUX.map((m) => (
              <button key={m} type="button" className={`mi-bouton${c.milieux[s.id] === m ? ' is-on' : ''}`} data-milieu={m} onClick={() => actions.placer(m)}>
                {NOM_MILIEU[m]}
              </button>
            ))}
          </div>
        </div>
      )}
      <Presentation type={sel && equipement(sel) ? sel : 'collection-naturaliste'} />
    </div>
  );
}

/** Arbre de classement : groupes emboîtés, avec les spécimens rangés par l'élève. */
export function ArbreClassement({ c }) {
  const puces = (groupe) =>
    SPECIMENS.filter((x) => groupeTrouve(c, x.id) === groupe).map((x) => (
      <span key={x.id} className={`cl-puce ${bienClasse(c, x.id) ? 'is-juste' : 'is-faux'}${c.courant === x.id ? ' is-courant' : ''}`}>
        {bienClasse(c, x.id) ? '✓' : '✗'} {x.nom.replace(/ \(.*\)/, '')}
      </span>
    ));
  const g = (groupe, critere) => (
    <li key={groupe} className="cl-groupe" data-groupe={groupe}>
      <span className="cl-nom-groupe">
        {NOM_GROUPE[groupe]} <em>{critere}</em>
      </span>
      {puces(groupe)}
    </li>
  );
  return (
    <div className="cl-arbre" role="tree" aria-label="Arbre de classement des animaux">
      <p className="cl-racine">Animaux</p>
      <ul>
        <li className="cl-branche">
          <span className="cl-nom-branche">Vertébrés · colonne vertébrale</span>
          <ul>
            {g('mammiferes', 'poils')}
            {g('oiseaux', 'plumes')}
            {g('reptiles', 'écailles soudées')}
            {g('amphibiens', 'peau nue')}
            {g('poissons', 'écailles et nageoires')}
          </ul>
        </li>
        <li className="cl-branche">
          <span className="cl-nom-branche">Invertébrés · pas de colonne vertébrale</span>
          <ul>
            <li className="cl-branche">
              <span className="cl-nom-branche">Pattes articulées</span>
              <ul>
                {g('insectes', '6 pattes')}
                {g('arachnides', '8 pattes')}
                {g('crustaces', 'plus de 8 pattes')}
              </ul>
            </li>
            <li className="cl-branche">
              <span className="cl-nom-branche">Corps mou, sans pattes</span>
              <ul>
                {g('mollusques', 'coquille')}
                {g('vers', 'corps en anneaux')}
              </ul>
            </li>
          </ul>
        </li>
      </ul>
    </div>
  );
}

function Schema({ etat }) {
  return (
    <>
      <ArbreClassement c={etat.montage} />
      <p className="gd-note">Chaque animal identifié avec la clé vient se ranger dans son groupe : ✓ si la clé a été suivie juste, ✗ sinon.</p>
    </>
  );
}

function apresEnregistrement(store) {
  return (m) => store.getState().annoncer('info', m.donnees ? `Mesure n° ${m.n} : ${m.donnees.texte}.` : `Mesure n° ${m.n} : aucun spécimen sur le plateau.`);
}

const kitClassification = {
  moteur: moteurClassification,
  Vue3D: Scene3D,
  Vue2D,
  creerInteractions,
  Boite: Materiel,
  Outils,
  EnCours: null,
  MesuresDirectes,
  Reglages,
  Schema,
  schemaTitre: 'Arbre de classement',
  apresEnregistrement,
  libre: 'Mode libre : identifie les spécimens dans l’ordre que tu veux, essaie des réponses fausses et regarde où la clé te mène.',
};

export default kitClassification;
