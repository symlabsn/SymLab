'use client';
// « Mes expériences » et « Mes rapports » : ce qui est enregistré sur cet appareil (Offline
// Laboratory Engine). Rien n'est envoyé : la synchronisation attend les comptes SymLab.
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { FlaskConical, Printer, Trash2, X } from 'lucide-react';
import { EXPERIENCES } from '@/lab-engine/experiences';
import { MODES } from '@/lab-engine/core/types';
import { cleSession, lireJSON, listerRapports, stockageNavigateur, supprimerRapport } from '@/lab-engine/core/stockage';
import useMonte from '@/components/useMonte';
import { FicheRapport } from './Fiche';
import './labo.css';
import './fiche-tp.css';

const date = (t) => new Date(t).toLocaleString('fr-FR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });

export default function MesExperiences() {
  const monte = useMonte();
  const [sessions, setSessions] = useState([]);
  const [rapports, setRapports] = useState([]);
  const [ouvert, setOuvert] = useState(null);

  useEffect(() => {
    if (!monte) return;
    setSessions(
      Object.values(EXPERIENCES)
        .map((exp) => ({ exp, s: lireJSON(stockageNavigateur, cleSession(exp.id)) }))
        .filter((x) => x.s),
    );
    setRapports(listerRapports(stockageNavigateur));
  }, [monte]);

  return (
    <div className="me" data-pret={monte ? 'oui' : undefined}>
      <section className="me-bloc" aria-labelledby="me-exp">
        <h2 id="me-exp">Mes expériences</h2>
        {sessions.length === 0 ? (
          <p className="me-vide">
            Aucune expérience commencée sur cet appareil.{' '}
            {Object.values(EXPERIENCES).map((e) => (
              <Link key={e.id} href={`/laboratoire/experiences/${e.id}`} prefetch={false}>
                Commencer « {e.titre} »
              </Link>
            ))}
          </p>
        ) : (
          <ul className="me-liste">
            {sessions.map(({ exp, s }) => (
              <li key={exp.id} className="me-carte">
                <FlaskConical size={26} aria-hidden="true" />
                <div>
                  <strong>{exp.titre}</strong>
                  <span>
                    {exp.disciplineLabel} {exp.classe} · {exp.chapitreTitre} · mode {MODES.find((m) => m.id === s.mode)?.label.toLowerCase()} · {s.mesures?.length ?? 0} mesure(s) · modifiée le {date(s.majLe)}
                  </span>
                </div>
                <Link href={`/laboratoire/experiences/${exp.id}`} className="lb-btn lb-btn--plein" prefetch={false}>
                  Reprendre
                </Link>
                <Link href={`/laboratoire/experiences/${exp.id}/fiche`} className="lb-btn" prefetch={false}>
                  Fiche de TP
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
      <section className="me-bloc" id="rapports" aria-labelledby="me-rap">
        <h2 id="me-rap">Mes rapports</h2>
        <p className="me-note">Les rapports sont gardés sur cet appareil. L’envoi à l’enseignant arrivera avec les comptes SymLab (en préparation).</p>
        {rapports.length === 0 ? (
          <p className="me-vide">Aucun rapport enregistré. Ouvre la fiche de TP d’une expérience et touche « Enregistrer dans Mes rapports ».</p>
        ) : (
          <ul className="me-liste">
            {rapports.map((r) => (
              <li key={r.id} className="me-carte">
                <div>
                  <strong>{r.titre}</strong>
                  <span>
                    {r.classe} · {r.chapitre} · mode {r.mode.toLowerCase()} · enregistré le {date(r.enregistreLe)}
                  </span>
                </div>
                <button type="button" className="lb-btn" onClick={() => setOuvert(r)}>
                  Voir
                </button>
                <button
                  type="button"
                  className="lb-icone lb-icone--danger"
                  aria-label={`Supprimer le rapport du ${date(r.enregistreLe)}`}
                  onClick={() => {
                    supprimerRapport(stockageNavigateur, r.id);
                    setRapports(listerRapports(stockageNavigateur));
                    if (ouvert?.id === r.id) setOuvert(null);
                  }}
                >
                  <Trash2 size={16} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
      {ouvert && (
        <article className="ft me-rapport">
          <div className="ft-actions no-print">
            <button type="button" className="lb-btn lb-btn--plein" onClick={() => window.print()}>
              <Printer size={16} aria-hidden="true" /> Imprimer ou enregistrer en PDF
            </button>
            <button type="button" className="lb-btn lb-btn--clair" onClick={() => setOuvert(null)}>
              <X size={16} aria-hidden="true" /> Fermer
            </button>
          </div>
          <FicheRapport r={ouvert.contenu} />
        </article>
      )}
    </div>
  );
}
