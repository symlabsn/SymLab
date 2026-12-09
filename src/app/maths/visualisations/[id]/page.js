import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight, TriangleAlert } from 'lucide-react';
import Footer from '@/components/Footer';
import Visualisation from '@/components/chapitre/Visualisation';
import { DEMOS, WIDGETS } from '@/components/maths/registre';
import { chapitresAvecVisualisation } from '@/contenus';
import { chapitreParRef } from '@/modules/courses';
import '../../../bibliotheque/chapitre.css';

// Une page par visualisation disponible : démonstration et chapitres qui l'utilisent.
export function generateStaticParams() {
  return Object.keys(WIDGETS)
    .filter((id) => DEMOS[id])
    .map((id) => ({ id }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { id } = await params;
  const d = DEMOS[id];
  return d ? { title: `${d.titre} · Maths 2D/3D · SymLab`, description: d.description } : {};
}

export default async function VisualisationPage({ params }) {
  const { id } = await params;
  const d = DEMOS[id];
  if (!d || !WIDGETS[id]) notFound();
  const chapitres = chapitresAvecVisualisation(id)
    .map((ref) => chapitreParRef(ref))
    .filter(Boolean);

  return (
    <>
      <div className="rub">
        <header className="rub-tete">
          <ol className="fil" aria-label="Fil d’Ariane">
            <li>
              <Link href="/maths">Maths 2D/3D</Link>
            </li>
            <li aria-current="page">Visualisation</li>
          </ol>
          <h1>{d.titre}</h1>
          <p>{d.description}</p>
        </header>

        <section className="rub-section" aria-label="Visualisation">
          <Visualisation widget={id} titre={d.titre} consigne={d.consigne} props={d.props} />
          <p className="rub-note chap-avertissement" style={{ marginTop: 12 }}>
            <TriangleAlert size={18} aria-hidden="true" />
            <span>Visualisation SymLab : ses calculs sont testés automatiquement, mais un enseignant ne l’a pas encore relue.</span>
          </p>
        </section>

        <section className="rub-section" aria-labelledby="visu-chapitres">
          <h2 id="visu-chapitres">Dans les chapitres</h2>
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
            <p>Aucun chapitre en ligne n’utilise encore cette visualisation.</p>
          )}
        </section>
      </div>
      <Footer />
    </>
  );
}
