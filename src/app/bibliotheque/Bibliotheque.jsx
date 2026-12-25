"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronRight, ClipboardCheck, FlaskConical, Info } from "lucide-react";
import dynamic from "next/dynamic";
import Footer from "@/components/Footer";
import { courses } from "@/app/courses/courseData";
import {
  CLASSES,
  MATIERES_BIBLIO,
  NIVEAUX_COMPLETS,
  ORDRE_MATIERES,
  TP_COLLEGE,
  lienChapitres,
  lienTP,
  nouvellePage,
  trouverClasse,
} from "./classes";
import { useEffect } from "react";

const tpParId = (id) => TP_COLLEGE.find((t) => t.id === id) || null;

// Le module du collège (cours, TP) n'est chargé que lorsqu'on ouvre un cours.
const CollegeModule = dynamic(
  () => import("@/components/college/CollegeModule"),
  {
    ssr: false,
    loading: () => (
      <p className="p-6 text-center" style={{ color: "var(--muted)" }}>
        Chargement du cours…
      </p>
    ),
  },
);

const TITRES_COURS = Object.fromEntries(courses.map((c) => [c.id, c.title]));

function url(params) {
  const q = new URLSearchParams(Object.entries(params).filter(([, v]) => v));
  return `/bibliotheque?${q.toString()}`;
}

export default function Bibliotheque({
  cycle,
  classe,
  matiere,
  vue,
  tp,
  resume = {},
}) {
  const router = useRouter();
  const c = trouverClasse(cycle, classe);

  // Collège : le cours (ou le TP guidé) s'ouvre dans le module du collège. Pour un niveau complet, le
  // serveur redirige déjà vers les nouvelles pages ; ceci couvre la navigation dans le navigateur.
  const versNouveau = nouvellePage({ cycle, classe, matiere, vue, tp });
  useEffect(() => {
    if (versNouveau) router.replace(versNouveau);
  }, [versNouveau, router]);
  if (versNouveau) {
    return (
      <p className="p-6 pt-24 text-center" style={{ color: "var(--muted)" }}>
        Ouverture de la nouvelle page… <Link href={versNouveau}>Continuer</Link>
      </p>
    );
  }

  if (cycle === "college" && (vue === "cours" || tp)) {
    const leTP = tp ? tpParId(tp) : null;
    return (
      <div
        className="min-h-screen pt-16 sm:pt-18"
        style={{ background: "var(--bg)", color: "var(--ink)" }}
      >
        {leTP ? (
          <p className="bib-tp-chapitre">
            <FlaskConical size={16} aria-hidden="true" /> Ce TP guidé fait
            partie du chapitre{" "}
            {leTP.chapitre.page ? (
              <Link href={leTP.chapitre.page}>
                {leTP.chapitre.code} · {leTP.chapitre.titre}
              </Link>
            ) : (
              <b>
                {leTP.chapitre.code} · {leTP.chapitre.titre}
              </b>
            )}{" "}
            ({leTP.classe}).
          </p>
        ) : null}
        <CollegeModule
          key={`${c.id}-${matiere || ""}-${tp || ""}`}
          initialClass={c.id}
          initialTab="cours"
          initialSubj={matiere && c.matieres.includes(matiere) ? matiere : null}
          initialTP={tp}
          backLabel="Bibliothèque"
          onBack={() => router.push(url({ cycle: "college", classe: c.id }))}
        />
      </div>
    );
  }

  return (
    <>
      <div className="rub">
        <header className="rub-tete">
          <p className="eyebrow">Programme officiel</p>
          <h1>Bibliothèque scientifique</h1>
          <p>
            Cours, exercices, TP et ressources pédagogiques, classe par classe :
            mathématiques, physique-chimie et SVT.
          </p>
        </header>

        <nav className="bib-cycles" aria-label="Cycle">
          <Link
            href={url({ cycle: "college", matiere })}
            aria-current={cycle === "college" ? "page" : undefined}
          >
            <b>Collège</b> 6e – 3e
          </Link>
          <Link
            href={url({ cycle: "lycee", matiere })}
            aria-current={cycle === "lycee" ? "page" : undefined}
          >
            <b>Lycée</b> 2nde S – Tle S1 et S2
          </Link>
        </nav>

        <nav className="bib-classes" aria-label="Classe">
          {CLASSES[cycle].map((k) => (
            <Link
              key={k.id}
              href={url({ cycle, classe: k.id, matiere })}
              aria-current={k.id === c.id ? "page" : undefined}
            >
              {k.label}
              {k.examen && <small>{k.examen}</small>}
            </Link>
          ))}
        </nav>

        {c.serie && (
          <p className="rub-note bib-note">
            <Info size={16} aria-hidden="true" />
            <span>
              {c.id.startsWith("1re")
                ? "Les séries S1 et S2 suivent les mêmes chapitres en mathématiques et en physique-chimie. En SVT, la S1 suit 12 des 28 leçons : la liste indique lesquelles."
                : "Les cours en ligne ne séparent pas encore les séries S1 et S2 : les deux ouvrent les mêmes cours de Terminale S."}
            </span>
          </p>
        )}

        <section className="rub-section" aria-labelledby="bib-titre-classe">
          <h2 id="bib-titre-classe">
            {cycle === "college" ? "Collège" : "Lycée"} · {c.label}
          </h2>
          <div className="bib-matieres">
            {ORDRE_MATIERES.map((m) =>
              cycle === "college" ? (
                <CarteCollege
                  key={m}
                  classe={c}
                  m={m}
                  enAvant={m === matiere}
                  chapitres={resume[c.id]?.[m]}
                />
              ) : (
                <CarteLycee
                  key={m}
                  classe={c}
                  m={m}
                  enAvant={m === matiere}
                  chapitres={resume[c.id]?.[m]}
                />
              ),
            )}
          </div>
        </section>

        <section className="rub-section" aria-labelledby="bib-titre-eval">
          <h2 id="bib-titre-eval">Évaluations</h2>
          <div className="rub-grille">
            <div className="rub-carte">
              <h3>Dans chaque chapitre</h3>
              <p>
                Des quiz et des exercices corrigés pour vérifier ce que tu as
                compris.
              </p>
            </div>
            <Link href="/exams" className="rub-lien">
              <span>
                <ClipboardCheck
                  size={18}
                  aria-hidden="true"
                  style={{
                    display: "inline",
                    marginRight: 8,
                    color: "var(--lab)",
                  }}
                />
                Sujets blancs {cycle === "college" ? "du BFEM" : "du BAC"}
                <small>Pour s’entraîner dans les conditions de l’examen</small>
              </span>
              <ChevronRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}

function TeteMatiere({ m, contenu = MATIERES_BIBLIO[m].contenu }) {
  const { nom, Icon } = MATIERES_BIBLIO[m];
  return (
    <div className="bib-carte-tete">
      <span className="bib-carte-ico" aria-hidden="true">
        <Icon size={24} />
      </span>
      <div>
        <h3>{nom}</h3>
        <p>{contenu}</p>
      </div>
    </div>
  );
}

function Lien({ href, titre, detail }) {
  return (
    <Link href={href} className="rub-lien">
      <span>
        {titre}
        {detail && <small>{detail}</small>}
      </span>
      <ChevronRight size={18} aria-hidden="true" />
    </Link>
  );
}

// Lien vers la liste des chapitres du programme (pages V2), avec leur avancement.
function LienChapitres({ classe, chapitres, lycee = false }) {
  if (!chapitres?.total) return null;
  const { total, pages, matiere } = chapitres;
  if (lycee && pages) {
    return (
      <Lien
        href={`/bibliotheque/${classe.id}/${matiere}`}
        titre="Cours et exercices"
        detail={
          pages === total
            ? `${total} chapitres complets avec exercices corrigés et quiz`
            : `${pages} chapitres complets sur ${total}`
        }
      />
    );
  }
  return (
    <Lien
      href={`/bibliotheque/${classe.id}/${matiere}`}
      titre="Chapitres du programme"
      detail={`${total} chapitres · ${pages ? `${pages} nouvelle${pages > 1 ? "s" : ""} page${pages > 1 ? "s" : ""} interactive${pages > 1 ? "s" : ""}` : "nouvelles pages en préparation"}`}
    />
  );
}

function CarteCollege({ classe, m, enAvant, chapitres }) {
  const enseignee = classe.matieres.includes(m);
  const tps = TP_COLLEGE.filter(
    (t) => t.classe === classe.id && t.matiere === m,
  );
  return (
    <article
      className={`bib-carte bib-${m} ${enAvant ? "bib-carte-en-avant" : ""}`}
    >
      <TeteMatiere m={m} />
      <div className="bib-carte-corps">
        {!enseignee ? (
          <p className="bib-absente">La physique-chimie commence en 4e.</p>
        ) : (
          <>
            <LienChapitres classe={classe} chapitres={chapitres} />
            <Lien
              href={
                NIVEAUX_COMPLETS.includes(classe.id)
                  ? lienChapitres(classe.id, m)
                  : url({
                      cycle: "college",
                      classe: classe.id,
                      matiere: m,
                      vue: "cours",
                    })
              }
              titre="Cours et exercices"
              detail={`Les chapitres du programme de ${classe.label}`}
            />
            {m === "ma" && (
              <Lien
                href={`/maths?classe=${classe.id}`}
                titre="Visualisations 2D/3D"
                detail={`Les figures et ateliers de ${classe.label}`}
              />
            )}
            {m !== "ma" && (
              <Lien
                href={`/laboratoire?classe=${classe.id}&matiere=${m}`}
                titre="Expériences et TP guidés"
                detail={`Les simulations 3D et TP de ${classe.label}`}
              />
            )}
            {tps.map((t) => (
              <Link key={t.id} href={lienTP(t)} className="rub-lien bib-tp">
                <span>
                  <FlaskConical size={16} aria-hidden="true" /> TP guidé
                  <small>
                    {t.titre} · chapitre {t.chapitre.code}
                  </small>
                </span>
                <ChevronRight size={18} aria-hidden="true" />
              </Link>
            ))}
          </>
        )}
      </div>
    </article>
  );
}

function CarteLycee({ classe, m, enAvant, chapitres }) {
  // Quand tous les chapitres ont leur page, l'ancien cours n'est plus proposé (comme au collège).
  const complet = chapitres?.total > 0 && chapitres.pages === chapitres.total;
  const ids = complet ? [] : classe.cours[m] || [];
  return (
    <article
      className={`bib-carte bib-${m} ${enAvant ? "bib-carte-en-avant" : ""}`}
    >
      <TeteMatiere m={m} contenu="Cours • exercices • quiz" />
      <div className="bib-carte-corps">
        <LienChapitres classe={classe} chapitres={chapitres} lycee />
        {ids.map((id) => (
          <Lien
            key={id}
            href={`/courses?course=${id}`}
            titre={TITRES_COURS[id] || id}
            detail={
              id.startsWith("entrainement")
                ? "Exercices corrigés et problèmes"
                : "Cours et exercices"
            }
          />
        ))}
        {m === "pc" && (
          <Lien
            href="/labo"
            titre="Labo d’investigation"
            detail="Mesurer, tracer, conclure"
          />
        )}
      </div>
    </article>
  );
}
