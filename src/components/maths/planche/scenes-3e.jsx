// Scènes de la planche de géométrie ajoutées pour la 3e : théorème de Thalès, angle inscrit et
// angle au centre, trigonométrie du triangle rectangle, somme de vecteurs, repérage et
// vecteurs, composées de symétries. Même contrat que ./scenes.jsx (points en cm sur une
// planche de 12 × 8, y vers le haut). Calculs : src/lib/maths/geometrie.js et geometrie-4e.js.
import { alignes, angleSommet, distance, etiquetteMesure, intersectionDroites, milieu, projete, surPlanche, symetrique, vecteur } from '@/lib/maths/geometrie';
import { translation } from '@/lib/maths/geometrie-4e';
import { arrondi, ecrireFr } from '@/lib/maths/nombres';
import { AngleDroit, ArcAngle, Chapeau, Codage, Cote, Droite, MesureAngle, NomDroite, PointFixe, Polygone, Seg } from './dessin';

const plus = (P, u, t = 1) => [P[0] + u[0] * t, P[1] + u[1] * t];
const cm = (x) => etiquetteMesure(x);
const degres = (x) => etiquetteMesure(x, 'deg').replace('≈ ', 'environ ');
const cent = (x, d = 2) => `${Math.abs(x - arrondi(x, d)) < 1e-9 ? '' : '≈ '}${ecrireFr(arrondi(x, d))}`;
const egal = (x, d = 2) => (cent(x, d).startsWith('≈') ? cent(x, d) : `= ${cent(x, d)}`);

function Cercle({ v, O, r, className = 'geo-cercle' }) {
  return <circle cx={v.X(O[0])} cy={v.Y(O[1])} r={r * v.s} className={className} />;
}

function Fleche({ v, a, b, className = 'geo-trait-2' }) {
  const [x1, y1] = v.P(a);
  const [x2, y2] = v.P(b);
  const l = Math.hypot(x2 - x1, y2 - y1);
  if (l < 4) return null;
  const u = [(x2 - x1) / l, (y2 - y1) / l];
  const base = [x2 - u[0] * 11, y2 - u[1] * 11];
  return (
    <g>
      <line x1={x1} y1={y1} x2={base[0]} y2={base[1]} className={className} />
      <path d={`M${x2} ${y2} L${base[0] - u[1] * 5} ${base[1] + u[0] * 5} L${base[0] + u[1] * 5} ${base[1] - u[0] * 5} Z`} className={`${className} geo-pointe`} />
    </g>
  );
}

// --- Théorème de Thalès (G1) ----------------------------------------------------------------------

const surDroite = (P, A, B) => {
  const Q = projete(P, A, B);
  return Q || P;
};
/** Position de P sur la droite (AB) : 0 en A, 1 en B. */
const rang = (P, A, B) => {
  const u = vecteur(A, B);
  const n = u[0] * u[0] + u[1] * u[1];
  return n < 1e-9 ? 0 : ((P[0] - A[0]) * u[0] + (P[1] - A[1]) * u[1]) / n;
};

const thales = {
  points: { A: [5, 6.5], B: [2, 1.5], C: [10, 1.5], M: [3.5, 4], N: [7.5, 4] },
  options: [{ id: 'parallele', type: 'bascule', libelle: 'Garder (MN) parallèle à (BC)', defaut: true }],
  contraindre: (p, o) => {
    const { A, B, C } = p;
    if (alignes(A, B, C)) return p;
    const M = surDroite(p.M, A, B);
    const N = o.parallele ? plus(A, vecteur(A, C), rang(M, A, B)) : surDroite(p.N, A, C);
    return { ...p, M, N };
  },
  deplacables: ['A', 'B', 'C', 'M', 'N'],
  dessin: ({ v, p, centre }) => {
    const { A, B, C, M, N } = p;
    return (
      <>
        <Polygone v={v} points={[A, B, C]} />
        <Polygone v={v} points={[A, M, N]} className="geo-surface-2" />
        <Droite v={v} a={A} b={B} className="geo-tirets" />
        <Droite v={v} a={A} b={C} className="geo-tirets" />
        <Seg v={v} a={B} b={C} className="geo-trait" />
        <Droite v={v} a={M} b={N} className="geo-trait-2" />
        <Cote v={v} a={B} b={C} centre={centre} texte={cm(distance(B, C))} />
      </>
    );
  },
  texte: ({ p, o }) => {
    const { A, B, C, M, N } = p;
    if (alignes(A, B, C)) return { phrases: ['A, B et C sont alignés : déplace un point pour former un vrai triangle.'], mesures: [] };
    const q = [distance(A, M) / distance(A, B), distance(A, N) / distance(A, C), distance(M, N) / distance(B, C)];
    const [t, u] = [rang(M, A, B), rang(N, A, C)];
    const phrases = [];
    if (o.parallele) {
      phrases.push(
        'M est sur (AB), N est sur (AC) et (MN) est parallèle à (BC) : d’après le théorème de Thalès, AM/AB = AN/AC = MN/BC.',
        `Ici le rapport vaut k ${egal(q[0])}. Le triangle AMN est ${q[0] < 0.999 ? 'une réduction' : q[0] > 1.001 ? 'un agrandissement' : 'une copie'} du triangle ABC ; son aire est multipliée par k² ${egal(q[0] ** 2)}.`,
        t < 0 ? 'M et N sont de l’autre côté de A : c’est la configuration « papillon ». Le théorème reste vrai.' : 'M et N sont du même côté de A que B et C : c’est la configuration « triangles emboîtés ».',
      );
    } else {
      const paralleles = Math.abs(t - u) < 1e-6;
      phrases.push(
        `On calcule séparément : AM/AB ${egal(q[0])} et AN/AC ${egal(q[1])}.`,
        paralleles
          ? 'Les deux rapports sont égaux et les points sont dans le même ordre sur les deux droites : d’après la réciproque du théorème de Thalès, (MN) et (BC) sont parallèles.'
          : Math.abs(q[0] - q[1]) < 1e-6
            ? 'Les rapports sont égaux, mais les points ne sont pas dans le même ordre sur les deux droites : (MN) et (BC) ne sont pas parallèles. L’ordre des points compte !'
            : 'Les rapports sont différents : (MN) et (BC) ne sont pas parallèles.',
      );
    }
    return {
      phrases,
      mesures: [
        ['AM', cm(distance(A, M))],
        ['AB', cm(distance(A, B))],
        ['AM/AB', cent(q[0])],
        ['AN', cm(distance(A, N))],
        ['AC', cm(distance(A, C))],
        ['AN/AC', cent(q[1])],
        ['MN', cm(distance(M, N))],
        ['BC', cm(distance(B, C))],
        ['MN/BC', cent(q[2])],
      ],
    };
  },
};

// --- Angle inscrit et angle au centre (G2) ----------------------------------------------------------

const RAYON = 3.5;
const CENTRE = [6, 4];
const surCercle = (P) => {
  const d = distance(CENTRE, P);
  return d < 1e-6 ? plus(CENTRE, [1, 0], RAYON) : plus(CENTRE, vecteur(CENTRE, P), RAYON / d);
};
const deg = (P) => ((Math.atan2(P[1] - CENTRE[1], P[0] - CENTRE[0]) * 180) / Math.PI + 360) % 360;
/** Mesure (0 à 360°) de l'arc AB qui ne contient pas M : l'angle au centre associé à AMB. */
const arcIntercepte = (A, B, M) => {
  const ab = (deg(B) - deg(A) + 360) % 360;
  const am = (deg(M) - deg(A) + 360) % 360;
  return am < ab ? 360 - ab : ab;
};

const angleInscrit = {
  points: { A: [3, 2.2], B: [8.6, 1.7], M: [7, 7.4], N: [3.2, 6.1] },
  options: [
    { id: 'centre', type: 'bascule', libelle: 'Angle au centre', defaut: true },
    { id: 'second', type: 'bascule', libelle: 'Deuxième angle inscrit', defaut: false },
    { id: 'diametre', type: 'bascule', libelle: '[AB] est un diamètre', defaut: false },
  ],
  contraindre: (p, o) => {
    const q = Object.fromEntries(Object.entries(p).map(([k, P]) => [k, surCercle(P)]));
    if (o.diametre) q.B = [2 * CENTRE[0] - q.A[0], 2 * CENTRE[1] - q.A[1]];
    return q;
  },
  dessin: ({ v, p, o }) => {
    const { A, B, M, N } = p;
    const a = arcIntercepte(A, B, M);
    const [x1, y1] = v.P(A);
    const [x2, y2] = v.P(B);
    const r = RAYON * v.s;
    const direct = Math.abs(((deg(B) - deg(A) + 360) % 360) - a) < 1e-6;
    return (
      <>
        <Cercle v={v} O={CENTRE} r={RAYON} />
        <path d={`M${x1} ${y1} A${r} ${r} 0 ${a > 180 ? 1 : 0} ${direct ? 0 : 1} ${x2} ${y2}`} className="geo-trait-3" fill="none" />
        <Seg v={v} a={M} b={A} className="geo-trait" />
        <Seg v={v} a={M} b={B} className="geo-trait" />
        <ArcAngle v={v} S={M} A={A} B={B} r={26} />
        <MesureAngle v={v} S={M} A={A} B={B} texte={degres(a / 2)} d={48} />
        {o.second ? (
          <>
            <Seg v={v} a={N} b={A} className="geo-tirets" />
            <Seg v={v} a={N} b={B} className="geo-tirets" />
            <ArcAngle v={v} S={N} A={A} B={B} r={26} />
            <MesureAngle v={v} S={N} A={A} B={B} texte={degres(arcIntercepte(A, B, N) / 2)} d={48} />
          </>
        ) : null}
        {o.centre ? (
          <>
            <Seg v={v} a={CENTRE} b={A} className="geo-trait-2" />
            <Seg v={v} a={CENTRE} b={B} className="geo-trait-2" />
          </>
        ) : null}
        <PointFixe v={v} P={CENTRE} nom="O" centre={milieu(A, B)} />
      </>
    );
  },
  texte: ({ p, o }) => {
    const { A, B, M, N } = p;
    const a = arcIntercepte(A, B, M);
    const n = arcIntercepte(A, B, N);
    const phrases = [
      `L’angle AMB est inscrit dans le cercle et intercepte l’arc AB coloré. L’angle au centre qui intercepte le même arc mesure ${degres(a)} : l’angle inscrit en mesure la moitié, ${degres(a / 2)}.`,
    ];
    if (Math.abs(a - 180) < 0.3) phrases.push('L’arc AB est un demi-cercle : l’angle inscrit est droit. Le triangle AMB est rectangle en M, inscrit dans le cercle de diamètre [AB].');
    if (o.second)
      phrases.push(
        Math.abs(a - n) < 0.3
          ? 'Les angles AMB et ANB interceptent le même arc : ils ont la même mesure.'
          : `N est sur l’autre arc AB : AMB et ANB n’interceptent pas le même arc. Leurs mesures sont supplémentaires : ${degres(a / 2)} et ${degres(n / 2)}, de somme 180°.`,
      );
    if (a > 180) phrases.push('L’arc intercepté est plus grand qu’un demi-cercle : l’angle au centre est rentrant et l’angle inscrit est obtus.');
    return {
      phrases,
      mesures: [
        [<Chapeau key="m">AMB</Chapeau>, degres(a / 2)],
        ['Angle au centre', degres(a)],
        ...(o.second ? [[<Chapeau key="n">ANB</Chapeau>, degres(n / 2)]] : []),
      ],
    };
  },
};

// --- Trigonométrie (G3) ----------------------------------------------------------------------------

const trigonometrie = {
  points: { A: [2, 1.5], B: [10, 1.5], C: [2, 6] },
  options: [
    { id: 'angle', type: 'choix', choix: [['B', 'Angle en B'], ['C', 'Angle en C']], defaut: 'B' },
    { id: 'emboite', type: 'bascule', libelle: 'Triangle deux fois plus petit', defaut: false },
  ],
  contraindre: (p) => ({ A: p.A, B: [Math.max(p.A[0] + 1, p.B[0]), p.A[1]], C: [p.A[0], Math.max(p.A[1] + 1, p.C[1])] }),
  dessin: ({ v, p, o, centre }) => {
    const { A, B, C } = p;
    const S = o.angle === 'B' ? B : C;
    const T = o.angle === 'B' ? C : B;
    const [A2, T2] = [milieu(S, A), milieu(S, T)];
    return (
      <>
        <Polygone v={v} points={[A, B, C]} />
        {o.emboite ? <Polygone v={v} points={[S, A2, T2]} className="geo-surface-2" /> : null}
        <Seg v={v} a={S} b={A} className="geo-trait-2" />
        <Seg v={v} a={A} b={T} className="geo-trait-3" />
        <Seg v={v} a={S} b={T} className="geo-trait" />
        <AngleDroit v={v} S={A} A={B} B={C} />
        <ArcAngle v={v} S={S} A={A} B={T} r={30} />
        <MesureAngle v={v} S={S} A={A} B={T} texte={degres(angleSommet(A, S, T))} d={56} />
        <Cote v={v} a={A} b={B} centre={centre} texte={cm(distance(A, B))} />
        <Cote v={v} a={A} b={C} centre={centre} texte={cm(distance(A, C))} />
        <Cote v={v} a={B} b={C} centre={centre} texte={cm(distance(B, C))} />
      </>
    );
  },
  texte: ({ p, o }) => {
    const { A, B, C } = p;
    const [s, t] = o.angle === 'B' ? ['B', 'C'] : ['C', 'B'];
    const adj = distance(p[s], A);
    const opp = distance(p[t], A);
    const hyp = distance(B, C);
    const phrases = [
      `Pour l’angle en ${s} : le côté adjacent est [${s}A], le côté opposé est [A${t}], l’hypoténuse est [BC].`,
      `cos = adjacent/hypoténuse = ${ecrireFr(adj)}/BC ${egal(adj / hyp)} ; sin = opposé/hypoténuse ${egal(opp / hyp)} ; tan = opposé/adjacent ${egal(opp / adj)}.`,
      'cos² + sin² = 1, et le cosinus d’un angle aigu est le sinus de son complémentaire : change d’angle, les deux valeurs s’échangent.',
    ];
    if (o.emboite) phrases.push('Dans le petit triangle, tous les côtés sont divisés par 2, donc les rapports ne changent pas : ils ne dépendent que de l’angle.');
    return {
      phrases,
      mesures: [
        [<Chapeau key="a">{o.angle === 'B' ? 'ABC' : 'ACB'}</Chapeau>, degres(angleSommet(A, p[s], p[t]))],
        ['cos', cent(adj / hyp, 3)],
        ['sin', cent(opp / hyp, 3)],
        ['tan', cent(opp / adj, 3)],
      ],
    };
  },
};

// --- Vecteurs : somme, différence, produit par un réel (G5) -------------------------------------------

const vecteurs = {
  points: { A: [2, 2], B: [6, 1.5], C: [3.5, 5] },
  options: [
    {
      id: 'operation',
      type: 'choix',
      choix: [
        ['somme', 'AB + AC'],
        ['chasles', 'AB + BC'],
        ['difference', 'AB − AC'],
        ['double', '1,5 AB'],
        ['oppose', '−0,5 AB'],
      ],
      defaut: 'somme',
    },
  ],
  dessin: ({ v, p, o, centre }) => {
    const { A, B, C } = p;
    const op = o.operation;
    const D = translation(C, A, B);
    if (op === 'double' || op === 'oppose') {
      const k = op === 'double' ? 1.5 : -0.5;
      const D2 = plus(C, vecteur(A, B), k);
      return (
        <>
          <Fleche v={v} a={A} b={B} className="geo-trait" />
          <Fleche v={v} a={C} b={D2} className="geo-trait-3" />
          {surPlanche(D2) ? <PointFixe v={v} P={D2} nom="D" centre={centre} /> : null}
        </>
      );
    }
    return (
      <>
        {op === 'somme' ? (
          <>
            <Polygone v={v} points={[A, B, D, C]} />
            <Seg v={v} a={B} b={D} className="geo-tirets" />
            <Seg v={v} a={C} b={D} className="geo-tirets" />
            <Fleche v={v} a={A} b={D} className="geo-trait-3" />
            {surPlanche(D) ? <PointFixe v={v} P={D} nom="D" centre={centre} /> : null}
          </>
        ) : null}
        <Fleche v={v} a={A} b={B} className="geo-trait" />
        {op === 'chasles' ? <Fleche v={v} a={B} b={C} className="geo-trait-2" /> : <Fleche v={v} a={A} b={C} className="geo-trait-2" />}
        {op === 'chasles' ? <Fleche v={v} a={A} b={C} className="geo-trait-3" /> : null}
        {op === 'difference' ? <Fleche v={v} a={C} b={B} className="geo-trait-3" /> : null}
      </>
    );
  },
  texte: ({ p, o }) => {
    const { A, B, C } = p;
    const u = vecteur(A, B);
    const w = vecteur(A, C);
    const D = translation(C, A, B);
    const phrases = {
      somme: ['Les deux vecteurs partent du même point A : on construit le parallélogramme ABDC. La somme est le vecteur AD, porté par la diagonale qui part de A.', 'Attention : la longueur de la somme n’est pas la somme des longueurs, sauf si les vecteurs ont le même sens.'],
      chasles: ['Le deuxième vecteur part de l’arrivée du premier : on va de A à B, puis de B à C. La somme est le vecteur AC : c’est la relation de Chasles.'],
      difference: ['Soustraire un vecteur, c’est ajouter son opposé : AB − AC = AB + CA = CA + AB = CB (en vecteurs). On lit la différence de C vers B.'],
      double: ['Le vecteur CD est égal à 1,5 fois le vecteur AB : même direction, même sens, longueur multipliée par 1,5. Les vecteurs sont colinéaires, donc (AB) et (CD) sont parallèles.'],
      oppose: ['Le vecteur CD est égal à −0,5 fois le vecteur AB : même direction, sens contraire, longueur divisée par 2. Les vecteurs sont colinéaires, donc (AB) et (CD) sont parallèles.'],
    }[o.operation];
    const mesures = [['AB', cm(distance(A, B))]];
    if (['somme', 'difference'].includes(o.operation)) mesures.push(['AC', cm(Math.hypot(...w))]);
    if (o.operation === 'somme') mesures.push(['AD', cm(distance(A, D))]);
    if (o.operation === 'chasles') mesures.push(['BC', cm(distance(B, C))], ['AC', cm(distance(A, C))]);
    if (o.operation === 'difference') mesures.push(['CB', cm(distance(C, B))]);
    if (o.operation === 'double') mesures.push(['CD', cm(1.5 * Math.hypot(...u))]);
    if (o.operation === 'oppose') mesures.push(['CD', cm(0.5 * Math.hypot(...u))]);
    return { phrases, mesures };
  },
};

// --- Repérage : coordonnées d'un vecteur, distance, milieu, orthogonalité (G6) --------------------------

const ORIGINE = [5, 4];
const co = (P) => [P[0] - ORIGINE[0], P[1] - ORIGINE[1]];
const ecrire = ([x, y]) => `(${ecrireFr(x)} ; ${ecrireFr(y)})`;
const par = (x) => (x < 0 ? `(${ecrireFr(x)})` : ecrireFr(x));

const repereVecteurs = {
  points: { A: [3, 3], B: [7, 6], C: [6, 2], D: [3, 6] },
  options: [
    { id: 'mode', type: 'choix', choix: [['vecteur', 'Vecteur et distance'], ['milieu', 'Milieu'], ['deux', 'Deux vecteurs']], defaut: 'vecteur' },
  ],
  dessin: ({ v, p, o }) => {
    const { A, B, C, D } = p;
    const P1 = [B[0], A[1]];
    return (
      <>
        <Fleche v={v} a={[0.1, ORIGINE[1]]} b={[11.9, ORIGINE[1]]} className="geo-axe" />
        <Fleche v={v} a={[ORIGINE[0], 0.1]} b={[ORIGINE[0], 7.9]} className="geo-axe" />
        <PointFixe v={v} P={ORIGINE} nom="O" centre={[6, 5]} />
        {[[6, 4, 0, 14], [5, 5, -11, 0]].map(([x, y, dx, dy]) => (
          <text key={x} x={v.X(x) + dx} y={v.Y(y) + dy} textAnchor="middle" dominantBaseline="central" className="geo-txt geo-mesure">
            1
          </text>
        ))}
        {o.mode === 'vecteur' ? (
          <>
            <Seg v={v} a={A} b={P1} className="geo-trait-2" />
            <Seg v={v} a={P1} b={B} className="geo-trait-3" />
          </>
        ) : null}
        <Fleche v={v} a={A} b={B} className="geo-trait" />
        {o.mode === 'milieu' ? (
          <>
            <Codage v={v} a={A} b={milieu(A, B)} n={1} />
            <Codage v={v} a={milieu(A, B)} b={B} n={1} />
            <PointFixe v={v} P={milieu(A, B)} nom="I" centre={[A[0], B[1]]} />
          </>
        ) : null}
        {o.mode === 'deux' ? <Fleche v={v} a={C} b={D} className="geo-trait-3" /> : null}
      </>
    );
  },
  texte: ({ p, o }) => {
    const [A, B, C, D] = ['A', 'B', 'C', 'D'].map((k) => co(p[k]));
    const u = vecteur(A, B);
    const w = vecteur(C, D);
    const mesures = [
      ['A', ecrire(A)],
      ['B', ecrire(B)],
      ['AB (vecteur)', ecrire(u)],
    ];
    const phrases = [`Coordonnées du vecteur AB : (xB − xA ; yB − yA) = (${ecrireFr(B[0])} − ${par(A[0])} ; ${ecrireFr(B[1])} − ${par(A[1])}) = ${ecrire(u)}.`];
    if (o.mode === 'vecteur') {
      const c = u[0] ** 2 + u[1] ** 2;
      phrases.push(`Distance : AB² = ${par(u[0])}² + ${par(u[1])}² ${egal(c)}, donc AB ${egal(Math.sqrt(c))}. C’est le théorème de Pythagore dans le triangle rectangle coloré.`);
    } else if (o.mode === 'milieu') {
      const I = milieu(A, B);
      mesures.push(['I', ecrire(I)]);
      phrases.push(`Milieu I de [AB] : ((xA + xB)/2 ; (yA + yB)/2) = ${ecrire(I)}.`);
    } else {
      const det = u[0] * w[1] - u[1] * w[0];
      const sca = u[0] * w[0] + u[1] * w[1];
      mesures.push(['CD (vecteur)', ecrire(w)], ['xy′ − x′y', cent(det)], ['xx′ + yy′', cent(sca)]);
      phrases.push(
        `Vecteur CD ${ecrire(w)}. Colinéarité : xy′ − x′y = ${par(u[0])} × ${par(w[1])} − ${par(w[0])} × ${par(u[1])} = ${cent(det)}. Orthogonalité : xx′ + yy′ = ${par(u[0])} × ${par(w[0])} + ${par(u[1])} × ${par(w[1])} = ${cent(sca)}.`,
        Math.abs(det) < 1e-9 ? 'xy′ − x′y est nul : les vecteurs sont colinéaires, les droites (AB) et (CD) sont parallèles.' : Math.abs(sca) < 1e-9 ? 'xx′ + yy′ est nul : les vecteurs sont orthogonaux, les droites (AB) et (CD) sont perpendiculaires.' : 'Aucun des deux résultats n’est nul : les droites sont sécantes, sans être perpendiculaires.',
      );
    }
    return { phrases, mesures };
  },
};

// --- Transformations et composées (G7) ------------------------------------------------------------------

const composees = {
  points: { A: [1.5, 4.5], B: [3, 6], C: [3, 4], P: [4.5, 2], Q: [4.5, 7], R: [7, 3], S: [7, 7.5] },
  options: [
    { id: 'axes', type: 'choix', choix: [['paralleles', 'Deux axes parallèles'], ['secants', 'Deux axes sécants'], ['perpendiculaires', 'Deux axes perpendiculaires'], ['centres', 'Deux symétries centrales']], defaut: 'paralleles' },
    { id: 'etape', type: 'bascule', libelle: 'Montrer l’étape intermédiaire', defaut: true },
  ],
  contraindre: (p, o) => {
    const { P, Q } = p;
    if (distance(P, Q) < 0.6) return p;
    if (o.axes === 'paralleles') return { ...p, S: plus(p.R, vecteur(P, Q)) };
    if (o.axes === 'secants' && !intersectionDroites(P, Q, p.R, p.S)) {
      const [x, y] = vecteur(P, Q);
      const n = distance(P, Q);
      return { ...p, S: plus(p.R, [((x + y) * 3) / n, ((y - x) * 3) / n]) };
    }
    if (o.axes === 'perpendiculaires') {
      const u = vecteur(P, Q);
      const n = distance(P, Q);
      return { ...p, S: plus(p.R, [(-u[1] * 4) / n, (u[0] * 4) / n]) };
    }
    return p;
  },
  dessin: ({ v, p, o, centre }) => {
    const { A, B, C, P, Q, R, S } = p;
    const t = [A, B, C];
    const centres = o.axes === 'centres';
    const s1 = t.map((X) => (centres ? [2 * P[0] - X[0], 2 * P[1] - X[1]] : symetrique(X, P, Q)));
    const s2 = s1.map((X) => (centres ? [2 * R[0] - X[0], 2 * R[1] - X[1]] : symetrique(X, R, S)));
    const O = centres || o.axes === 'paralleles' ? null : intersectionDroites(P, Q, R, S);
    return (
      <>
        {centres ? null : (
          <>
            <Droite v={v} a={P} b={Q} className="geo-axe" />
            <Droite v={v} a={R} b={S} className="geo-axe" />
            <NomDroite v={v} a={P} b={Q} nom="(D)" />
            <NomDroite v={v} a={R} b={S} nom="(D′)" />
          </>
        )}
        <Polygone v={v} points={t} />
        {o.etape ? <Polygone v={v} points={s1} className="geo-tirets" /> : null}
        <Polygone v={v} points={s2} className="geo-surface-2" />
        {centres || o.axes === 'paralleles' ? t.map((X, i) => <Fleche key={i} v={v} a={X} b={s2[i]} className="geo-trait-3" />) : null}
        {O && surPlanche(O) ? <PointFixe v={v} P={O} nom="I" centre={centre} /> : null}
        {s2.map((X, i) => (surPlanche(X) ? <PointFixe key={i} v={v} P={X} nom={`${'ABC'[i]}″`} centre={centre} /> : null))}
      </>
    );
  },
  texte: ({ p, o }) => {
    const { A, P, Q, R, S } = p;
    if (o.axes === 'centres') {
      const A2 = plus(A, vecteur(P, R), 2);
      return {
        phrases: ['On applique la symétrie de centre P, puis la symétrie de centre R. Les vecteurs AA″, BB″ et CC″ sont égaux : la composée est la translation de vecteur 2 PR (théorème de la droite des milieux).'],
        mesures: [['PR', cm(distance(P, R))], ['AA″', cm(distance(A, A2))]],
      };
    }
    const A2 = symetrique(symetrique(A, P, Q), R, S);
    if (o.axes === 'paralleles') {
      const d = distance(P, projete(P, R, S));
      return {
        phrases: ['On applique la symétrie d’axe (D), puis celle d’axe (D′). Les axes sont parallèles : la composée est une translation, perpendiculaire aux axes, d’une longueur égale à deux fois leur écart.'],
        mesures: [['Écart des axes', cm(d)], ['AA″', cm(distance(A, A2))]],
      };
    }
    const O = intersectionDroites(P, Q, R, S);
    if (!O) return { phrases: ['Les axes sont parallèles : la composée est une translation. Déplace un point pour rendre les axes sécants.'], mesures: [] };
    const u = vecteur(P, Q);
    const w = vecteur(R, S);
    const a = (Math.acos(Math.min(1, Math.abs(u[0] * w[0] + u[1] * w[1]) / (Math.hypot(...u) * Math.hypot(...w)))) * 180) / Math.PI;
    const droit = Math.abs(a - 90) < 0.05;
    return {
      phrases: [
        droit
          ? 'Les axes sont perpendiculaires en I : la composée est la rotation de centre I et d’angle 180°, c’est-à-dire la symétrie de centre I.'
          : `Les axes sont sécants en I et forment un angle de ${degres(a)} : la composée est la rotation de centre I et d’angle double, ${degres(2 * a)}.`,
        'Une rotation conserve les longueurs, les angles et les aires : le triangle A″B″C″ est superposable au triangle ABC.',
      ],
      mesures: [['Angle des axes', degres(a)], ['Angle de la rotation', degres(2 * a)], ['IA', cm(distance(O, A))], ['IA″', cm(distance(O, A2))]],
    };
  },
};

export const SCENES_3E = {
  thales,
  'angle-inscrit': angleInscrit,
  trigonometrie,
  vecteurs,
  'repere-vecteurs': repereVecteurs,
  composees,
};
