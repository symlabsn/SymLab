// Scènes de la planche de géométrie ajoutées pour la 4e : distance et cercle, droite des
// milieux, droites remarquables du triangle, Pythagore, translation, projection orthogonale,
// rotation, polygones réguliers. Même contrat que ./scenes.jsx (points en cm sur une planche
// de 12 × 8, y vers le haut). Calculs : src/lib/maths/geometrie.js et geometrie-4e.js.
import { alignes, angleSommet, distance, distancePointDroite, etiquetteMesure, milieu, natureAngle, positionDroites, projete, surPlanche } from '@/lib/maths/geometrie';
import {
  angleAuCentre,
  angleInterieur,
  centreCirconscrit,
  centreGravite,
  centreInscrit,
  intersectionsDroiteCercle,
  longueurArc,
  orthocentre,
  polygoneRegulier,
  positionDroiteCercle,
  rayonInscrit,
  rotation,
  translation,
} from '@/lib/maths/geometrie-4e';
import { arrondi, ecrireFr } from '@/lib/maths/nombres';
import { AngleDroit, ArcAngle, Chapeau, Codage, Cote, Droite, MesureAngle, NomDroite, PointFixe, Polygone, Seg } from './dessin';

const plus = (P, u, t = 1) => [P[0] + u[0] * t, P[1] + u[1] * t];
const moins = (A, B) => [A[0] - B[0], A[1] - B[1]];
const unite = (u) => {
  const n = Math.hypot(u[0], u[1]) || 1;
  return [u[0] / n, u[1] / n];
};
const normale = (A, B) => unite([A[1] - B[1], B[0] - A[0]]);
const cm = (x) => etiquetteMesure(x);
// Après un nom : « = 3 cm » si la mesure est exacte, « ≈ 3,2 cm » sinon (jamais « = ≈ »).
const egalCm = (x) => {
  const t = cm(x);
  return t.startsWith('≈') ? t : `= ${t}`;
};
const degres = (x) => etiquetteMesure(x, 'deg').replace('≈ ', 'environ ');
// Nombre au centième : « 6,25 » s'il est exact, « ≈ 2,33 » sinon.
const centieme = (x) => `${Math.abs(x - arrondi(x, 2)) < 1e-9 ? '' : '≈ '}${ecrireFr(arrondi(x, 2))}`;
const exacts = (...xs) => xs.every((x) => !centieme(x).startsWith('≈'));
const vaut = (nom, x) => (exacts(x) ? `${nom} = ${centieme(x)}` : `${nom} ${centieme(x)}`);
const horsPlanche = (points) => points.some((X) => !surPlanche(X));
const TRIANGLE_PLAT = 'A, B et C sont alignés : déplace un point pour former un vrai triangle.';

function Cercle({ v, O, r, className = 'geo-cercle' }) {
  return <circle cx={v.X(O[0])} cy={v.Y(O[1])} r={r * v.s} className={className} />;
}

/** Vecteur : un segment terminé par une pointe. */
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

// Point où se croisent plusieurs droites (centre du cercle, orthocentre…) : son nom va dans le
// plus grand angle libre entre ces droites, qui passent par P et par les points `vers`.
// Renvoie le « centre » à donner à PointFixe, qui éloigne le nom de ce centre.
function centreLibre(P, vers) {
  const angles = vers
    .filter((X) => distance(P, X) > 0.05)
    .flatMap((X) => [X, [2 * P[0] - X[0], 2 * P[1] - X[1]]])
    .map((X) => Math.atan2(X[1] - P[1], X[0] - P[0]))
    .sort((a, b) => a - b);
  if (!angles.length) return [P[0] - 1, P[1] - 1];
  let milieuLibre = 0;
  let ecart = -1;
  angles.forEach((a, i) => {
    const b = i + 1 < angles.length ? angles[i + 1] : angles[0] + 2 * Math.PI;
    if (b - a > ecart) [milieuLibre, ecart] = [(a + b) / 2, b - a];
  });
  return [P[0] - Math.cos(milieuLibre), P[1] - Math.sin(milieuLibre)];
}

// Plus grand angle du triangle : sa nature dit où tombent le centre du cercle circonscrit et l'orthocentre.
function plusGrandAngle(A, B, C) {
  const l = [
    ['A', angleSommet(B, A, C)],
    ['B', angleSommet(A, B, C)],
    ['C', angleSommet(A, C, B)],
  ];
  return l.reduce((m, x) => (x[1] > m[1] ? x : m));
}

// --- Distance : droite et cercle (G1) -----------------------------------------------------------

const POSITIONS = { secante: 'sécante', tangente: 'tangente', exterieure: 'extérieure' };

const droiteCercle = {
  points: { O: [5, 4], R: [7.5, 4], A: [1, 6.5], B: [11.5, 4.5] },
  options: [{ id: 'distance', type: 'bascule', libelle: 'Distance de O à la droite', defaut: true }],
  dessin: ({ v, p, o, centre }) => {
    const { O, R, A, B } = p;
    const r = distance(O, R);
    const H = projete(O, A, B);
    const pos = positionDroiteCercle(A, B, O, r);
    const communs = pos === 'secante' ? intersectionsDroiteCercle(A, B, O, r) : [];
    const autre = distance(H, A) > 0.3 ? A : B;
    return (
      <>
        <Cercle v={v} O={O} r={r} />
        <Seg v={v} a={O} b={R} className="geo-tirets" />
        <Droite v={v} a={A} b={B} />
        <NomDroite v={v} a={A} b={B} nom="(d)" />
        {o.distance && distance(O, H) > 0.05 ? (
          <>
            <Seg v={v} a={O} b={H} className="geo-trait-3" />
            <AngleDroit v={v} S={H} A={O} B={autre} />
          </>
        ) : null}
        {o.distance || pos === 'tangente' ? <PointFixe v={v} P={H} nom={pos === 'tangente' ? 'T' : 'H'} centre={O} /> : null}
        {communs.map((X, i) => (
          <PointFixe key={i} v={v} P={X} nom={'EF'[i]} centre={centre} />
        ))}
      </>
    );
  },
  texte: ({ p }) => {
    const { O, R, A, B } = p;
    const r = distance(O, R);
    const d = distancePointDroite(O, A, B);
    const pos = positionDroiteCercle(A, B, O, r);
    const phrases = [
      `La distance du point O à la droite (d) est la longueur OH ${egalCm(d)}, où H est le pied de la perpendiculaire à (d) passant par O : c’est la plus courte distance entre O et un point de (d).`,
      {
        secante: `OH < r (${cm(d)} < ${cm(r)}) : la droite (d) coupe le cercle en deux points E et F. On dit qu’elle est sécante au cercle.`,
        tangente: `OH = r : la droite (d) n’a qu’un point commun T avec le cercle. Elle est tangente au cercle en T et elle est perpendiculaire au rayon [OT].`,
        exterieure: `OH > r (${cm(d)} > ${cm(r)}) : la droite (d) et le cercle n’ont aucun point commun. La droite est extérieure au cercle.`,
      }[pos],
    ];
    if (!surPlanche(projete(O, A, B))) phrases.push('Le point H est en dehors de la planche : rapproche la droite du cercle.');
    return {
      phrases,
      mesures: [
        ['Rayon r = OR', cm(r)],
        ['OH', cm(d)],
        ['Position', POSITIONS[pos]],
      ],
    };
  },
};

// --- Droite des milieux (G2) -------------------------------------------------------------------

const droiteMilieux = {
  points: { A: [3, 7], B: [1.5, 1], C: [10, 1.5] },
  options: [
    {
      id: 'figure',
      type: 'choix',
      choix: [
        ['milieux', 'Milieux de deux côtés'],
        ['reciproque', 'Réciproque'],
        ['trois', 'Trois milieux'],
      ],
      defaut: 'milieux',
    },
  ],
  dessin: ({ v, p, o, centre }) => {
    const { A, B, C } = p;
    if (alignes(A, B, C)) return <Polygone v={v} points={[A, B, C]} />;
    const I = milieu(A, B);
    const J = milieu(A, C);
    const K = milieu(B, C);
    return (
      <>
        <Polygone v={v} points={[A, B, C]} />
        <Codage v={v} a={A} b={I} n={1} />
        <Codage v={v} a={I} b={B} n={1} />
        {o.figure === 'reciproque' ? <Droite v={v} a={I} b={plus(I, moins(C, B))} className="geo-trait-2" /> : <Seg v={v} a={I} b={J} className="geo-trait-2" />}
        <Codage v={v} a={A} b={J} n={2} />
        <Codage v={v} a={J} b={C} n={2} />
        {o.figure === 'trois' ? (
          <>
            <Polygone v={v} points={[I, J, K]} className="geo-surface-2" />
            <Codage v={v} a={B} b={K} n={3} />
            <Codage v={v} a={K} b={C} n={3} />
            <PointFixe v={v} P={K} nom="K" centre={centre} />
          </>
        ) : null}
        <PointFixe v={v} P={I} nom="I" centre={centre} />
        <PointFixe v={v} P={J} nom="J" centre={centre} />
      </>
    );
  },
  texte: ({ p, o }) => {
    const { A, B, C } = p;
    if (alignes(A, B, C)) return { phrases: [TRIANGLE_PLAT], mesures: [] };
    const I = milieu(A, B);
    const J = milieu(A, C);
    const K = milieu(B, C);
    const BC = distance(B, C);
    if (o.figure === 'reciproque') {
      return {
        phrases: [
          'I est le milieu de [AB]. On trace la droite qui passe par I et qui est parallèle à (BC) : elle coupe [AC] en J.',
          `Propriété réciproque : dans un triangle, la droite qui passe par le milieu d’un côté et qui est parallèle à un deuxième côté coupe le troisième côté en son milieu. Ici AJ = JC ${egalCm(distance(A, J))}.`,
        ],
        mesures: [
          ['AI', cm(distance(A, I))],
          ['IB', cm(distance(I, B))],
          ['AJ', cm(distance(A, J))],
          ['JC', cm(distance(J, C))],
        ],
      };
    }
    if (o.figure === 'trois') {
      return {
        phrases: [
          'I, J et K sont les milieux des côtés [AB], [AC] et [BC]. Chaque côté du triangle IJK est parallèle à un côté de ABC et mesure sa moitié :',
          `IJ = BC ÷ 2, JK = AB ÷ 2 et IK = AC ÷ 2. Le périmètre du triangle IJK (${cm(distance(I, J) + distance(J, K) + distance(I, K))}) est la moitié de celui de ABC.`,
        ],
        mesures: [
          ['IJ', cm(distance(I, J))],
          ['BC', cm(BC)],
          ['JK', cm(distance(J, K))],
          ['AB', cm(distance(A, B))],
          ['IK', cm(distance(I, K))],
          ['AC', cm(distance(A, C))],
        ],
      };
    }
    return {
      phrases: [
        'I est le milieu de [AB] et J est le milieu de [AC].',
        'Propriété : dans un triangle, la droite qui passe par les milieux de deux côtés est parallèle au troisième côté. Donc (IJ) // (BC).',
        `De plus, le segment qui joint ces deux milieux mesure la moitié du troisième côté : IJ = BC ÷ 2 ${egalCm(BC / 2)}.`,
      ],
      mesures: [
        ['IJ', cm(distance(I, J))],
        ['BC', cm(BC)],
        ['Angle entre (IJ) et (BC)', `${ecrireFr(arrondi(positionDroites(I, J, B, C).relation === 'paralleles' ? 0 : 90, 0))}°`],
      ],
    };
  },
};

// --- Droites remarquables d'un triangle (G3) -----------------------------------------------------

const DROITES = {
  mediatrices: 'Médiatrices',
  hauteurs: 'Hauteurs',
  medianes: 'Médianes',
  bissectrices: 'Bissectrices',
};

const COTES = (A, B, C) => [
  [A, B, C],
  [B, C, A],
  [C, A, B],
];

const droitesRemarquables = {
  points: { A: [5, 7], B: [2, 1.5], C: [10, 2] },
  options: [{ id: 'droites', type: 'choix', choix: Object.entries(DROITES), defaut: 'mediatrices' }],
  dessin: ({ v, p, o, centre }) => {
    const { A, B, C } = p;
    if (alignes(A, B, C)) return <Polygone v={v} points={[A, B, C]} />;
    const tri = <Polygone v={v} points={[A, B, C]} />;
    if (o.droites === 'mediatrices') {
      const O = centreCirconscrit(A, B, C);
      return (
        <>
          {tri}
          <Cercle v={v} O={O} r={distance(O, A)} className="geo-cercle geo-cercle-2" />
          {COTES(A, B, C).map(([P, Q], i) => {
            const M = milieu(P, Q);
            return (
              <g key={i}>
                <Droite v={v} a={M} b={plus(M, normale(P, Q))} className="geo-trait-2" />
                <AngleDroit v={v} S={M} A={P} B={plus(M, normale(P, Q))} t={9} />
                <Codage v={v} a={P} b={M} n={i + 1} />
                <Codage v={v} a={M} b={Q} n={i + 1} />
              </g>
            );
          })}
          <PointFixe v={v} P={O} nom="O" centre={centreLibre(O, COTES(A, B, C).map(([P, Q]) => milieu(P, Q)))} />
        </>
      );
    }
    if (o.droites === 'hauteurs') {
      const H = orthocentre(A, B, C);
      return (
        <>
          {tri}
          {COTES(A, B, C).map(([Q, R, P], i) => {
            const F = projete(P, Q, R);
            const dehors = distance(Q, F) + distance(F, R) > distance(Q, R) + 1e-6;
            return (
              <g key={i}>
                {dehors ? <Droite v={v} a={Q} b={R} className="geo-tirets" /> : null}
                <Droite v={v} a={P} b={F} className="geo-trait-2" />
                {distance(P, F) > 0.2 ? <AngleDroit v={v} S={F} A={P} B={distance(F, Q) > 0.2 ? Q : R} t={9} /> : null}
              </g>
            );
          })}
          <PointFixe v={v} P={H} nom="H" centre={centreLibre(H, [A, B, C])} />
        </>
      );
    }
    if (o.droites === 'medianes') {
      const G = centreGravite(A, B, C);
      return (
        <>
          {tri}
          {COTES(A, B, C).map(([Q, R, P], i) => {
            const M = milieu(Q, R);
            return (
              <g key={i}>
                <Seg v={v} a={P} b={M} className="geo-trait-2" />
                <Codage v={v} a={Q} b={M} n={i + 1} />
                <Codage v={v} a={M} b={R} n={i + 1} />
                <PointFixe v={v} P={M} nom={`${'CAB'[i]}′`} centre={centre} />
              </g>
            );
          })}
          <PointFixe v={v} P={G} nom="G" centre={centreLibre(G, [A, B, C])} />
        </>
      );
    }
    const I = centreInscrit(A, B, C);
    return (
      <>
        {tri}
        <Cercle v={v} O={I} r={rayonInscrit(A, B, C)} className="geo-cercle geo-cercle-2" />
        {COTES(A, B, C).map(([Q, R, P], i) => {
          const dir = plus(unite(moins(Q, P)), unite(moins(R, P)));
          return (
            <g key={i}>
              <Droite v={v} a={P} b={plus(P, dir)} className="geo-trait-2" />
              <ArcAngle v={v} S={P} A={Q} B={I} r={20 + 4 * i} />
              <ArcAngle v={v} S={P} A={I} B={R} r={20 + 4 * i} />
            </g>
          );
        })}
        <PointFixe v={v} P={I} nom="I" centre={centreLibre(I, [A, B, C])} />
      </>
    );
  },
  texte: ({ p, o }) => {
    const { A, B, C } = p;
    if (alignes(A, B, C)) return { phrases: [TRIANGLE_PLAT], mesures: [] };
    const [sommet, max] = plusGrandAngle(A, B, C);
    const nature = natureAngle(max);
    if (o.droites === 'mediatrices') {
      const O = centreCirconscrit(A, B, C);
      return {
        phrases: [
          'La médiatrice d’un côté est la droite perpendiculaire à ce côté en son milieu : chacun de ses points est à la même distance des deux extrémités du côté.',
          `Les trois médiatrices sont concourantes en O, centre du cercle circonscrit au triangle : OA = OB = OC ${egalCm(distance(O, A))}.`,
          nature === 'droit'
            ? `Le triangle est rectangle en ${sommet} : O est le milieu de l’hypoténuse.`
            : nature === 'obtus'
              ? `L’angle en ${sommet} est obtus : O est à l’extérieur du triangle.`
              : 'Les trois angles sont aigus : O est à l’intérieur du triangle.',
        ],
        mesures: [
          ['OA', cm(distance(O, A))],
          ['OB', cm(distance(O, B))],
          ['OC', cm(distance(O, C))],
        ],
      };
    }
    if (o.droites === 'hauteurs') {
      const H = orthocentre(A, B, C);
      return {
        phrases: [
          'La hauteur issue de A est la droite qui passe par A et qui est perpendiculaire à (BC). Il y a une hauteur issue de chaque sommet.',
          'Les trois hauteurs sont concourantes en H, l’orthocentre du triangle.',
          nature === 'droit'
            ? `Le triangle est rectangle en ${sommet} : l’orthocentre est le sommet ${sommet} de l’angle droit.`
            : nature === 'obtus'
              ? `L’angle en ${sommet} est obtus : deux pieds de hauteurs sont sur le prolongement des côtés (en pointillés) et H est à l’extérieur du triangle.`
              : 'Les trois angles sont aigus : H est à l’intérieur du triangle.',
        ],
        mesures: [
          ['AH', cm(distance(A, H))],
          ['Distance de A à (BC)', cm(distancePointDroite(A, B, C))],
        ],
      };
    }
    if (o.droites === 'medianes') {
      const G = centreGravite(A, B, C);
      const Ap = milieu(B, C);
      return {
        phrases: [
          'La médiane issue de A est la droite qui passe par A et par le milieu A′ du côté opposé [BC].',
          'Les trois médianes sont concourantes en G, le centre de gravité du triangle.',
          `G est situé aux deux tiers de chaque médiane à partir du sommet : AG = 2/3 × AA′ ${egalCm((2 / 3) * distance(A, Ap))}.`,
        ],
        mesures: [
          ['AA′', cm(distance(A, Ap))],
          ['AG', cm(distance(A, G))],
          ['GA′', cm(distance(G, Ap))],
        ],
      };
    }
    const I = centreInscrit(A, B, C);
    const r = rayonInscrit(A, B, C);
    return {
      phrases: [
        'La bissectrice d’un angle est la droite qui le partage en deux angles de même mesure : chacun de ses points est à la même distance des deux côtés de l’angle.',
        `Les trois bissectrices sont concourantes en I, centre du cercle inscrit dans le triangle : I est à la même distance r ${egalCm(r)} des trois côtés.`,
      ],
      mesures: [
        ['Distance de I à (BC)', cm(distancePointDroite(I, B, C))],
        ['Distance de I à (AC)', cm(distancePointDroite(I, A, C))],
        ['Distance de I à (AB)', cm(distancePointDroite(I, A, B))],
        [<Chapeau key="a">BAC</Chapeau>, degres(angleSommet(B, A, C))],
      ],
    };
  },
};

// --- Triangle rectangle : théorème de Pythagore (G4) ---------------------------------------------

// Carré construit sur [PQ], du côté opposé à R.
function carreExterieur(P, Q, R) {
  let n = normale(P, Q);
  const m = milieu(P, Q);
  if ((R[0] - m[0]) * n[0] + (R[1] - m[1]) * n[1] > 0) n = [-n[0], -n[1]];
  const l = distance(P, Q);
  return [P, Q, plus(Q, n, l), plus(P, n, l)];
}

const pythagore = {
  points: { A: [5, 3], B: [7, 3], C: [5, 4.5] },
  options: [
    { id: 'rectangle', type: 'bascule', libelle: 'Garder l’angle droit en A', defaut: true },
    { id: 'carres', type: 'bascule', libelle: 'Carrés sur les côtés', defaut: true },
    { id: 'cercle', type: 'bascule', libelle: 'Cercle circonscrit', defaut: false },
  ],
  contraindre: (p, o) => {
    if (!o.rectangle) return p;
    const { A, B, C } = p;
    if (distance(A, B) < 0.2) return p;
    const n = normale(A, B);
    let t = (C[0] - A[0]) * n[0] + (C[1] - A[1]) * n[1];
    if (Math.abs(t) < 0.5) t = t < 0 ? -1.5 : 1.5;
    return { ...p, C: plus(A, n, t) };
  },
  dessin: ({ v, p, o, centre }) => {
    const { A, B, C } = p;
    if (alignes(A, B, C)) return <Polygone v={v} points={[A, B, C]} />;
    const droitA = natureAngle(angleSommet(B, A, C)) === 'droit';
    const carres = [
      [B, C, A, 'BC'],
      [A, B, C, 'AB'],
      [A, C, B, 'AC'],
    ];
    const O = milieu(B, C);
    return (
      <>
        {o.carres
          ? carres.map(([P, Q, R, nom], i) => {
              const sq = carreExterieur(P, Q, R);
              const c = milieu(sq[0], sq[2]);
              const [x, y] = v.P(c);
              return (
                <g key={nom}>
                  <Polygone v={v} points={sq} className={i === 0 ? 'geo-surface-2' : 'geo-surface'} />
                  <text x={x} y={y} textAnchor="middle" dominantBaseline="central" className="geo-txt geo-mesure">
                    {centieme(distance(P, Q) ** 2)}
                  </text>
                </g>
              );
            })
          : null}
        <Polygone v={v} points={[A, B, C]} />
        {droitA ? <AngleDroit v={v} S={A} A={B} B={C} /> : null}
        {o.cercle && droitA ? (
          <>
            <Cercle v={v} O={O} r={distance(B, C) / 2} className="geo-cercle geo-cercle-2" />
            <PointFixe v={v} P={O} nom="O" centre={A} />
          </>
        ) : null}
        {o.carres ? null : (
          <>
            <Cote v={v} a={A} b={B} centre={centre} texte={cm(distance(A, B))} />
            <Cote v={v} a={A} b={C} centre={centre} texte={cm(distance(A, C))} />
            <Cote v={v} a={B} b={C} centre={centre} texte={cm(distance(B, C))} />
          </>
        )}
      </>
    );
  },
  texte: ({ p, o }) => {
    const { A, B, C } = p;
    if (alignes(A, B, C)) return { phrases: [TRIANGLE_PLAT], mesures: [] };
    const c2 = {
      AB: distance(A, B) ** 2,
      AC: distance(A, C) ** 2,
      BC: distance(B, C) ** 2,
    };
    const mesures = [
      ['AB', cm(distance(A, B))],
      ['AC', cm(distance(A, C))],
      ['BC', cm(distance(B, C))],
      ['AB²', centieme(c2.AB)],
      ['AC²', centieme(c2.AC)],
      ['BC²', centieme(c2.BC)],
      [<Chapeau key="a">BAC</Chapeau>, degres(angleSommet(B, A, C))],
    ];
    const phrases = [];
    if (o.rectangle) {
      phrases.push(
        'Le triangle ABC est rectangle en A : le côté [BC], opposé à l’angle droit, est l’hypoténuse. C’est le plus grand côté.',
        exacts(c2.AB, c2.AC, c2.BC)
          ? `Théorème de Pythagore : BC² = AB² + AC². Ici AB² + AC² = ${centieme(c2.AB)} + ${centieme(c2.AC)} = ${centieme(c2.AB + c2.AC)} et BC² = ${centieme(c2.BC)}.`
          : `Théorème de Pythagore : BC² = AB² + AC². Ici ${vaut('AB²', c2.AB)} et ${vaut('AC²', c2.AC)}, donc ${vaut('AB² + AC²', c2.AB + c2.AC)} ; et ${vaut('BC²', c2.BC)}.`,
      );
      if (o.carres) phrases.push('Avec les carrés : l’aire du carré construit sur l’hypoténuse est égale à la somme des aires des carrés construits sur les deux autres côtés.');
      if (o.cercle) phrases.push(`Le centre du cercle circonscrit à un triangle rectangle est le milieu O de l’hypoténuse : OA = OB = OC = BC ÷ 2 ${egalCm(distance(B, C) / 2)}.`);
    } else {
      const cotes = [
        ['BC', 'AB', 'AC', 'A'],
        ['AC', 'AB', 'BC', 'B'],
        ['AB', 'AC', 'BC', 'C'],
      ];
      const [g, u, w, sommet] = cotes.reduce((m, x) => (c2[x[0]] > c2[m[0]] ? x : m));
      const egal = Math.abs(c2[g] - c2[u] - c2[w]) < 1e-6;
      phrases.push(
        exacts(c2[g], c2[u], c2[w])
          ? `Le plus grand côté est [${g}] : ${g}² = ${centieme(c2[g])}. La somme des carrés des deux autres côtés vaut ${u}² + ${w}² = ${centieme(c2[u])} + ${centieme(c2[w])} = ${centieme(c2[u] + c2[w])}.`
          : `Le plus grand côté est [${g}] : ${vaut(`${g}²`, c2[g])}. La somme des carrés des deux autres côtés vaut ${vaut(`${u}² + ${w}²`, c2[u] + c2[w])}.`,
        egal
          ? `Les deux nombres sont égaux : d’après la réciproque du théorème de Pythagore, le triangle ABC est rectangle en ${sommet}.`
          : 'Les deux nombres sont différents : le triangle n’est pas rectangle (s’il l’était, l’égalité de Pythagore serait vraie).',
      );
    }
    if (horsPlanche([A, B, C])) phrases.push('Un sommet sort de la planche : rapproche les points.');
    return { phrases, mesures };
  },
};

// --- Translation et vecteurs (G5) ---------------------------------------------------------------

const translationScene = {
  points: { A: [1, 6.5], B: [4, 7.5], M: [2, 1.5], N: [5, 1], P: [3.5, 3.5] },
  options: [
    { id: 'fleches', type: 'bascule', libelle: 'Vecteurs MM′, NN′, PP′', defaut: true },
    { id: 'parallelogramme', type: 'bascule', libelle: 'Parallélogramme ABM′M', defaut: false },
  ],
  dessin: ({ v, p, o, centre }) => {
    const { A, B, M, N, P } = p;
    const im = [M, N, P].map((X) => translation(X, A, B));
    return (
      <>
        <Fleche v={v} a={A} b={B} className="geo-trait-3" />
        <Polygone v={v} points={[M, N, P]} />
        <Polygone v={v} points={im} className="geo-surface-2" />
        {o.fleches ? [M, N, P].map((X, i) => <Fleche key={i} v={v} a={X} b={im[i]} className="geo-tirets" />) : null}
        {o.parallelogramme ? (
          <>
            <Seg v={v} a={A} b={M} className="geo-tirets" />
            <Seg v={v} a={B} b={im[0]} className="geo-tirets" />
            <Codage v={v} a={A} b={B} n={1} />
            <Codage v={v} a={M} b={im[0]} n={1} />
          </>
        ) : null}
        {im.map((X, i) => (surPlanche(X) ? <PointFixe key={i} v={v} P={X} nom={`${'MNP'[i]}′`} centre={centre} /> : null))}
      </>
    );
  },
  texte: ({ p, o }) => {
    const { A, B, M, N, P } = p;
    const [Mp, Np, Pp] = [M, N, P].map((X) => translation(X, A, B));
    const phrases = [
      `M′, N′ et P′ sont les images de M, N et P par la translation de vecteur AB : chaque point glisse dans la direction de la droite (AB), dans le sens de A vers B, d’une longueur AB ${egalCm(distance(A, B))}.`,
      'Les vecteurs AB, MM′, NN′ et PP′ sont égaux : ils ont la même direction, le même sens et la même longueur.',
      'La translation conserve les longueurs, les angles et l’alignement : M′N′ = MN, et l’image d’une droite est une droite qui lui est parallèle.',
    ];
    if (o.parallelogramme) {
      phrases.push(
        alignes(A, B, M)
          ? 'M est sur la droite (AB) : le parallélogramme ABM′M est aplati.'
          : 'Dire que le vecteur MM′ est égal au vecteur AB, c’est dire que ABM′M est un parallélogramme : ses diagonales [AM′] et [BM] ont le même milieu.',
      );
    }
    if (horsPlanche([Mp, Np, Pp])) phrases.push('Une partie de l’image sort de la planche : raccourcis le vecteur AB ou déplace le triangle.');
    return {
      phrases,
      mesures: [
        ['AB', cm(distance(A, B))],
        ['MM′', cm(distance(M, Mp))],
        ['MN', cm(distance(M, N))],
        ['M′N′', cm(distance(Mp, Np))],
        [<Chapeau key="a">MNP</Chapeau>, degres(angleSommet(M, N, P))],
        [<Chapeau key="b">M′N′P′</Chapeau>, degres(angleSommet(Mp, Np, Pp))],
      ],
    };
  },
};

// --- Projection orthogonale (G6) -----------------------------------------------------------------

const projectionScene = {
  points: { D: [0.5, 1.5], E: [11.5, 3.5], A: [2.5, 6.5], B: [7.5, 5.5] },
  options: [{ id: 'milieu', type: 'bascule', libelle: 'Milieu I de [AB]', defaut: true }],
  dessin: ({ v, p, o, centre }) => {
    const { D, E, A, B } = p;
    const proj = (X) => projete(X, D, E);
    const [Ap, Bp] = [proj(A), proj(B)];
    const angle = (S, X) => (distance(S, X) > 0.15 ? <AngleDroit v={v} S={S} A={X} B={distance(S, E) > 0.3 ? E : D} t={9} /> : null);
    const I = milieu(A, B);
    const Ip = proj(I);
    return (
      <>
        <Droite v={v} a={D} b={E} />
        <NomDroite v={v} a={D} b={E} nom="(d)" />
        <Seg v={v} a={A} b={Ap} className="geo-tirets" />
        <Seg v={v} a={B} b={Bp} className="geo-tirets" />
        {angle(Ap, A)}
        {angle(Bp, B)}
        <Seg v={v} a={A} b={B} className="geo-trait" />
        <Seg v={v} a={Ap} b={Bp} className="geo-trait-2" />
        {o.milieu ? (
          <>
            <Seg v={v} a={I} b={Ip} className="geo-tirets" />
            {angle(Ip, I)}
            <Codage v={v} a={A} b={I} n={1} />
            <Codage v={v} a={I} b={B} n={1} />
            <Codage v={v} a={Ap} b={Ip} n={2} />
            <Codage v={v} a={Ip} b={Bp} n={2} />
            <PointFixe v={v} P={I} nom="I" centre={centre} />
            <PointFixe v={v} P={Ip} nom="I′" centre={centre} />
          </>
        ) : null}
        <PointFixe v={v} P={Ap} nom="A′" centre={centre} />
        <PointFixe v={v} P={Bp} nom="B′" centre={centre} />
      </>
    );
  },
  texte: ({ p, o }) => {
    const { D, E, A, B } = p;
    const proj = (X) => projete(X, D, E);
    const [Ap, Bp] = [proj(A), proj(B)];
    const I = milieu(A, B);
    const Ip = proj(I);
    const rel = positionDroites(A, B, D, E).relation;
    const phrases = [
      'A′ est le projeté orthogonal de A sur la droite (d) : c’est le point où la perpendiculaire à (d) passant par A coupe (d). De même, B′ est le projeté orthogonal de B.',
      'Le segment [A′B′] est le projeté orthogonal du segment [AB] sur (d).',
    ];
    if (distance(A, B) < 0.05) phrases.push('A et B sont confondus : déplace un des deux points.');
    else if (rel === 'perpendiculaires') phrases.push('(AB) est perpendiculaire à (d) : A et B ont le même projeté, le segment [AB] se projette en un seul point.');
    else if (rel === 'paralleles' || rel === 'confondues') phrases.push(`(AB) est parallèle à (d) : A′B′ = AB ${egalCm(distance(A, B))}.`);
    else phrases.push(`A′B′ ${egalCm(distance(Ap, Bp))} est plus petit que AB ${egalCm(distance(A, B))} : en général, la projection orthogonale ne conserve pas les longueurs.`);
    if (o.milieu) phrases.push(`I est le milieu de [AB] et I′ son projeté : I′ est le milieu de [A′B′] (A′I′ = I′B′ ${egalCm(distance(Ap, Ip))}). La projection orthogonale conserve le milieu.`);
    if (horsPlanche([Ap, Bp])) phrases.push('Un projeté sort de la planche : déplace la droite (d).');
    return {
      phrases,
      mesures: [
        ['AB', cm(distance(A, B))],
        ['A′B′', cm(distance(Ap, Bp))],
        ...(o.milieu
          ? [
              ['A′I′', cm(distance(Ap, Ip))],
              ['I′B′', cm(distance(Ip, Bp))],
            ]
          : []),
      ],
    };
  },
};

// --- Rotation (G7) ---------------------------------------------------------------------------------

const rotationScene = {
  points: { O: [5.5, 4], A: [8.5, 5.5], B: [8.5, 3], C: [7.5, 4] },
  options: [
    {
      id: 'angle',
      type: 'choix',
      choix: [
        ['60', '60°'],
        ['90', '90°'],
        ['120', '120°'],
        ['180', '180°'],
      ],
      defaut: '90',
    },
    {
      id: 'sens',
      type: 'choix',
      choix: [
        ['direct', 'Sens direct'],
        ['indirect', 'Sens indirect'],
      ],
      defaut: 'direct',
    },
    { id: 'arc', type: 'bascule', libelle: 'Arc de A à A′', defaut: true },
  ],
  dessin: ({ v, p, o, centre }) => {
    const { O, A, B, C } = p;
    const alpha = Number(o.angle) * (o.sens === 'indirect' ? -1 : 1);
    const im = [A, B, C].map((X) => rotation(X, O, alpha));
    const r = distance(O, A);
    const [x1, y1] = v.P(A);
    const [x2, y2] = v.P(im[0]);
    // Sens direct sur la planche = sens inverse des aiguilles d'une montre à l'écran : drapeau 0 en SVG.
    const arc = r > 0.2 ? `M${x1} ${y1} A${r * v.s} ${r * v.s} 0 0 ${alpha > 0 ? 0 : 1} ${x2} ${y2}` : null;
    return (
      <>
        <Polygone v={v} points={[A, B, C]} />
        <Polygone v={v} points={im} className="geo-surface-2" />
        {o.arc && arc ? (
          <>
            <Seg v={v} a={O} b={A} className="geo-tirets" />
            <Seg v={v} a={O} b={im[0]} className="geo-tirets" />
            <path d={arc} className="geo-arc geo-arc-rotation" />
            {/* Le nom de l'angle va vers le milieu de l'arc : la bissectrice, ou le bon côté pour 180°. */}
            <MesureAngle v={v} S={O} A={rotation(A, O, alpha / 2)} B={rotation(A, O, alpha / 2)} texte={`${o.angle}°`} d={28} />
          </>
        ) : null}
        {im.map((X, i) => (surPlanche(X) ? <PointFixe key={i} v={v} P={X} nom={`${'ABC'[i]}′`} centre={centre} /> : null))}
      </>
    );
  },
  texte: ({ p, o }) => {
    const { O, A, B, C } = p;
    const alpha = Number(o.angle) * (o.sens === 'indirect' ? -1 : 1);
    const [Ap, Bp, Cp] = [A, B, C].map((X) => rotation(X, O, alpha));
    const phrases = [
      `A′, B′ et C′ sont les images de A, B et C par la rotation de centre O et d’angle ${o.angle}° dans le sens ${
        o.sens === 'indirect' ? 'indirect (celui des aiguilles d’une montre)' : 'direct (sens contraire des aiguilles d’une montre)'
      } : OA′ = OA et l’angle AOA′ mesure ${o.angle}°.`,
      'La rotation conserve les longueurs, les angles et l’alignement : A′B′ = AB et les triangles ABC et A′B′C′ sont superposables.',
    ];
    if (o.angle === '180') phrases.push('Une rotation d’angle 180° est la symétrie de centre O : le sens n’a plus d’importance.');
    if (horsPlanche([Ap, Bp, Cp])) phrases.push('Une partie de l’image sort de la planche : rapproche le triangle du centre O.');
    return {
      phrases,
      mesures: [
        ['OA', cm(distance(O, A))],
        ['OA′', cm(distance(O, Ap))],
        [<Chapeau key="a">AOA′</Chapeau>, degres(angleSommet(A, O, Ap))],
        ['AB', cm(distance(A, B))],
        ['A′B′', cm(distance(Ap, Bp))],
      ],
    };
  },
};

// --- Polygones réguliers (G7) ---------------------------------------------------------------------

const NOMS_POLYGONES = { 3: 'triangle équilatéral', 4: 'carré', 5: 'pentagone régulier', 6: 'hexagone régulier', 8: 'octogone régulier' };

const polygoneScene = {
  points: { O: [6, 4], A: [8.5, 4] },
  options: [
    {
      id: 'n',
      type: 'choix',
      choix: [
        ['3', 'Triangle'],
        ['4', 'Carré'],
        ['5', 'Pentagone'],
        ['6', 'Hexagone'],
        ['8', 'Octogone'],
      ],
      defaut: '6',
    },
    { id: 'rayons', type: 'bascule', libelle: 'Rayons et angle au centre', defaut: true },
  ],
  dessin: ({ v, p, o }) => {
    const { O, A } = p;
    const n = Number(o.n);
    const R = distance(O, A);
    if (R < 0.3) return null;
    const S = polygoneRegulier(O, A, n);
    return (
      <>
        <Cercle v={v} O={O} r={R} />
        <Polygone v={v} points={S} className="geo-surface-2" />
        {S.map((X, i) => (
          <Codage key={i} v={v} a={X} b={S[(i + 1) % n]} n={1} />
        ))}
        {o.rayons ? (
          <>
            {S.map((X, i) => (
              <Seg key={i} v={v} a={O} b={X} className="geo-tirets" />
            ))}
            <ArcAngle v={v} S={O} A={S[0]} B={S[1]} r={22} />
            <MesureAngle v={v} S={O} A={S[0]} B={S[1]} texte={`${ecrireFr(arrondi(angleAuCentre(n), 1))}°`} d={40} />
          </>
        ) : null}
        {S.slice(1).map((X, i) => (
          <PointFixe key={i} v={v} P={X} nom={'BCDEFGH'[i]} centre={O} />
        ))}
      </>
    );
  },
  texte: ({ p, o }) => {
    const { O, A } = p;
    const n = Number(o.n);
    const R = distance(O, A);
    if (R < 0.3) return { phrases: ['Éloigne le point A du centre O.'], mesures: [] };
    const S = polygoneRegulier(O, A, n);
    const a = angleAuCentre(n);
    const cote = distance(S[0], S[1]);
    const phrases = [
      `${n === 6 || n === 8 ? 'L’' : 'Le '}${NOMS_POLYGONES[n]} a tous ses côtés de même longueur et tous ses angles de même mesure. Ses sommets sont sur le cercle de centre O et de rayon OA : son cercle circonscrit.`,
      `Angle au centre : 360° ÷ ${n} = ${ecrireFr(arrondi(a, 1))}°. On passe d’un sommet au suivant par la rotation de centre O et d’angle ${ecrireFr(arrondi(a, 1))}°.`,
      `Chaque angle du polygone mesure 180° − ${ecrireFr(arrondi(a, 1))}° = ${ecrireFr(arrondi(angleInterieur(n), 1))}°.`,
      `L’arc de cercle entre deux sommets consécutifs mesure π × R × ${ecrireFr(arrondi(a, 1))} ÷ 180 ≈ ${ecrireFr(arrondi(longueurArc(R, a), 2))} cm.`,
    ];
    if (n === 6) phrases.push('Pour l’hexagone régulier, le côté est égal au rayon : AB = OA. On peut le tracer au compas en reportant le rayon six fois sur le cercle.');
    if (horsPlanche(S)) phrases.push('Une partie du polygone sort de la planche : rapproche A du centre O.');
    return {
      phrases,
      mesures: [
        ['Rayon R = OA', cm(R)],
        ['Côté AB', cm(cote)],
        ['Périmètre', cm(n * cote)],
        ['Angle au centre', `${ecrireFr(arrondi(a, 1))}°`],
        ['Angle du polygone', `${ecrireFr(arrondi(angleInterieur(n), 1))}°`],
      ],
    };
  },
};

export const SCENES_4E = {
  'droite-cercle': droiteCercle,
  'droite-milieux': droiteMilieux,
  'droites-remarquables': droitesRemarquables,
  pythagore,
  translation: translationScene,
  projection: projectionScene,
  rotation: rotationScene,
  'polygone-regulier': polygoneScene,
};
