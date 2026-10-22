'use client';

import { useState } from 'react';
import { Check, Glasses, Star } from 'lucide-react';

const fr = (x, d = 1) => Number(x).toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d });

export default function LentilleSim({ onMissionComplete, isDone }) {
  const [d, setD] = useState(30);
  const [f, setF] = useState(10);
  const [gotEgale, setGotEgale] = useState(isDone);
  const [gotLoupe, setGotLoupe] = useState(isDone);
  const [reported, setReported] = useState(isDone);

  const LX = 178;
  const AY = 112;
  const SX = 4;
  const SY = 14;
  const H = 2; // hauteur objet 2 cm
  const R = 360;

  const P = v => v.toFixed(1);

  const inf = Math.abs(d - f) < 1e-9;
  const OAp = inf ? null : (d * f) / (d - f);
  const g = inf ? null : OAp / (-d);

  // Vérification des deux défis
  const checkMissions = (newOAp, newG) => {
    let egale = gotEgale;
    let loupe = gotLoupe;

    if (!inf && newOAp > 0 && Math.abs(newG + 1) <= 0.04 && !gotEgale) {
      egale = true;
      setGotEgale(true);
    }
    if (!inf && newOAp < 0 && Math.abs(newG - 2) <= 0.08 && !gotLoupe) {
      loupe = true;
      setGotLoupe(true);
    }

    if (egale && loupe && !reported) {
      setReported(true);
      if (onMissionComplete) onMissionComplete();
    }
  };

  const handleDChange = (newD) => {
    setD(newD);
    const newInf = Math.abs(newD - f) < 1e-9;
    const newOAp = newInf ? null : (newD * f) / (newD - f);
    const newG = newInf ? null : newOAp / (-newD);
    checkMissions(newOAp, newG);
  };

  const handleFChange = (newF) => {
    setF(newF);
    const newInf = Math.abs(d - newF) < 1e-9;
    const newOAp = newInf ? null : (d * newF) / (d - newF);
    const newG = newInf ? null : newOAp / (-d);
    checkMissions(newOAp, newG);
  };

  const xA = LX - d * SX;
  const yB = AY - H * SY;
  const xF = LX - f * SX;
  const xFp = LX + f * SX;

  const head = (x1, y1, x2, y2) => {
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const s = 5;
    const p = (ang, r) => P(mx + Math.cos(ang) * r) + ',' + P(my + Math.sin(ang) * r);
    return `${p(angle, s)} ${p(angle + 2.5, s)} ${p(angle - 2.5, s)}`;
  };

  const y3 = AY + (yB - AY) * (LX - xF) / (xA - xF);

  return (
    <div className="sim">
      {/* Banc d'optique SVG */}
      <svg className="bench" viewBox="0 0 360 214" role="img" aria-label="Banc d'optique : objet, lentille convergente et image">
        {/* Axe optique */}
        <line x1={0} y1={AY} x2={R} y2={AY} className="ax" />

        {/* Graduations foyers F et F' */}
        {[
          [xF, 'F', false],
          [xFp, "F'", false],
          [LX - 2 * f * SX, '2F', true],
          [LX + 2 * f * SX, "2F'", true]
        ].map(([x, t, faint], idx) => {
          if (x < 6 || x > R - 6) return null;
          return (
            <g key={idx}>
              <line x1={P(x)} y1={AY - 5} x2={P(x)} y2={AY + 5} className={faint ? 'tick faint' : 'tick'} />
              <text x={P(x)} y={AY + 19} textAnchor="middle" className={`svg-label ${faint ? 'faint' : ''}`}>
                {t}
              </text>
            </g>
          );
        })}

        {/* Lentille convergente en O */}
        <line x1={LX} y1={26} x2={LX} y2={198} className="lens" />
        <path d={`M${LX - 7} 37 L${LX} 26 L${LX + 7} 37 M${LX - 7} 187 L${LX} 198 L${LX + 7} 187`} className="lens-head" />
        <text x={LX + 6} y={AY + 15} className="svg-label">O</text>

        {/* Rayon 1 : parallèle à l'axe optique puis passant par F' */}
        <line x1={P(xA)} y1={P(yB)} x2={LX} y2={P(yB)} className="ray" />
        <polygon points={head(xA, yB, LX, yB)} className="ray-head" />
        <line x1={LX} y1={P(yB)} x2={R} y2={P(yB + (R - LX) / (xFp - LX) * (AY - yB))} className="ray" />
        <polygon points={head(LX, yB, R, yB + (R - LX) / (xFp - LX) * (AY - yB))} className="ray-head" />

        {/* Rayon 2 : passant par le centre optique O sans déviation */}
        {(() => {
          const k2 = (AY - yB) / (LX - xA);
          return (
            <g>
              <line x1={P(xA)} y1={P(yB)} x2={R} y2={P(yB + k2 * (R - xA))} className="ray" />
              <polygon points={head(xA, yB, R, yB + k2 * (R - xA))} className="ray-head" />
            </g>
          );
        })()}

        {/* Rayon 3 : passant par le foyer objet F */}
        {Math.abs(y3) < 3000 && (
          <g>
            <line x1={P(xA)} y1={P(yB)} x2={LX} y2={P(y3)} className="ray" />
            <polygon points={head(xA, yB, LX, y3)} className="ray-head" />
            <line x1={LX} y1={P(y3)} x2={R} y2={P(y3)} className="ray" />
            <polygon points={head(LX, y3, R, y3)} className="ray-head" />
          </g>
        )}

        {/* Image A'B' */}
        {!inf && (() => {
          const xAp = LX + OAp * SX;
          const yBp = AY - g * H * SY;
          return (
            <g>
              {OAp < 0 && (
                <g>
                  <line x1={LX} y1={P(yB)} x2={P(xAp)} y2={P(yBp)} className="ray-dash" />
                  <line x1={P(xA)} y1={P(yB)} x2={P(xAp)} y2={P(yBp)} className="ray-dash" />
                  {Math.abs(y3) < 3000 && <line x1={LX} y1={P(y3)} x2={P(xAp)} y2={P(y3)} className="ray-dash" />}
                </g>
              )}
              {xAp > -10 && xAp < R + 10 && (
                <g>
                  <line x1={P(xAp)} y1={AY} x2={P(xAp)} y2={P(yBp)} className={`img ${OAp < 0 ? 'virt' : ''}`} />
                  <polygon
                    points={`${P(xAp)},${P(yBp)} ${P(xAp - 5)},${P(yBp + (yBp < AY ? 6 : -6))} ${P(xAp + 5)},${P(yBp + (yBp < AY ? 6 : -6))}`}
                    className="img-head"
                  />
                  {yBp > 6 && yBp < 208 && (
                    <text x={P(xAp + 7)} y={P(yBp + (yBp > AY ? 12 : 0))} className="svg-label img-l">B'</text>
                  )}
                </g>
              )}
            </g>
          );
        })()}

        {/* Objet AB */}
        <line x1={P(xA)} y1={AY} x2={P(xA)} y2={P(yB)} className="obj" />
        <polygon points={`${P(xA)},${P(yB)} ${P(xA - 5)},${P(yB + 6)} ${P(xA + 5)},${P(yB + 6)}`} className="obj-head" />
        <text x={P(xA - 4)} y={P(yB - 4)} textAnchor="end" className="svg-label">B</text>
        <text x={P(xA - 4)} y={AY + 14} textAnchor="end" className="svg-label">A</text>
      </svg>

      {/* Réglettes interactives */}
      <div className="space-y-3">
        <div>
          <div className="flex justify-between text-sm font-bold mb-1">
            <label htmlFor="l-d">Distance objet–lentille OA</label>
            <span className="num">{fr(d)} cm</span>
          </div>
          <input
            type="range"
            id="l-d"
            min="2"
            max="40"
            step="0.5"
            value={d}
            onChange={e => handleDChange(parseFloat(e.target.value))}
            className="w-full accent-[var(--lab)]"
          />
        </div>

        <div>
          <div className="flex justify-between text-sm font-bold mb-1">
            <label htmlFor="l-f">Distance focale f</label>
            <span className="num">{f} cm</span>
          </div>
          <input
            type="range"
            id="l-f"
            min="4"
            max="12"
            step="1"
            value={f}
            onChange={e => handleFChange(parseFloat(e.target.value))}
            className="w-full accent-[var(--lab)]"
          />
        </div>
      </div>

      {/* Mesures calculées en direct */}
      <dl className="readout">
        <div>
          <dt>Vergence C = 1/f</dt>
          <dd>{fr(100 / f)} δ</dd>
        </div>
        <div>
          <dt>Position de l'image OA'</dt>
          <dd>{inf ? '∞' : `${fr(OAp)} cm`}</dd>
        </div>
        <div>
          <dt>Taille A'B' (objet: 2 cm)</dt>
          <dd>{inf ? '∞' : `${fr(Math.abs(g) * H)} cm`}</dd>
        </div>
        <div>
          <dt>Nature de l'image</dt>
          <dd className="txt text-xs font-bold">
            {inf
              ? "Objet au foyer F : l'image est rejetée à l'infini"
              : OAp > 0
                ? `Réelle, renversée (${Math.abs(g) > 1.05 ? 'agrandie' : Math.abs(g) < 0.95 ? 'réduite' : 'même taille'})`
                : `Virtuelle, droite (${Math.abs(g).toFixed(1)}×) : loupe`}
          </dd>
        </div>
      </dl>

      {/* Défis du TP */}
      <div className="task-sym">
        <div className="task-title text-base font-bold">
          <Glasses size={18} className="text-[var(--lab)] inline" /> Deux défis à relever
        </div>
        <ul className="space-y-2 text-sm font-bold">
          <li className={`flex items-center gap-2 ${gotEgale ? 'text-[var(--ok)]' : 'text-[var(--muted)]'}`}>
            <span className={`w-5 h-5 rounded-md border flex items-center justify-center ${gotEgale ? 'bg-[var(--ok)] text-white border-[var(--ok)]' : 'border-[var(--line)]'}`}>
              {gotEgale && <Check size={14} />}
            </span>
            <span>Défi 1 : Image réelle, renversée et de même taille que l'objet (astuce : OA = 2f)</span>
          </li>
          <li className={`flex items-center gap-2 ${gotLoupe ? 'text-[var(--ok)]' : 'text-[var(--muted)]'}`}>
            <span className={`w-5 h-5 rounded-md border flex items-center justify-center ${gotLoupe ? 'bg-[var(--ok)] text-white border-[var(--ok)]' : 'border-[var(--line)]'}`}>
              {gotLoupe && <Check size={14} />}
            </span>
            <span>Défi 2 : Loupe : image virtuelle droite 2 fois plus grande (astuce : OA = f / 2)</span>
          </li>
        </ul>
      </div>

      {/* Message de mission réussie */}
      {reported && (
        <div className="p-3 rounded-xl bg-[var(--sun-soft)] text-[var(--sun-ink)] font-bold flex items-center gap-2">
          <Star size={18} className="fill-[var(--sun)] text-[var(--sun)]" />
          <span>Félicitations ! Les deux réglages optiques sont maîtrisés (+50 XP).</span>
        </div>
      )}
    </div>
  );
}
