import Link from "next/link";
import {
  Atom,
  ChevronRight,
  CircleCheck,
  FlaskConical,
  Leaf,
  NotebookPen,
  Shapes,
  TestTubes,
} from "lucide-react";
import Footer from "@/components/Footer";
import { SUBJECTS, publishedInvestigations } from "@/modules/lab";
import { TP_COLLEGE, lienTP } from "@/app/bibliotheque/classes";
import { DEMOS_SVT } from "@/components/svt/registre-svt";
import { ACTIVITES_6E_REMPLACEES } from "@/components/college/remplacants";
import { DEMOS_PC } from "@/components/pc/registre-pc";
import { EXPERIENCES } from "@/lab-engine/experiences";
import { MODES } from "@/lab-engine/core/types";

export const metadata = {
  title: "Laboratoire · SymLab",
  description:
    "Le laboratoire virtuel de SymLab : enquêtes à mener, TP guidés du collège, expériences en 3D reliées aux chapitres, visualisations de maths.",
};

const TEINTE = { pc: "pc", svt: "svt", maths: "ma" };

// Les trois moteurs pédagogiques du plan du site : ce qui existe aujourd'hui, puis ce qui est prévu.
const MOTEURS = [
  {
    titre: "Physique-Chimie Labo",
    Icon: Atom,
    teinte: "pc",
    existe: [
      "Enquêtes : loi d’Ohm, pendule, ressort, bissap",
      "TP guidés : masse volumique, lentille, pH",
      "Matériel de la 4e : balance et éprouvette, dynamomètre, circuits, optique, mélanges, chimie",
    ],
    prevu:
      "Matériel à manipuler (piles, fils, résistances, interrupteurs, multimètres), verrerie, instruments (balance, thermomètre, pH-mètre, chronomètre) et montages interactifs, chapitre par chapitre, en commençant par le collège.",
    liens: [
      { href: "#pc-materiel", label: "Matériel de physique-chimie" },
      { href: "/labo", label: "Labo d’investigation" },
    ],
  },
  {
    titre: "SVT Laboratoire",
    Icon: Leaf,
    teinte: "svt",
    existe: [
      "Microscope optique, test de l’amidon, germination (6e)",
      "Enquêtes : le cœur pendant l’effort, le temps de réaction",
      "Modèles 3D du vivant (cellule, ADN, organes)",
    ],
    prevu:
      "Cellules, tissus et organes en 3D, dissections virtuelles, écosystèmes et expériences guidées pour les autres classes, une classe après l’autre.",
    liens: [
      { href: "#svt-materiel", label: "Matériel de SVT" },
      { href: "/labo", label: "Labo d’investigation" },
    ],
  },
  {
    titre: "Mathématiques 2D/3D",
    Icon: Shapes,
    teinte: "ma",
    existe: [
      "Visualisations du collège : angles, triangles, Pythagore, Thalès…",
      "TP guidés : fractions, Pythagore",
    ],
    prevu:
      "Géométrie dynamique, fonctions, espace 3D, algèbre, statistiques et probabilités, avec curseurs, zoom, rotation et export, à tous les niveaux.",
    liens: [{ href: "/maths", label: "Maths 2D/3D" }],
  },
];

const DISCIPLINE = { svt: "svt", pc: "pc", ma: "maths", maths: "maths" };
const NOM_DISCIPLINE = {
  svt: "SVT",
  pc: "Physique-chimie",
  maths: "Mathématiques",
};

export default async function LaboratoirePage({ searchParams }) {
  const sp = (await searchParams) || {};
  // Vue d'un niveau (lien « Expériences et TP guidés » de la Bibliothèque) : seulement ses éléments.
  const classe =
    typeof sp.classe === "string" && /^[0-9a-z-]{2,8}$/.test(sp.classe)
      ? sp.classe
      : null;
  const discipline = classe ? DISCIPLINE[sp.matiere] || null : null;
  const experiences = Object.values(EXPERIENCES).filter(
    (e) =>
      (!classe || e.classe === classe) &&
      (!discipline || e.discipline === discipline),
  );
  const tps = TP_COLLEGE.filter(
    (t) =>
      (!classe || t.classe === classe) &&
      (!discipline || DISCIPLINE[t.matiere] === discipline),
  );
  const enquetes = classe ? [] : publishedInvestigations();
  return (
    <>
      <div className="rub">
        <header className="rub-tete">
          <p className="eyebrow">Laboratoire virtuel</p>
          <h1>
            {classe
              ? `Expériences et TP guidés · ${discipline ? `${NOM_DISCIPLINE[discipline]} ` : ""}${classe}`
              : "Laboratoire"}
          </h1>
          <p>
            Manipuler, observer, mesurer et expérimenter en physique-chimie et
            en SVT ; voir les mathématiques bouger en 2D et en 3D.
          </p>
        </header>

        <section className="rub-section" aria-labelledby="labo-experiences">
          <h2 id="labo-experiences">
            Expériences complètes du laboratoire virtuel
          </h2>
          <p>
            Paillasse en 3D (ou en 2D sur les téléphones modestes) où chaque
            geste change le résultat calculé par le modèle : manipuler, régler,
            mesurer, observer, conclure. Modes guidé, libre et défi ; fiche de
            TP remplie au fil de l’expérience. Chaque expérience est reliée à un
            chapitre du programme.
          </p>
          <div className="rub-grille">
            {experiences.map((e) => (
              <article key={e.id} className="rub-carte">
                <div className="rub-carte-tete">
                  <span
                    className={`rub-ico ${TEINTE[e.discipline]}`}
                    style={{
                      background: `var(--${TEINTE[e.discipline]}-soft)`,
                      color: `var(--${TEINTE[e.discipline]})`,
                    }}
                  >
                    {e.discipline === "maths" ? (
                      <Shapes size={22} aria-hidden="true" />
                    ) : e.discipline === "svt" ? (
                      <Leaf size={22} aria-hidden="true" />
                    ) : (
                      <Atom size={22} aria-hidden="true" />
                    )}
                  </span>
                </div>
                <h3>{e.titre}</h3>
                <p>
                  {e.disciplineLabel} {e.classe} · chapitre{" "}
                  <Link href={e.chapitreUrl} prefetch={false}>
                    {e.chapitreTitre}
                  </Link>{" "}
                  · {e.dureeMinutes} min · modes{" "}
                  {MODES.filter((m) => e.modes.includes(m.id))
                    .map((m) => m.label.toLowerCase())
                    .join(", ")}
                </p>
                <p>{e.problematique}</p>
                <div className="flex flex-wrap gap-2 mt-1">
                  <Link
                    href={`/laboratoire/experiences/${e.id}`}
                    className="btn-sym btn-sym-primary btn-sym-sm"
                    prefetch={false}
                  >
                    Ouvrir l’expérience
                  </Link>
                  <Link
                    href={`/laboratoire/experiences/${e.id}/fiche`}
                    className="btn-sym btn-sym-sm"
                    prefetch={false}
                  >
                    Fiche de TP
                  </Link>
                </div>
              </article>
            ))}
            <Link
              href="/laboratoire/mes-experiences"
              className="rub-lien"
              prefetch={false}
            >
              <span>
                Mes expériences et mes rapports
                <small>
                  Le travail commencé sur cet appareil et les fiches de TP
                  enregistrées.
                </small>
              </span>
              <ChevronRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>

        {classe ? (
          <p className="rub-note">
            Seuls les éléments de la {classe} sont affichés.{" "}
            <Link href="/laboratoire" className="underline font-bold">
              Voir tout le laboratoire
            </Link>
          </p>
        ) : null}

        {classe ? null : (
          <>
            <section className="rub-section" aria-labelledby="labo-moteurs">
              <h2 id="labo-moteurs">Trois laboratoires</h2>
              <div className="rub-grille">
                {MOTEURS.map(
                  ({ titre, Icon, teinte, existe, prevu, liens }) => (
                    <article key={titre} className="rub-carte">
                      <div className="rub-carte-tete">
                        <span
                          className={`rub-ico ${teinte}`}
                          style={{
                            background: `var(--${teinte}-soft)`,
                            color: `var(--${teinte})`,
                          }}
                        >
                          <Icon size={22} aria-hidden="true" />
                        </span>
                      </div>
                      <h3>{titre}</h3>
                      <ul className="rub-liste">
                        {existe.map((e) => (
                          <li key={e}>
                            <CircleCheck size={16} aria-hidden="true" /> {e}
                          </li>
                        ))}
                      </ul>
                      <p>
                        <span className="pill warn">En préparation</span>{" "}
                        {prevu}
                      </p>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {liens.map((l) => (
                          <Link
                            key={l.href + l.label}
                            href={l.href}
                            className="btn-sym btn-sym-primary btn-sym-sm"
                          >
                            {l.label}
                          </Link>
                        ))}
                      </div>
                    </article>
                  ),
                )}
              </div>
            </section>

            <section
              className="rub-section"
              id="pc-materiel"
              aria-labelledby="labo-pc"
            >
              <h2 id="labo-pc">Matériel de physique-chimie</h2>
              <p>
                Balance, éprouvette, dynamomètre, circuits, banc d’optique,
                verrerie de séparation et modèles moléculaires, utilisés dans
                les chapitres de physique-chimie de 4e et de 3e. Modèles
                simplifiés et testés ; un enseignant de physique-chimie ne les a
                pas encore relus.
              </p>
              <div className="rub-grille">
                {Object.entries(DEMOS_PC).map(([id, d]) => (
                  <Link
                    key={id}
                    href={`/laboratoire/activites/${id}`}
                    className="rub-lien"
                  >
                    <span>
                      {d.titre}
                      <small>{d.description}</small>
                    </span>
                    <ChevronRight size={18} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </section>

            <section
              className="rub-section"
              id="svt-materiel"
              aria-labelledby="labo-svt"
            >
              <h2 id="labo-svt">Matériel et activités de SVT de 5e</h2>
              <p>
                À manipuler au doigt ou au clavier, avec une fiche à remplir. En
                6e, chaque leçon a désormais son atelier sur la paillasse 3D du
                laboratoire virtuel (plus haut).
              </p>
              <div className="rub-grille">
                {Object.entries(DEMOS_SVT)
                  .filter(([id]) => !ACTIVITES_6E_REMPLACEES[id])
                  .map(([id, d]) => (
                    <Link
                      key={id}
                      href={`/laboratoire/activites/${id}`}
                      className="rub-lien"
                    >
                      <span>
                        {d.titre}
                        <small>{d.description}</small>
                      </span>
                      <ChevronRight size={18} aria-hidden="true" />
                    </Link>
                  ))}
              </div>
            </section>
          </>
        )}

        {classe ? null : (
          <section className="rub-section" aria-labelledby="labo-enquetes">
            <h2 id="labo-enquetes">Les enquêtes du labo</h2>
            <p>
              Une question, une hypothèse, des mesures, un graphique et une
              conclusion tirée de tes propres résultats. Elles marchent aussi
              sans connexion.
            </p>
            <div className="rub-grille">
              {enquetes.map((inv) => (
                <Link
                  key={inv.id}
                  href={`/labo/${inv.id}`}
                  className="rub-lien"
                >
                  <span>
                    {inv.title}
                    <small>
                      {SUBJECTS[inv.subj]?.label} · {inv.levels.join(", ")}
                    </small>
                  </span>
                  <ChevronRight size={18} aria-hidden="true" />
                </Link>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/labo/cahier"
                className="btn-sym btn-sym-ghost btn-sym-sm"
              >
                <NotebookPen size={16} aria-hidden="true" /> Mon cahier de labo
              </Link>
              <Link
                href="/labo/libre"
                className="btn-sym btn-sym-ghost btn-sym-sm"
              >
                <TestTubes size={16} aria-hidden="true" /> Labo libre
              </Link>
            </div>
          </section>
        )}

        {tps.length ? (
          <section className="rub-section" id="tp" aria-labelledby="labo-tp">
            <h2 id="labo-tp">
              {classe ? `TP guidés de ${classe}` : "TP guidés du collège"}
            </h2>
            <p>
              Chaque TP appartient à un chapitre de cours : consignes,
              manipulation, mesures et conclusion.
            </p>
            <div className="rub-grille">
              {tps.map((t) => (
                <Link key={t.id} href={lienTP(t)} className="rub-lien">
                  <span>
                    <FlaskConical
                      size={16}
                      aria-hidden="true"
                      style={{
                        display: "inline",
                        marginRight: 6,
                        color: "var(--lab)",
                      }}
                    />
                    {t.titre}
                    <small>
                      {t.classe} ·{" "}
                      {t.matiere === "ma"
                        ? "Mathématiques"
                        : t.matiere === "pc"
                          ? "Physique-Chimie"
                          : "SVT"}{" "}
                      · chapitre {t.chapitre.code} · {t.chapitre.titre}
                    </small>
                  </span>
                  <ChevronRight size={18} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        <section className="rub-section" aria-labelledby="labo-regle">
          <h2 id="labo-regle">Ce que doit permettre chaque simulation</h2>
          <p className="rub-carte">
            Une simulation n’est pas une animation passive : l’élève
            sélectionne, déplace, connecte, règle, mesure, recommence et
            explique. Les résultats doivent être cohérents avec un modèle
            scientifique validé.
          </p>
        </section>
      </div>
      <Footer />
    </>
  );
}
