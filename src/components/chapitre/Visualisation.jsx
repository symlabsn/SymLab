'use client';
// Affiche une visualisation de chapitre : le code du widget est chargé à la demande.
import { Component, Suspense, lazy, useMemo } from 'react';
import { WIDGETS } from '@/components/maths/registre';
import { Chargement, EtatErreur } from '@/components/etats/Etats';
import Texte from './Texte';

class Garde extends Component {
  constructor(props) {
    super(props);
    this.state = { erreur: null };
  }
  static getDerivedStateFromError(erreur) {
    return { erreur };
  }
  render() {
    if (this.state.erreur) {
      return <EtatErreur titre="La visualisation n’a pas pu s’afficher" texte="Le reste du chapitre reste disponible." onReessayer={() => this.setState({ erreur: null })} />;
    }
    return this.props.children;
  }
}

export default function Visualisation({ widget, titre, consigne, props = {} }) {
  const Widget = useMemo(() => (WIDGETS[widget] ? lazy(WIDGETS[widget]) : null), [widget]);
  return (
    <figure className="chap-visu">
      <figcaption className="chap-visu-tete">
        <b>{titre}</b>
        {consigne ? <Texte className="text-sm">{consigne}</Texte> : null}
      </figcaption>
      {Widget ? (
        <Garde>
          <Suspense fallback={<Chargement texte="Chargement de la visualisation…" lignes={2} />}>
            <Widget {...props} />
          </Suspense>
        </Garde>
      ) : (
        <EtatErreur titre="Visualisation inconnue" texte={`« ${widget} » n’existe pas encore.`} />
      )}
    </figure>
  );
}
