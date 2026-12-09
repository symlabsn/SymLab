import Link from 'next/link';
import { CircleCheck, LockKeyhole } from 'lucide-react';
import Footer from '@/components/Footer';
import { PROGRAMMES, SOURCES, SUBJECTS, itemsOf } from '@/modules/academic';

export const metadata = {
  title: 'Back-office SymLab',
  description: 'Back-office de SymLab : programmes, contenus, validation et publication. Aperçu, sans compte.',
  robots: { index: false },
};

// Modules du back-office (prompt maître, section 12). Aucun n'est branché : il faut
// d'abord des comptes, un serveur et un contrôle des droits côté serveur.
const MODULES = [
  'Utilisateurs, rôles et établissements',
  'Programmes, classes, séries, matières et chapitres',
  'Cours et ressources',
  'Simulations et matériel virtuel',
  'Validation scientifique et pédagogique',
  'Versions et publication',
  'Offres, abonnements, licences et paiements',
  'Support et incidents',
  'Journal d’audit',
];

const CONFIANCE = { officiel: 'Texte officiel', 'a-verifier': 'À confronter au texte officiel' };

export default function AdminPage() {
  return (
    <>
      <div className="rub">
        <header className="rub-tete">
          <p className="eyebrow">Espaces</p>
          <h1>Back-office SymLab</h1>
          <p>Programmes, contenus, circuit de validation et publication.</p>
        </header>

        <p className="rub-note" style={{ marginTop: 20 }}>
          <LockKeyhole size={16} aria-hidden="true" style={{ display: 'inline', marginRight: 6 }} />
          Aperçu en lecture seule : sans comptes ni serveur, aucune action d’édition n’est possible ici. Cette page ne
          montre que des informations publiques sur les programmes.
        </p>

        <section className="rub-section" aria-labelledby="adm-couverture">
          <h2 id="adm-couverture">Programmes du référentiel</h2>
          <p>
            Chaque cours, exercice ou simulation se rattache à un chapitre de ces programmes. Le détail par chapitre est
            dans la bibliothèque.
          </p>
          <div className="rub-carte" style={{ overflowX: 'auto' }}>
            <table className="conf-table">
              <thead>
                <tr>
                  <th scope="col">Programme</th>
                  <th scope="col">Classe</th>
                  <th scope="col">Matière</th>
                  <th scope="col">Chapitres</th>
                  <th scope="col">Source</th>
                  <th scope="col">Confiance</th>
                </tr>
              </thead>
              <tbody>
                {PROGRAMMES.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <code>{p.id}</code>
                    </td>
                    <td>
                      {p.level}
                      {p.series ? ` ${p.series.join('/')}` : ''}
                    </td>
                    <td>{SUBJECTS[p.subject]?.label}</td>
                    <td>{itemsOf(p).length}</td>
                    <td>{SOURCES[p.source]?.title || p.source}</td>
                    <td>
                      <span className={`pill ${p.confidence === 'officiel' ? 'ok' : 'warn'}`}>{CONFIANCE[p.confidence]}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rub-section" aria-labelledby="adm-modules">
          <h2 id="adm-modules">
            Modules prévus <span className="pill warn">En préparation</span>
          </h2>
          <ul className="rub-liste rub-carte">
            {MODULES.map((m) => (
              <li key={m}>
                <CircleCheck size={16} aria-hidden="true" /> {m}
              </li>
            ))}
          </ul>
          <p>
            Le circuit de validation suivi aujourd’hui est décrit dans le dépôt (docs/QUALITE_ET_DEPLOIEMENT.md) ; les
            statuts des chapitres sont affichés dans la <Link href="/bibliotheque" className="underline">bibliothèque</Link>.
          </p>
        </section>
      </div>
      <Footer />
    </>
  );
}
