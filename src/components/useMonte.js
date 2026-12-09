'use client';
// Vrai une fois le composant actif dans le navigateur (après l'hydratation). Les
// composants interactifs l'exposent dans `data-pret` : les tests de bout en bout
// attendent cet attribut avant de cliquer ou de taper.
import { useEffect, useState } from 'react';

export default function useMonte() {
  const [monte, setMonte] = useState(false);
  useEffect(() => setMonte(true), []);
  return monte;
}
