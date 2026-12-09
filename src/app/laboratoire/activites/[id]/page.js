import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight, TriangleAlert } from 'lucide-react';
import Footer from '@/components/Footer';
import Visualisation from '@/components/chapitre/Visualisation';
import { DEMOS_SVT, WIDGETS_SVT } from '@/components/svt/registre-svt';
import { chapitresAvecVisualisation } from '@/contenus';
import { chapitreParRef } from '@/modules/courses';
import '../../../bibliotheque/chapitre.css';

// Une page par matériel ou activité du laboratoire de SVT : démonstration et chapitres qui l'utilisent.
export function generateStaticParams() {
  return Object.keys(WIDGETS_SVT)
    .filter((id) => DEMOS_SVT[id])
    .map((id) => ({ id }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { id } = await params;
  const d = DEMOS_SVT[id];
  return d ? { title: `${d.titre} · Laboratoire · SymLab`, description: d.description } : {};
}

export default async function ActiviteLaboPage({ params }) {
  const { id } = await params;
  const d = DEMOS_SVT[id];
  if (!d || !WIDGETS_SVT[id]) notFound();
  const chapitres = chapitresAvecVisualisation(id)
    .map((ref) => chapitreParRef(ref))
    .filter(Boolean);

  return (
    <>
      <div className="rub">
        <header className="rub-tete">
          <ol className="fil" aria-label="Fil d’Ariane">
            <li>
              <Link href="/laboratoire">Laboratoire</Link>
            </li>
            <li aria-current="page">SVT</li>
          </ol>
          <h1>{d.titre}</h1>
          <p>{d.description}</p>
        </header>

        <section className="rub-section" aria-label="Activité">
          <Visualisation widget={id} titre={d.titre} consigne={d.consigne} props={d.props} />
          <p className="rub-note chap-avertissement" style={{ marginTop: 12 }}>
            <TriangleAlert size={18} aria-hidden="true" />
            <span>
              Matériel virtuel SymLab : son modèle est simplifié et testé automatiquement (règles et ordres de grandeur dans la
              documentation du laboratoire), mais un enseignant de SVT ne l’a pas encore relu.
            </span>
          </p>
        </section>

        <section className="rub-section" aria-labelledby="activite-chapitres">
          <h2 id="activite-chapitres">Dans les chapitres</h2>
          {chapitres.length ? (
            <div className="grid gap-2">
              {chapitres.map(({ classe, matiere, chapitre }) => (
                <Link key={chapitre.ref} href={`/bibliotheque/${classe.id}/${matiere.id}/${chapitre.slug}`} className="rub-lien">
                  <span>
                    {chapitre.code} · {chapitre.title}
                    <small>
                      {matiere.label} · {classe.label}
                    </small>
                  </span>
                  <ChevronRight size={18} aria-hidden="true" />
                </Link>
              ))}
            </div>
          ) : (
            <p>Aucun chapitre en ligne n’utilise encore cette activité.</p>
          )}
        </section>
      </div>
      <Footer />
    </>
  );
}
