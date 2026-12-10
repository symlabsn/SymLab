'use client';
// Vue de l'oculaire en grand, avec le grossissement et le diamètre du champ.
import { useStore } from 'zustand';
import { NOM_PREPARATION, OCULAIRE, champ, texteUm } from '@/lab-engine/models/cellules/modele';
import Champ from './Champ';

export default function Vue2D({ store }) {
  const m = useStore(store, (s) => s.montage);
  return (
    <div className="cm-vue2d">
      <Champ m={m} />
      <p className="cm-legende">
        {m.prep ? NOM_PREPARATION[m.prep] : 'Pas de lame'} · ×{OCULAIRE * m.objectif} · champ de {texteUm(champ(m.objectif))}
        {m.prep === 'levure' && m.objectif === 40 ? ' · cadre de comptage en pointillés' : ''}
      </p>
    </div>
  );
}
