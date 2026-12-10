'use client';
// Panneau « Réglages » : présentation de l'appareil choisi (Virtual Equipment Library) et ses
// commandes : tension du générateur, valeur du conducteur ohmique, fonction et calibre du
// multimètre, interrupteur, remplacement d'une lampe grillée ou d'un fusible fondu.
import { useState } from 'react';
import { useStore } from 'zustand';
import { Minus, Plus, RotateCw, Trash2 } from 'lucide-react';
import { equipement } from '@/lab-engine/equipement/catalogue';
import { GENERATEUR, RESISTANCES, anneaux, calibresDe } from '@/lab-engine/models/circuit/modele';
import { nomBorne, nomCalibre } from './geometrie';

const nf = (x, d = 1) => x.toFixed(d).replace('.', ',');
const NOMS_MODES = [
  { id: 'OFF', label: 'Arrêt' },
  { id: 'V', label: 'Voltmètre V⎓' },
  { id: 'A', label: 'Ampèremètre A⎓' },
  { id: 'OHM', label: 'Ohmmètre Ω' },
];

export function Presentation({ type }) {
  const e = equipement(type);
  const [ouvert, setOuvert] = useState(false);
  if (!e) return null;
  return (
    <div className="rg-presentation">
      <p className="rg-categorie">{e.categorie}</p>
      <h3>{e.nom}</h3>
      <p>{e.description}</p>
      <p>
        <strong>Rôle : </strong>
        {e.fonction}
      </p>
      <button type="button" className="lb-lien" aria-expanded={ouvert} onClick={() => setOuvert(!ouvert)}>
        {ouvert ? 'Masquer le mode d’emploi' : 'Mode d’emploi et précautions'}
      </button>
      {ouvert && (
        <div className="rg-emploi">
          <ul>
            {e.utilisation.map((u) => (
              <li key={u}>{u}</li>
            ))}
          </ul>
          {e.securite.length > 0 && (
            <ul className="rg-securite">
              {e.securite.map((u) => (
                <li key={u}>{u}</li>
              ))}
            </ul>
          )}
          <p className="rg-limites">
            <strong>Limites : </strong>
            {e.limites}
          </p>
        </div>
      )}
    </div>
  );
}

function Generateur({ c, gen, actions }) {
  const E = c.E ?? 0;
  const regler = (v) => actions.regler(c.id, { E: v });
  return (
    <div className="rg-bloc">
      <label className="rg-label" htmlFor={`E-${c.id}`}>
        Tension de consigne : <strong>{nf(E)} V</strong>
      </label>
      {c.verrouille ? (
        <p className="rg-note">Tension bloquée sur {nf(E)} V pour ce défi.</p>
      ) : (
        <>
          <div className="rg-rangee">
            <button type="button" className="rg-pas" onClick={() => regler(E - 1)} aria-label="Diminuer de 1 V">
              −1
            </button>
            <button type="button" className="rg-pas" onClick={() => regler(E - 0.1)} aria-label="Diminuer de 0,1 V">
              <Minus size={16} aria-hidden="true" />
            </button>
            <input
              id={`E-${c.id}`}
              type="range"
              min={GENERATEUR.Emin}
              max={GENERATEUR.Emax}
              step={GENERATEUR.pas}
              value={E}
              onChange={(e) => regler(Number(e.target.value))}
              aria-valuetext={`${nf(E)} volts`}
            />
            <button type="button" className="rg-pas" onClick={() => regler(E + 0.1)} aria-label="Augmenter de 0,1 V">
              <Plus size={16} aria-hidden="true" />
            </button>
            <button type="button" className="rg-pas" onClick={() => regler(E + 1)} aria-label="Augmenter de 1 V">
              +1
            </button>
          </div>
          <div className="rg-rangee rg-raccourcis" aria-label="Tensions usuelles">
            {[0, 2, 4, 6, 8, 10, 12].map((v) => (
              <button key={v} type="button" className={`rg-puce${Math.abs(E - v) < 0.05 ? ' rg-puce--on' : ''}`} onClick={() => regler(v)}>
                {v} V
              </button>
            ))}
          </div>
        </>
      )}
      {gen?.mode === 'CC' && <p className="rg-alerte">Limitation de courant active : le générateur débite 1 A et sa tension chute. Cherche le court-circuit.</p>}
    </div>
  );
}

function Resistor({ c, actions }) {
  if (c.cache) return <p className="rg-note">Les anneaux de couleur de cette résistance sont effacés : sa valeur est inconnue. À toi de la déterminer par des mesures.</p>;
  return (
    <div className="rg-bloc">
      <label className="rg-label" htmlFor={`R-${c.id}`}>
        Valeur nominale : <strong>{c.R} Ω</strong> (tolérance 5 %)
      </label>
      <select id={`R-${c.id}`} value={c.R} onChange={(e) => actions.regler(c.id, { R: Number(e.target.value) })}>
        {RESISTANCES.map((r) => (
          <option key={r} value={r}>
            {r} Ω
          </option>
        ))}
      </select>
      <p className="rg-note">Anneaux : {anneaux(c.R ?? 100).join(', ')}.</p>
    </div>
  );
}

function Multimetre({ c, lecture, actions, sansOhmmetre }) {
  const mode = c.mode ?? 'OFF';
  return (
    <div className="rg-bloc">
      <p className="rg-label">Fonction (sélecteur)</p>
      <div className="rg-rangee rg-raccourcis" role="radiogroup" aria-label={`Fonction du multimètre ${c.etiquette}`}>
        {NOMS_MODES.map((m) => {
          const interdit = m.id === 'OHM' && sansOhmmetre;
          return (
            <button
              key={m.id}
              type="button"
              role="radio"
              aria-checked={mode === m.id}
              disabled={interdit}
              title={interdit ? 'Ce défi se fait sans ohmmètre' : undefined}
              className={`rg-puce${mode === m.id ? ' rg-puce--on' : ''}`}
              onClick={() => actions.regler(c.id, { mode: m.id })}
            >
              {m.label}
            </button>
          );
        })}
      </div>
      {mode !== 'OFF' && (
        <>
          <p className="rg-label">Calibre</p>
          <div className="rg-rangee rg-raccourcis" role="radiogroup" aria-label={`Calibre du multimètre ${c.etiquette}`}>
            {calibresDe(mode).map((k) => (
              <button key={k} type="button" role="radio" aria-checked={c.calibre === k} className={`rg-puce${c.calibre === k ? ' rg-puce--on' : ''}`} onClick={() => actions.regler(c.id, { calibre: k })}>
                {nomCalibre(mode, k)}
              </button>
            ))}
          </div>
          <p className="rg-ecran" aria-live="polite">
            Écran : <strong>{lecture?.texte}</strong> {lecture?.unite}
            {lecture?.depassement && <span className="rg-alerte-txt"> · « 1 » à gauche : la valeur dépasse le calibre, choisis un calibre plus grand.</span>}
          </p>
        </>
      )}
      <p className="rg-note">
        {mode === 'A'
          ? 'Ampèremètre : douilles A et COM, branché en série. Le courant entre par A.'
          : mode === 'V'
            ? 'Voltmètre : douilles V et COM, branché en dérivation aux bornes du dipôle.'
            : mode === 'OHM'
              ? 'Ohmmètre : douilles V/Ω et COM, aux bornes d’un dipôle retiré du circuit ou hors tension.'
              : 'Choisis une fonction avant de mesurer, puis commence par le plus grand calibre.'}
      </p>
      {c.fusibleFondu && <p className="rg-alerte">Le fusible de la douille A a fondu : en ampèremètre, l’appareil n’indique plus rien sur les calibres en mA.</p>}
      {c.fusibleFondu && (
        <button type="button" className="lb-btn lb-btn--clair" onClick={() => actions.remplacerFusible(c.id)}>
          Remplacer le fusible
        </button>
      )}
    </div>
  );
}

export default function Reglages({ store, actions, sansOhmmetre = false }) {
  const selection = useStore(store, (s) => s.selection);
  const montage = useStore(store, (s) => s.montage);
  const resultat = useStore(store, (s) => s.resultat);
  const c = montage.composants.find((x) => x.id === selection);
  const fil = montage.fils.find((f) => f.id === selection);

  if (fil) {
    return (
      <div className="rg">
        <h3>Fil {fil.couleur}</h3>
        <p>
          Il relie {nomBorne(montage.composants, fil.de)} et {nomBorne(montage.composants, fil.a)}.
        </p>
        <button type="button" className="lb-btn lb-btn--danger" onClick={() => actions.supprimer(fil.id)}>
          <Trash2 size={16} aria-hidden="true" /> Retirer ce fil
        </button>
      </div>
    );
  }
  if (!c) {
    return (
      <div className="rg rg--vide">
        <p>Touche un appareil de la paillasse pour lire sa présentation et le régler.</p>
        <p>Pour poser un fil, touche une borne puis une autre. Pour retirer un fil, touche-le puis « Retirer ce fil ».</p>
      </div>
    );
  }
  const lampe = resultat.lampes[c.id];
  return (
    <div className="rg">
      <div className="rg-tete">
        <span className="rg-id">{c.etiquette}</span>
        <div className="rg-rangee">
          <button type="button" className="lb-icone" onClick={() => actions.pivoter(c.id)} aria-label={`Pivoter ${c.etiquette}`} title="Pivoter">
            <RotateCw size={16} aria-hidden="true" />
          </button>
          <button type="button" className="lb-icone lb-icone--danger" onClick={() => actions.supprimer(c.id)} aria-label={`Retirer ${c.etiquette} de la paillasse`} title="Retirer">
            <Trash2 size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
      {c.type === 'generateur' && <Generateur c={c} gen={resultat.generateurs[c.id]} actions={actions} />}
      {c.type === 'resistor' && <Resistor c={c} actions={actions} />}
      {c.type === 'multimetre' && <Multimetre c={c} lecture={resultat.lectures[c.id]} actions={actions} sansOhmmetre={sansOhmmetre} />}
      {c.type === 'interrupteur' && (
        <div className="rg-bloc">
          <p className="rg-label">
            État : <strong>{c.ferme ? 'fermé' : 'ouvert'}</strong> {c.ferme ? '(le courant peut passer)' : '(le circuit est coupé)'}
          </p>
          <button type="button" className="lb-btn" onClick={() => actions.basculer(c.id)}>
            {c.ferme ? 'Ouvrir l’interrupteur' : 'Fermer l’interrupteur'}
          </button>
        </div>
      )}
      {c.type === 'lampe' && (
        <div className="rg-bloc">
          <p className="rg-label">Lampe 6 V ; 0,3 A</p>
          {c.grillee ? (
            <>
              <p className="rg-alerte">Le filament est coupé : la lampe a grillé.</p>
              <button type="button" className="lb-btn lb-btn--clair" onClick={() => actions.remplacerLampe(c.id)}>
                Remplacer la lampe
              </button>
            </>
          ) : (
            <p className="rg-note">
              {lampe?.etat === 'eteinte'
                ? 'Éteinte.'
                : lampe?.etat === 'rougeoie'
                  ? 'Le filament rougeoie à peine.'
                  : lampe?.etat === 'faible'
                    ? 'Elle brille faiblement.'
                    : lampe?.etat === 'normale'
                      ? 'Elle brille normalement.'
                      : 'Elle brille très fort : surtension, elle risque de griller.'}
            </p>
          )}
        </div>
      )}
      {c.type === 'pile' && <p className="rg-note">Tension à vide : 4,5 V. Elle s’use vite en court-circuit.</p>}
      <Presentation type={c.type} />
    </div>
  );
}
