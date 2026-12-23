'use client';
// Barre de commandes d'une scène 3D : zoom, vue d'ensemble, pause, vitesse, légendes. La même
// partout, pour que l'élève retrouve toujours les mêmes gestes.
import { useEffect } from 'react';
import { LocateFixed, Pause, Play, Tag, ZoomIn, ZoomOut } from 'lucide-react';
import { texteVitesse, useCommandes } from './svt3d/commandes';

export default function Commandes({ api }) {
  const { pause, vitesse, legendes, basculerPause, vitesseSuivante, basculerLegendes, remettre } = useCommandes();
  useEffect(() => remettre, [remettre]);
  const b = (id, label, contenu, onClick, on) => (
    <button key={id} type="button" className={`lb-commande${on ? ' is-on' : ''}`} data-commande={id} onClick={onClick} aria-label={label} title={label} aria-pressed={on}>
      {contenu}
    </button>
  );
  return (
    <div className="lb-commandes" role="toolbar" aria-label="Commandes de la vue 3D">
      {b('zoom+', 'Zoomer', <ZoomIn size={18} aria-hidden="true" />, () => api.current?.zoom(0.82))}
      {b('zoom-', 'Dézoomer', <ZoomOut size={18} aria-hidden="true" />, () => api.current?.zoom(1.22))}
      {b('recentrer', 'Vue d’ensemble', <LocateFixed size={18} aria-hidden="true" />, () => api.current?.recentrer())}
      {b('pause', pause ? 'Reprendre l’animation' : 'Mettre l’animation en pause', pause ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />, basculerPause, pause)}
      {b('vitesse', `Vitesse de l’animation : ${texteVitesse(vitesse)}. Changer`, <span className="lb-commande-texte">{texteVitesse(vitesse)}</span>, vitesseSuivante, vitesse !== 1)}
      {b('legendes', legendes ? 'Cacher les légendes' : 'Afficher les légendes', <Tag size={18} aria-hidden="true" />, basculerLegendes, legendes)}
    </div>
  );
}
