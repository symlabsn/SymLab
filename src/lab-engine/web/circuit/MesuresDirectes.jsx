'use client';
// Mesures en temps réel : uniquement ce que montrent les écrans des multimètres branchés
// (jamais une valeur cachée du modèle). La résistance est calculée à partir de ces lectures
// (U ÷ I) quand un voltmètre et un ampèremètre mesurent le même dipôle, ou lue sur un ohmmètre.
import { useMemo } from 'react';
import { useStore } from 'zustand';
import { Gauge, Omega, Zap } from 'lucide-react';
import { mesurer } from '@/lab-engine/models/circuit/mesure';
import { nomCalibre } from './geometrie';
import { decimalesPour, nombreFr } from '@/lab-engine/core/unites';

const ecran = (l) => (l.depassement ? '1' : l.texte.replace('.', ','));
const FONCTION = { V: 'voltmètre', A: 'ampèremètre', OHM: 'ohmmètre' };

function Carte({ icone: Icone, titre, valeur, unite, source, alerte, id }) {
  return (
    <div className={`md-carte${alerte ? ' md-carte--alerte' : ''}`} data-mesure={id}>
      <Icone size={22} aria-hidden="true" className="md-icone" />
      <div className="md-texte">
        <span className="md-titre">{titre}</span>
        <span className="md-source">{source}</span>
      </div>
      <output className="md-valeur" aria-live="polite">
        {valeur}
        {unite ? <small> {unite}</small> : null}
      </output>
    </div>
  );
}

export default function MesuresDirectes({ store }) {
  const montage = useStore(store, (s) => s.montage);
  const resultat = useStore(store, (s) => s.resultat);
  const m = useMemo(() => mesurer(montage, resultat), [montage, resultat]);
  const appareils = montage.composants.filter((c) => c.type === 'multimetre' && (c.mode ?? 'OFF') !== 'OFF');
  const de = (mode) => appareils.find((c) => c.mode === mode);
  const v = de('V');
  const a = de('A');
  const o = de('OHM');
  const lv = v ? resultat.lectures[v.id] : null;
  const la = a ? resultat.lectures[a.id] : null;
  const lo = o ? resultat.lectures[o.id] : null;
  const source = (c) => `${c.etiquette}, ${FONCTION[c.mode]} (calibre ${nomCalibre(c.mode, c.calibre)})`;

  let resistance = { valeur: '—', unite: '', source: 'Mesure U et I sur le même dipôle, ou utilise un ohmmètre.' };
  if (m.dipole && m.U !== null && m.I) {
    const R = m.U / m.I;
    resistance = { valeur: nombreFr(R, decimalesPour(R, 3)), unite: 'Ω', source: `U ÷ I calculé pour ${m.dipole.etiquette}` };
  } else if (o && lo) {
    resistance = { valeur: ecran(lo), unite: lo.unite, source: source(o) };
  }

  return (
    <div className="md">
      <Carte id="tension" icone={Zap} titre="Tension (U)" valeur={lv ? ecran(lv) : '—'} unite={lv?.unite} source={v ? source(v) : 'Aucun multimètre en voltmètre.'} alerte={lv?.depassement} />
      <Carte id="intensite" icone={Gauge} titre="Intensité (I)" valeur={la ? ecran(la) : '—'} unite={la?.unite} source={a ? source(a) : 'Aucun multimètre en ampèremètre.'} alerte={la?.depassement} />
      <Carte id="resistance" icone={Omega} titre="Résistance (R)" valeur={resistance.valeur} unite={resistance.unite} source={resistance.source} alerte={lo?.depassement} />
      {appareils.length > 2 && (
        <ul className="md-autres">
          {appareils.map((c) => (
            <li key={c.id}>
              {source(c)} : <strong>{ecran(resultat.lectures[c.id])}</strong> {resultat.lectures[c.id].unite}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
