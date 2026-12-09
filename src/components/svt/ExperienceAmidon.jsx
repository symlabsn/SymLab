'use client';
// Expérience virtuelle : une feuille éclairée fabrique-t-elle de l'amidon ? Mise à
// l'obscurité préalable, cache opaque, feuille verte ou panachée, durée d'éclairage, puis
// test à l'eau iodée. Modèle : src/lib/svt/experiences.js (amidonDansZone).
import { useId, useState } from 'react';
import useMonte from '@/components/useMonte';
import { amidonDansZone } from '@/lib/svt/experiences';
import './svt.css';

const FEUILLE = 'M150 18 C 228 40 262 120 238 186 C 220 236 180 262 150 270 C 120 262 80 236 62 186 C 38 120 72 40 150 18 Z';
const INTERIEUR = 'M150 50 C 206 66 228 126 210 178 C 196 218 172 236 150 242 C 128 236 104 218 90 178 C 72 126 94 66 150 50 Z';
const COULEUR = { vert: '#3f8f3a', blanc: '#f1f0e4', bleu: '#1d2140', brun: '#c9a650', decoloree: '#efe9d2' };

export default function ExperienceAmidon() {
  const monte = useMonte();
  const id = useId().replace(/:/g, '');
  const [obscurite, setObscurite] = useState(false);
  const [cache, setCache] = useState(true);
  const [panachee, setPanachee] = useState(false);
  const [heures, setHeures] = useState(6);
  const [teste, setTeste] = useState(false);
  const montage = { obscuritePrealable: obscurite, heuresLumiere: heures };
  const couleur = (verte, cachee) => {
    if (!teste) return verte ? COULEUR.vert : COULEUR.blanc;
    return amidonDansZone({ verte, cachee }, montage) ? COULEUR.bleu : COULEUR.brun;
  };
  const changer = (fn) => (v) => {
    fn(v);
    setTeste(false);
  };
  const zones = [
    { nom: 'partie verte éclairée', verte: true, cachee: false },
    ...(cache ? [{ nom: 'partie verte sous le cache', verte: true, cachee: true }] : []),
    ...(panachee ? [{ nom: 'partie blanche (sans chlorophylle)', verte: false, cachee: false }] : []),
  ];
  const etapes = [
    ['Placer la plante 48 heures à l’obscurité', obscurite],
    ['Couvrir une partie d’une feuille d’un cache opaque', cache],
    [`Éclairer la plante pendant ${heures} heure${heures > 1 ? 's' : ''}`, heures > 0],
    ['Cueillir la feuille, la décolorer dans l’alcool chaud (bain-marie), la rincer', teste],
    ['Verser de l’eau iodée et observer', teste],
  ];
  return (
    <div className="svt-paillasse" data-pret={monte ? '' : undefined}>
      <svg className="svt-schema" viewBox="0 0 300 290" role="img" aria-label={teste ? `Feuille après l’eau iodée : ${zones.map((z) => `${z.nom} ${amidonDansZone(z, montage) ? 'bleu-noir' : 'brun-jaune'}`).join(', ')}` : 'Feuille avant le test'}>
        <defs>
          <clipPath id={`f-${id}`}>
            <path d={FEUILLE} />
          </clipPath>
          <clipPath id={`i-${id}`}>
            <path d={panachee ? INTERIEUR : FEUILLE} />
          </clipPath>
        </defs>
        <path d={FEUILLE} fill={teste ? couleur(false, false) : panachee ? COULEUR.blanc : COULEUR.vert} stroke="#2d5a27" strokeWidth={2} />
        <path d={panachee ? INTERIEUR : FEUILLE} fill={couleur(true, false)} />
        {cache ? (
          teste ? (
            <rect x={0} y={110} width={300} height={70} fill={couleur(true, true)} clipPath={`url(#i-${id})`} />
          ) : (
            <g clipPath={`url(#f-${id})`}>
              <rect x={0} y={110} width={300} height={70} fill="#5b6270" opacity={0.92} />
              <text x={150} y={150} textAnchor="middle" className="svt-txt" style={{ fill: '#fff' }}>
                cache opaque
              </text>
            </g>
          )
        ) : null}
        <line x1={150} y1={270} x2={150} y2={288} stroke="#2d5a27" strokeWidth={4} />
        <path d="M150 40 L150 262" stroke={teste ? 'rgba(0,0,0,.15)' : '#2d5a27'} strokeWidth={2} fill="none" />
      </svg>
      <div className="svt">
        <div className="svt-barre" role="group" aria-label="Montage">
          <button type="button" className="chip" aria-pressed={obscurite} onClick={() => changer(setObscurite)(!obscurite)}>
            48 h à l’obscurité avant
          </button>
          <button type="button" className="chip" aria-pressed={cache} onClick={() => changer(setCache)(!cache)}>
            Cache opaque
          </button>
          <button type="button" className="chip" aria-pressed={panachee} onClick={() => changer(setPanachee)(!panachee)}>
            Feuille panachée (bords blancs)
          </button>
        </div>
        <label className="svt-reglages" style={{ fontWeight: 700, fontSize: 'var(--fs-sm)' }}>
          Durée d’éclairage : {heures} h
          <input className="svt-curseur" type="range" min={0} max={8} step={2} value={heures} onChange={(e) => changer(setHeures)(Number(e.target.value))} />
        </label>
        <ol className="svt-etapes">
          {etapes.map(([t, fait]) => (
            <li key={t} data-fait={fait ? 'oui' : 'non'}>
              {t}
            </li>
          ))}
        </ol>
        <div className="svt-barre">
          <button type="button" className="btn-sym btn-sym-sm btn-sym-primary" onClick={() => setTeste(true)} disabled={teste}>
            Faire le test à l’eau iodée
          </button>
          <button type="button" className="btn-sym btn-sym-sm" onClick={() => setTeste(false)} disabled={!teste}>
            Nouvelle feuille
          </button>
        </div>
        {teste ? (
          <ul className="svt-note" style={{ color: 'var(--ink)', paddingLeft: '1.2em', margin: 0 }} aria-live="polite">
            {zones.map((z) => (
              <li key={z.nom}>
                {z.nom} : {amidonDansZone(z, montage) ? 'bleu-noir, il y a de l’amidon' : 'brun-jaune (couleur de l’eau iodée), pas d’amidon'}.
              </li>
            ))}
            {!obscurite ? <li>Sans mise à l’obscurité préalable, l’amidon fabriqué les jours précédents est encore là : on ne peut pas savoir s’il vient de l’éclairage de l’expérience.</li> : null}
            {obscurite && heures < 4 ? <li>Éclairage trop court dans ce modèle : pas assez d’amidon pour colorer la feuille.</li> : null}
          </ul>
        ) : (
          <p className="svt-note">Prépare le montage, puis fais le test. L’eau iodée colore l’amidon en bleu-noir.</p>
        )}
      </div>
    </div>
  );
}
