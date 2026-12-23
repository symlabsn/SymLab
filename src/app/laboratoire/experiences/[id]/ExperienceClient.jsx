'use client';
import dynamic from 'next/dynamic';
import { useCallback, useEffect, useState } from 'react';
import { chargerKit } from '@/lab-engine/web/kits';

const STYLE = { padding: '48px 16px', textAlign: 'center', fontWeight: 600, color: '#5b6777' };
const Attente = () => <p style={STYLE}>Préparation du laboratoire…</p>;

// Le laboratoire ne s'affiche que dans le navigateur : il lit le travail enregistré sur l'appareil.
const importer = () => import('@/lab-engine/web/LaboExperience');
const LaboExperience = dynamic(importer, { ssr: false, loading: Attente });

export default function ExperienceClient({ id, moteur }) {
  const [kit, setKit] = useState(null);
  const [erreur, setErreur] = useState(false);
  const charger = useCallback(() => {
    setErreur(false);
    // Le laboratoire et le kit de l'atelier se téléchargent en même temps.
    importer().catch(() => {});
    chargerKit(moteur).then(setKit, () => setErreur(true));
  }, [moteur]);
  useEffect(charger, [charger]);
  if (erreur)
    return (
      <div style={STYLE} role="alert">
        <p>Le laboratoire n’a pas pu être téléchargé. Vérifie la connexion.</p>
        <button type="button" onClick={charger} style={{ marginTop: 12, padding: '10px 18px', borderRadius: 10, background: '#1447c0', color: '#fff', fontWeight: 700 }}>
          Réessayer
        </button>
      </div>
    );
  return kit ? <LaboExperience id={id} kit={kit} /> : <Attente />;
}
