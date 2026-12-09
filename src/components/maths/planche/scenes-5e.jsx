// Scènes de la planche de géométrie ajoutées pour la 5e : symétrie centrale, angles formés
// par deux droites et une sécante, parallélogrammes particuliers. Même contrat que
// ./scenes.jsx (points en cm sur une planche de 12 × 8, y vers le haut).
// Calculs : src/lib/maths/geometrie.js.
import {
  alignes,
  angleSommet,
  angleVecteurs,
  distance,
  etiquetteMesure,
  milieu,
  natureAngle,
  positionDroites,
  surPlanche,
  symetriqueCentral,
} from '@/lib/maths/geometrie';
import { AngleDroit, ArcAngle, Chapeau, Codage, Cote, Droite, MesureAngle, NomDroite, PointFixe, Polygone, Seg } from './dessin';

const plus = (P, u, t = 1) => [P[0] + u[0] * t, P[1] + u[1] * t];
const moins = (A, B) => [A[0] - B[0], A[1] - B[1]];
const unite = (u) => {
  const n = Math.hypot(u[0], u[1]) || 1;
  return [u[0] / n, u[1] / n];
};
const degres = (x) => etiquetteMesure(x, 'deg').replace('≈ ', 'environ ');

// --- Symétrie centrale ---------------------------------------------------------------------

const symetrieCentrale = {
  points: { O: [6, 4], A: [2, 2], B: [4.5, 1.5], C: [3.5, 4.5] },
  options: [{ id: 'segments', type: 'bascule', libelle: 'Segments [AA′], [BB′], [CC′]', defaut: true }],
  dessin: ({ v, p, o }) => {
    const { O, A, B, C } = p;
    const im = [A, B, C].map((X) => symetriqueCentral(X, O));
    const centreImage = milieu(milieu(im[0], im[1]), im[2]);
    return (
      <>
        <Polygone v={v} points={[A, B, C]} />
        <Polygone v={v} points={im} className="geo-surface-2" />
        {o.segments
          ? [A, B, C].map((X, i) =>
              distance(X, O) < 0.2 ? null : (
                <g key={i}>
                  <Seg v={v} a={X} b={im[i]} className="geo-tirets" />
                  <Codage v={v} a={X} b={O} n={i + 1} />
                  <Codage v={v} a={O} b={im[i]} n={i + 1} />
                </g>
              ),
            )
          : null}
        {im.map((X, i) => (surPlanche(X) ? <PointFixe key={i} v={v} P={X} nom={`${'ABC'[i]}′`} centre={centreImage} /> : null))}
      </>
    );
  },
  texte: ({ p }) => {
    const { O, A, B, C } = p;
    const [Ap, Bp, Cp] = [A, B, C].map((X) => symetriqueCentral(X, O));
    const hors = [Ap, Bp, Cp].some((X) => !surPlanche(X));
    const phrases = [
      'A′, B′ et C′ sont les symétriques de A, B et C par rapport au point O : O est le milieu de [AA′], de [BB′] et de [CC′].',
      'La symétrie centrale conserve les longueurs et les angles : A′B′ = AB, B′C′ = BC, A′C′ = AC. Le triangle A′B′C′ est l’image de ABC par un demi-tour autour de O.',
      alignes(A, B, O)
        ? 'O est sur la droite (AB) : la droite (A′B′) est la droite (AB) elle-même.'
        : 'Les droites (AB) et (A′B′) sont parallèles : le symétrique d’une droite par rapport à un point est une droite parallèle.',
    ];
    if (hors) phrases.push('Une partie de la figure symétrique sort de la planche : rapproche le triangle du point O.');
    return {
      phrases,
      mesures: [
        ['OA', etiquetteMesure(distance(O, A))],
        ['OA′', etiquetteMesure(distance(O, Ap))],
        ['AB', etiquetteMesure(distance(A, B))],
        ['A′B′', etiquetteMesure(distance(Ap, Bp))],
        [<Chapeau key="a">ABC</Chapeau>, degres(angleSommet(A, B, C))],
        [<Chapeau key="b">A′B′C′</Chapeau>, degres(angleSommet(Ap, Bp, Cp))],
      ],
    };
  },
};

// --- Deux droites coupées par une sécante ----------------------------------------------------

const PAIRES = {
  'alternes-internes': {
    nom: 'alternes-internes',
    definition: 'Deux angles alternes-internes sont de part et d’autre de la sécante (Δ), tous les deux entre les droites (d₁) et (d₂).',
  },
  correspondants: {
    nom: 'correspondants',
    definition: 'Deux angles correspondants sont du même côté de la sécante (Δ) et à la même place par rapport à chaque droite : l’un entre les droites, l’autre à l’extérieur.',
  },
  'alternes-externes': {
    nom: 'alternes-externes',
    definition: 'Deux angles alternes-externes sont de part et d’autre de la sécante (Δ), tous les deux à l’extérieur des droites (d₁) et (d₂).',
  },
};

// Côtés des deux angles de la paire choisie : en I (sur d₁) et en J (sur d₂).
function anglesPaire(p, paire) {
  const { A, B, C, D, E, F } = p;
  const r1 = positionDroites(A, B, E, F);
  const r2 = positionDroites(C, D, E, F);
  const I = r1.intersection;
  const J = r2.intersection;
  if (!I || !J || distance(I, J) < 0.3) return null;
  const w1 = unite(moins(B, A));
  let w2 = unite(moins(D, C));
  if (w1[0] * w2[0] + w1[1] * w2[1] < 0) w2 = [-w2[0], -w2[1]];
  const versJ = unite(moins(J, I));
  const versI = unite(moins(I, J));
  const neg = (u) => [-u[0], -u[1]];
  const cotes = {
    'alternes-internes': [[versJ, w1], [versI, neg(w2)]],
    correspondants: [[versI, w1], [versI, w2]],
    'alternes-externes': [[versI, neg(w1)], [versJ, w2]],
  }[paire];
  return {
    I,
    J,
    cotes,
    mesures: [angleVecteurs(...cotes[0]), angleVecteurs(...cotes[1])],
  };
}

const anglesParalleles = {
  points: { A: [1, 2], B: [11, 3], C: [1, 5.5], D: [11, 6.5], E: [4, 7.5], F: [8, 0.5] },
  options: [
    {
      id: 'paire',
      type: 'choix',
      choix: [
        ['alternes-internes', 'Alternes-internes'],
        ['correspondants', 'Correspondants'],
        ['alternes-externes', 'Alternes-externes'],
      ],
      defaut: 'alternes-internes',
    },
  ],
  dessin: ({ v, p, o, centre }) => {
    const { A, B, C, D, E, F } = p;
    const a = anglesPaire(p, o.paire);
    return (
      <>
        <Droite v={v} a={A} b={B} />
        <NomDroite v={v} a={A} b={B} nom="(d₁)" />
        <Droite v={v} a={C} b={D} />
        <NomDroite v={v} a={C} b={D} nom="(d₂)" />
        <Droite v={v} a={E} b={F} className="geo-trait-2" />
        <NomDroite v={v} a={E} b={F} nom="(Δ)" t={0.1} />
        {a ? (
          <>
            {[a.I, a.J].map((S, i) => {
              const [u, w] = a.cotes[i];
              return (
                <g key={i}>
                  <ArcAngle v={v} S={S} A={plus(S, u)} B={plus(S, w)} r={26} className="geo-trait-3" />
                  <MesureAngle v={v} S={S} A={plus(S, u)} B={plus(S, w)} texte={degres(a.mesures[i]).replace('environ ', '≈ ')} d={50} />
                </g>
              );
            })}
            {surPlanche(a.I) ? <PointFixe v={v} P={a.I} nom="I" centre={centre} /> : null}
            {surPlanche(a.J) ? <PointFixe v={v} P={a.J} nom="J" centre={centre} /> : null}
          </>
        ) : null}
      </>
    );
  },
  texte: ({ p, o }) => {
    const { A, B, C, D } = p;
    const a = anglesPaire(p, o.paire);
    const paire = PAIRES[o.paire];
    if (!a) {
      return {
        phrases: ['La sécante (Δ) doit couper chacune des deux droites (d₁) et (d₂) en deux points distincts : déplace E ou F.'],
        mesures: [],
      };
    }
    const par = positionDroites(A, B, C, D).relation === 'paralleles';
    const hors = !surPlanche(a.I) || !surPlanche(a.J);
    const phrases = [
      paire.definition,
      par
        ? `Les droites (d₁) et (d₂) sont parallèles : les deux angles ${paire.nom} ont la même mesure, ${degres(a.mesures[0])}.`
        : `Les droites (d₁) et (d₂) ne sont pas parallèles : les deux angles ${paire.nom} n’ont pas la même mesure (${degres(a.mesures[0])} et ${degres(a.mesures[1])}).`,
    ];
    if (hors) phrases.push('Un point d’intersection est en dehors de la planche : rapproche la sécante.');
    return {
      phrases,
      mesures: [
        ['Angle en I', degres(a.mesures[0])],
        ['Angle en J', degres(a.mesures[1])],
      ],
    };
  },
};

// --- Parallélogrammes ----------------------------------------------------------------------

const FORMES = {
  parallelogramme: 'parallélogramme',
  rectangle: 'rectangle',
  losange: 'losange',
  carre: 'carré',
};

// A, B et C se déplacent ; C est ramené à la forme choisie, puis D = A + C − B (ABCD est un
// parallélogramme : ses diagonales [AC] et [BD] ont le même milieu).
function contraindreForme(p, o) {
  const { A, B } = p;
  let { C } = p;
  const ab = moins(B, A);
  const lAB = Math.hypot(ab[0], ab[1]);
  if (lAB > 0.2 && (o.forme === 'rectangle' || o.forme === 'carre')) {
    const n = unite([-ab[1], ab[0]]);
    const bc = moins(C, B);
    let h = bc[0] * n[0] + bc[1] * n[1];
    if (o.forme === 'carre') h = h < 0 ? -lAB : lAB;
    else if (Math.abs(h) < 0.5) h = 2;
    C = plus(B, n, h);
  } else if (lAB > 0.2 && o.forme === 'losange') {
    let u = unite(moins(C, B));
    if (Math.abs(u[0] * ab[0] + u[1] * ab[1]) / lAB > 0.98) u = unite([-ab[1] + ab[0] * 0.5, ab[0] + ab[1] * 0.5]);
    C = plus(B, u, lAB);
  }
  const D = [A[0] + C[0] - B[0], A[1] + C[1] - B[1]];
  return { ...p, C, D };
}

const PROPRIETES = {
  parallelogramme: [
    'Ses côtés opposés sont parallèles et de même longueur : (AB) // (DC), (AD) // (BC), AB = DC et AD = BC.',
    'Ses diagonales [AC] et [BD] se coupent en leur milieu I. I est le centre de symétrie du parallélogramme.',
    'Ses angles opposés ont la même mesure.',
  ],
  rectangle: [
    'Un rectangle est un parallélogramme qui a un angle droit : il a donc quatre angles droits.',
    'Ses diagonales se coupent en leur milieu et ont la même longueur : AC = BD.',
  ],
  losange: [
    'Un losange est un parallélogramme qui a deux côtés consécutifs de même longueur : ses quatre côtés ont la même longueur.',
    'Ses diagonales se coupent en leur milieu et sont perpendiculaires.',
  ],
  carre: [
    'Un carré est à la fois un rectangle et un losange : quatre angles droits et quatre côtés de même longueur.',
    'Ses diagonales se coupent en leur milieu, ont la même longueur et sont perpendiculaires.',
  ],
};

const parallelogramme = {
  points: { A: [2, 1.5], B: [7, 1.5], C: [9, 5.5], D: [4, 5.5] },
  deplacables: ['A', 'B', 'C'],
  options: [
    {
      id: 'forme',
      type: 'choix',
      choix: Object.entries(FORMES).map(([id, nom]) => [id, nom.charAt(0).toUpperCase() + nom.slice(1)]),
      defaut: 'parallelogramme',
    },
    { id: 'diagonales', type: 'bascule', libelle: 'Diagonales', defaut: true },
  ],
  contraindre: contraindreForme,
  dessin: ({ v, p, o, centre }) => {
    const { A, B, C, D } = p;
    const P = [A, B, C, D];
    const I = milieu(A, C);
    const cotes = [0, 1, 2, 3].map((i) => distance(P[i], P[(i + 1) % 4]));
    const egaux = o.forme === 'losange' || o.forme === 'carre';
    return (
      <>
        <Polygone v={v} points={P} />
        {o.diagonales ? (
          <>
            <Seg v={v} a={A} b={C} className="geo-tirets" />
            <Seg v={v} a={B} b={D} className="geo-tirets" />
            <Codage v={v} a={A} b={I} n={2} />
            <Codage v={v} a={I} b={C} n={2} />
            <Codage v={v} a={B} b={I} n={3} />
            <Codage v={v} a={I} b={D} n={3} />
            {o.forme === 'losange' || o.forme === 'carre' ? <AngleDroit v={v} S={I} A={C} B={D} t={10} /> : null}
            <PointFixe v={v} P={I} nom="I" centre={centre} />
          </>
        ) : null}
        {P.map((X, i) => {
          const Y = P[(i + 1) % 4];
          return (
            <g key={i}>
              <Codage v={v} a={X} b={Y} n={egaux ? 1 : i % 2 === 0 ? 1 : 0} />
              <Cote v={v} a={X} b={Y} centre={centre} texte={etiquetteMesure(cotes[i])} d={16} />
            </g>
          );
        })}
        {o.forme === 'rectangle' || o.forme === 'carre'
          ? P.map((S, i) => <AngleDroit key={i} v={v} S={S} A={P[(i + 3) % 4]} B={P[(i + 1) % 4]} t={11} />)
          : P.map((S, i) => <ArcAngle key={i} v={v} S={S} A={P[(i + 3) % 4]} B={P[(i + 1) % 4]} r={15} className={i % 2 ? 'geo-trait-2' : 'geo-arc'} />)}
      </>
    );
  },
  texte: ({ p, o }) => {
    const { A, B, C, D } = p;
    const I = milieu(A, C);
    const hors = [C, D].some((X) => !surPlanche(X));
    const plat = alignes(A, B, C);
    const phrases = plat
      ? ['A, B et C sont alignés : il n’y a pas de parallélogramme. Déplace C.']
      : [`ABCD est un ${FORMES[o.forme]}.`, ...PROPRIETES[o.forme], ...(o.forme === 'parallelogramme' ? [] : PROPRIETES.parallelogramme.slice(0, 1))];
    if (!plat && o.forme !== 'carre') {
      const droit = natureAngle(angleSommet(A, B, C)) === 'droit';
      const egaux = Math.abs(distance(A, B) - distance(B, C)) < 0.05;
      if (o.forme === 'parallelogramme' && droit && egaux) phrases.push('Il a un angle droit et deux côtés consécutifs de même longueur : c’est même un carré.');
      else if (o.forme === 'parallelogramme' && droit) phrases.push('Il a un angle droit : c’est même un rectangle.');
      else if (o.forme === 'parallelogramme' && egaux) phrases.push('Deux côtés consécutifs ont la même longueur : c’est même un losange.');
      else if (o.forme === 'rectangle' && egaux) phrases.push('Deux côtés consécutifs ont la même longueur : ce rectangle est même un carré.');
      else if (o.forme === 'losange' && droit) phrases.push('Il a un angle droit : ce losange est même un carré.');
    }
    if (hors) phrases.push('Une partie de la figure sort de la planche : rapproche les points.');
    return {
      phrases,
      mesures: [
        ['AB', etiquetteMesure(distance(A, B))],
        ['DC', etiquetteMesure(distance(D, C))],
        ['AD', etiquetteMesure(distance(A, D))],
        ['BC', etiquetteMesure(distance(B, C))],
        ['IA', etiquetteMesure(distance(I, A))],
        ['IC', etiquetteMesure(distance(I, C))],
        ['IB', etiquetteMesure(distance(I, B))],
        ['ID', etiquetteMesure(distance(I, D))],
        [<Chapeau key="a">DAB</Chapeau>, degres(angleSommet(D, A, B))],
        [<Chapeau key="b">ABC</Chapeau>, degres(angleSommet(A, B, C))],
      ],
    };
  },
};

export const SCENES_5E = { 'symetrie-centrale': symetrieCentrale, 'angles-paralleles': anglesParalleles, parallelogramme };
