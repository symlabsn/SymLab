import Link from 'next/link';
import { CircleCheck, ShieldCheck, Smartphone } from 'lucide-react';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Espace parent ou tuteur · SymLab',
  description:
    'L’espace des parents et tuteurs légaux de SymLab est en préparation. Aujourd’hui, aucun compte n’est demandé : les progrès restent sur l’appareil de l’élève.',
};

// Ce que l'espace parent devra permettre (prompt maître, section 12), selon le cadre légal applicable.
const PREVU = [
  'Relier son compte à celui de son enfant, lorsque c’est requis',
  'Donner ou retirer les consentements applicables',
  'Recevoir des nouvelles pédagogiques limitées (travaux rendus, progrès)',
  'Consulter les informations prévues par le cadre légal',
  'Demander l’accès, la correction ou la suppression des données de son enfant',
];

export default function ParentsPage() {
  return (
    <>
      <div className="rub">
        <header className="rub-tete">
          <p className="eyebrow">Espaces</p>
          <h1>Espace parent ou tuteur</h1>
          <p>Suivre les progrès de son enfant et garder la main sur ses données.</p>
        </header>

        <section className="rub-section" aria-labelledby="par-aujourdhui">
          <h2 id="par-aujourdhui">Aujourd’hui</h2>
          <div className="rub-grille">
            <article className="rub-carte">
              <div className="rub-carte-tete">
                <span className="rub-ico">
                  <Smartphone size={22} aria-hidden="true" />
                </span>
              </div>
              <h3>Aucun compte n’est demandé</h3>
              <p>
                Les progrès, le cahier de labo et les notes de votre enfant sont enregistrés seulement dans le navigateur
                de l’appareil qu’il utilise. Vous pouvez les regarder avec lui dans « Mon espace ».
              </p>
              <Link href="/espace" className="btn-sym btn-sym-ghost btn-sym-sm justify-self-start">
                Ouvrir Mon espace
              </Link>
            </article>
            <article className="rub-carte">
              <div className="rub-carte-tete">
                <span className="rub-ico" style={{ background: 'var(--ok-soft)', color: 'var(--ok)' }}>
                  <ShieldCheck size={22} aria-hidden="true" />
                </span>
              </div>
              <h3>Ce que SymLab garde</h3>
              <p>
                La page Confidentialité liste ce qui est enregistré sur l’appareil et permet de tout effacer en un
                geste.
              </p>
              <Link href="/confidentialite" className="btn-sym btn-sym-ghost btn-sym-sm justify-self-start">
                Voir la page Confidentialité
              </Link>
            </article>
          </div>
        </section>

        <section className="rub-section" aria-labelledby="par-prevu">
          <h2 id="par-prevu">
            Ce qui est prévu <span className="pill warn">En préparation</span>
          </h2>
          <p>
            Quand les comptes élèves existeront, cet espace permettra, selon ce que la loi sénégalaise demande pour les
            mineurs :
          </p>
          <ul className="rub-liste rub-carte">
            {PREVU.map((p) => (
              <li key={p}>
                <CircleCheck size={16} aria-hidden="true" /> {p}
              </li>
            ))}
          </ul>
          <p className="rub-note">
            Les règles exactes (âge, consentement des parents, démarches auprès de la Commission de protection des
            données personnelles) seront fixées avec un juriste avant l’ouverture des comptes.
          </p>
        </section>
      </div>
      <Footer />
    </>
  );
}
