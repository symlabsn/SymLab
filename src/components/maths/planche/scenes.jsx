// Scènes de la planche de géométrie (6e ; celles des autres classes sont dans ./scenes-5e.jsx, ./scenes-4e.jsx et ./scenes-3e.jsx). Chaque
// scène donne ses points de départ (en cm, planche de 12 × 8), ses options (boutons), son
// dessin SVG et ses phrases de constat. Tous les calculs viennent de src/lib/maths/geometrie.js.
import {
  alignes,
  angleDroites,
  angleSommet,
  appartientDemiDroite,
  appartientDroite,
  appartientSegment,
  bissectrice,
  codageLongueurs,
  distance,
  distancePointDroite,
  ecrireMesure,
  enMots,
  etiquetteMesure,
  milieu,
  natureAngle,
  natureQuadrilatere,
  natureTriangle,
  perimetre,
  positionCercle,
  positionDroites,
  projete,
  surPlanche,
  symetrique,
} from '@/lib/maths/geometrie';
import { arrondi, ecrireFr } from '@/lib/maths/nombres';
import {
  AngleDroit,
  ArcAngle,
  Chapeau,
  Codage,
  Cote,
  DemiDroite,
  Droite,
  MesureAngle,
  NomDroite,
  PointFixe,
  Polygone,
  Rapporteur,
  Seg,
} from './dessin';
import { SCENES_3E } from './scenes-3e';
import { SCENES_4E } from './scenes-4e';
import { SCENES_5E } from './scenes-5e';

const plus = (P, u, t = 1) => [P[0] + u[0] * t, P[1] + u[1] * t];
const moins = (A, B) => [A[0] - B[0], A[1] - B[1]];
const degres = (x) => etiquetteMesure(x, 'deg').replace('≈ ', 'environ ');

const NATURES_ANGLE = {
  nul: 'un angle nul (0°)',
  aigu: 'un angle aigu (entre 0° et 90°)',
  droit: 'un angle droit (90°)',
  obtus: 'un angle obtus (entre 90° et 180°)',
  plat: 'un angle plat (180°)',
};

const droites = {
  points: { A: [2, 2], B: [6, 4], C: [9, 3] },
  options: [{ id: 'objet', choix: [['droite', 'Droite (AB)'], ['segment', 'Segment [AB]'], ['demi', 'Demi-droite [AB)']], defaut: 'droite' }],
  dessin: ({ v, p, o }) => {
    const { A, B } = p;
    if (o.objet === 'segment') return <Seg v={v} a={A} b={B} />;
    if (o.objet === 'demi') return <DemiDroite v={v} a={A} b={B} />;
    return <Droite v={v} a={A} b={B} />;
  },
  texte: ({ p, o }) => {
    const { A, B, C } = p;
    const nom = { droite: 'la droite (AB)', segment: 'le segment [AB]', demi: 'la demi-droite [AB)' }[o.objet];
    const ecrit = { droite: '(AB)', segment: '[AB]', demi: '[AB)' }[o.objet];
    const dedans = { droite: appartientDroite, segment: appartientSegment, demi: appartientDemiDroite }[o.objet](C, A, B);
    const surDroite = appartientDroite(C, A, B);
    const phrases = [
      dedans ? `C appartient à ${nom} : on écrit C ∈ ${ecrit}.` : `C n’appartient pas à ${nom} : on écrit C ∉ ${ecrit}.`,
      alignes(A, B, C) ? 'Les points A, B et C sont alignés : ils sont sur une même droite.' : 'Les points A, B et C ne sont pas alignés.',
    ];
    if (!dedans && surDroite) phrases.push(`C est pourtant sur la droite (AB) : il est en dehors de ${o.objet === 'segment' ? 'ses extrémités A et B' : 'la demi-droite, du côté opposé à B'}.`);
    const mesures = [[o.objet === 'segment' ? 'AB (longueur du segment)' : 'AB', etiquetteMesure(distance(A, B))]];
    if (o.objet === 'segment') {
      mesures.push(['AC + CB', etiquetteMesure(distance(A, C) + distance(C, B))]);
    }
    return { phrases, mesures };
  },
};

const cercle = {
  points: { O: [6, 4], A: [9, 4], M: [8, 6.5] },
  dessin: ({ v, p, centre }) => {
    const { O, A, M } = p;
    const r = distance(O, A);
    const B = plus(O, moins(O, A));
    const surCercle = positionCercle(M, O, r) === 'sur';
    return (
      <>
        <circle cx={v.X(O[0])} cy={v.Y(O[1])} r={r * v.s} className="geo-cercle" />
        <Seg v={v} a={A} b={B} className="geo-trait-2" />
        <Seg v={v} a={O} b={M} className="geo-tirets" />
        {surCercle ? <Seg v={v} a={A} b={M} className="geo-trait-3" /> : null}
        {surPlanche(B) ? <PointFixe v={v} P={B} nom="B" centre={centre} /> : null}
      </>
    );
  },
  texte: ({ p }) => {
    const { O, A, M } = p;
    const r = distance(O, A);
    const om = distance(O, M);
    const pos = positionCercle(M, O, r);
    const phrases = [
      `Le cercle de centre O passe par A : son rayon est OA, ${enMots(r)}. [AB] est un diamètre : AB = 2 × OA.`,
      `Avec π ≈ 3,14 : périmètre du cercle ≈ 2 × 3,14 × ${ecrireFr(arrondi(r, 1))} ≈ ${ecrireMesure(2 * 3.14 * r).texte} ; aire du disque ≈ 3,14 × ${ecrireFr(arrondi(r, 1))} × ${ecrireFr(arrondi(r, 1))} ≈ ${ecrireMesure(3.14 * r * r, 'cm2', 2).texte}.`,
      {
        sur: 'OM = OA : M est sur le cercle. Le segment [AM], en rouge, est une corde du cercle.',
        interieur: 'OM < OA : M est à l’intérieur du cercle.',
        exterieur: 'OM > OA : M est à l’extérieur du cercle.',
      }[pos],
    ];
    return {
      phrases,
      mesures: [
        ['OA (rayon)', etiquetteMesure(r)],
        ['AB (diamètre)', etiquetteMesure(2 * r)],
        ['OM', etiquetteMesure(om)],
      ],
    };
  },
};

const perpendiculaires = {
  points: { A: [1, 2], B: [11, 3.5], M: [5, 6.5] },
  options: [
    { id: 'perp', type: 'bascule', libelle: 'Perpendiculaire', defaut: true },
    { id: 'para', type: 'bascule', libelle: 'Parallèle', defaut: true },
  ],
  dessin: ({ v, p, o }) => {
    const { A, B, M } = p;
    const u = moins(B, A);
    const n = [-u[1], u[0]];
    const H = projete(M, A, B);
    const surD = distance(M, H) < 1e-6;
    const autre = surD ? plus(M, n) : H;
    return (
      <>
        <Droite v={v} a={A} b={B} />
        <NomDroite v={v} a={A} b={B} nom="(d)" />
        {o.perp ? (
          <>
            <Droite v={v} a={M} b={autre} className="geo-trait-3" />
            <NomDroite v={v} a={autre} b={M} nom="(p)" className="geo-txt geo-nom-droite" t={0.1} />
            <AngleDroit v={v} S={H} A={surD ? autre : M} B={B} />
            {!surD ? <PointFixe v={v} P={H} nom="H" centre={plus(H, n, -1)} /> : null}
          </>
        ) : null}
        {o.para && !surD ? (
          <>
            <Droite v={v} a={M} b={plus(M, u)} className="geo-trait-2" />
            <NomDroite v={v} a={M} b={plus(M, u)} nom="(d′)" t={0.12} />
          </>
        ) : null}
      </>
    );
  },
  texte: ({ p, o }) => {
    const { A, B, M } = p;
    const h = distancePointDroite(M, A, B);
    const phrases = [];
    if (h < 0.05) {
      phrases.push('M est sur la droite (d) : la perpendiculaire à (d) passant par M coupe (d) en M ; la parallèle à (d) passant par M est (d) elle-même.');
    } else {
      if (o.perp) phrases.push('(p) est la perpendiculaire à (d) passant par M : elle coupe (d) en H en formant un angle droit. On écrit (p) ⊥ (d).');
      if (o.para) phrases.push('(d′) est la parallèle à (d) passant par M : elle ne coupe jamais (d). On écrit (d′) // (d).');
      if (o.perp && o.para) phrases.push('(p) est perpendiculaire à (d) et à (d′) : si deux droites sont parallèles, toute perpendiculaire à l’une est perpendiculaire à l’autre.');
    }
    return { phrases, mesures: [['MH (distance de M à (d))', etiquetteMesure(h)]] };
  },
};

const mediatrice = {
  points: { A: [3, 3], B: [9, 4], M: [5, 6.5] },
  dessin: ({ v, p }) => {
    const { A, B, M } = p;
    const I = milieu(A, B);
    const u = moins(B, A);
    const J = plus(I, [-u[1], u[0]]);
    const surMed = Math.abs(distance(M, A) - distance(M, B)) <= 0.05;
    return (
      <>
        <Seg v={v} a={A} b={B} />
        <Codage v={v} a={A} b={I} n={1} />
        <Codage v={v} a={I} b={B} n={1} />
        <Droite v={v} a={I} b={J} className="geo-trait-3" />
        <NomDroite v={v} a={I} b={J} nom="(Δ)" className="geo-txt geo-nom-droite" />
        <AngleDroit v={v} S={I} A={B} B={J} />
        <Seg v={v} a={M} b={A} className={surMed ? 'geo-trait-2' : 'geo-tirets'} />
        <Seg v={v} a={M} b={B} className={surMed ? 'geo-trait-2' : 'geo-tirets'} />
        <PointFixe v={v} P={I} nom="I" centre={plus(I, [u[1], -u[0]], 1)} />
      </>
    );
  },
  texte: ({ p }) => {
    const { A, B, M } = p;
    const ma = distance(M, A);
    const mb = distance(M, B);
    const egal = Math.abs(ma - mb) <= 0.05;
    return {
      phrases: [
        'La médiatrice (Δ) du segment [AB] est la droite perpendiculaire à [AB] qui passe par son milieu I.',
        egal
          ? 'MA = MB : M est à égale distance de A et de B, et il est sur la médiatrice.'
          : `MA ≠ MB : M n’est pas à égale distance de A et de B, et il n’est pas sur la médiatrice. Déplace M pour le mettre sur (Δ).`,
      ],
      mesures: [
        ['AI', etiquetteMesure(distance(A, milieu(A, B)))],
        ['IB', etiquetteMesure(distance(milieu(A, B), B))],
        ['MA', etiquetteMesure(ma)],
        ['MB', etiquetteMesure(mb)],
      ],
    };
  },
};

const paralleles = {
  points: { A: [1, 2], B: [11, 3], C: [1, 5], D: [11, 6] },
  dessin: ({ v, p, centre }) => {
    const { A, B, C, D } = p;
    const r = positionDroites(A, B, C, D);
    const I = r.intersection;
    return (
      <>
        <Droite v={v} a={A} b={B} />
        <NomDroite v={v} a={A} b={B} nom="(d₁)" />
        <Droite v={v} a={C} b={D} className="geo-trait-2" />
        <NomDroite v={v} a={C} b={D} nom="(d₂)" />
        {I && surPlanche(I) ? (
          <>
            {r.relation === 'perpendiculaires' ? <AngleDroit v={v} S={I} A={distance(I, B) > 0.3 ? B : A} B={distance(I, D) > 0.3 ? D : C} /> : null}
            <PointFixe v={v} P={I} nom="I" centre={centre} />
          </>
        ) : null}
      </>
    );
  },
  texte: ({ p }) => {
    const { A, B, C, D } = p;
    const r = positionDroites(A, B, C, D);
    const I = r.intersection;
    const ailleurs = I && !surPlanche(I) ? ' Leur point d’intersection est en dehors de la planche.' : '';
    const phrases = [
      {
        paralleles: 'Les droites (d₁) et (d₂) sont parallèles : elles ne se coupent pas. On écrit (d₁) // (d₂).',
        confondues: 'Les droites (d₁) et (d₂) sont confondues : c’est la même droite.',
        perpendiculaires: `Les droites (d₁) et (d₂) sont perpendiculaires : elles se coupent en I en formant un angle droit. On écrit (d₁) ⊥ (d₂).${ailleurs}`,
        secantes: `Les droites (d₁) et (d₂) sont sécantes : elles se coupent${I && surPlanche(I) ? ' en I' : ''}, sans former d’angle droit.${ailleurs}`,
      }[r.relation],
    ];
    return { phrases, mesures: [['Angle entre (d₁) et (d₂)', degres(angleDroites(A, B, C, D))]] };
  },
};

const symetrie = {
  points: { P: [6.5, 0.5], Q: [6.5, 7.5], A: [2, 2], B: [4.5, 3], C: [3, 6] },
  dessin: ({ v, p }) => {
    const { P, Q, A, B, C } = p;
    const im = [A, B, C].map((X) => symetrique(X, P, Q));
    const centreImage = milieu(milieu(im[0], im[1]), im[2]);
    return (
      <>
        <Droite v={v} a={P} b={Q} className="geo-axe" />
        <NomDroite v={v} a={P} b={Q} nom="(Δ)" className="geo-txt geo-nom-droite" />
        <Polygone v={v} points={[A, B, C]} />
        <Polygone v={v} points={im} className="geo-surface-2" />
        {[A, B, C].map((X, i) => {
          const Xp = im[i];
          if (distance(X, Xp) < 0.2) return null;
          const H = milieu(X, Xp);
          return (
            <g key={i}>
              <Seg v={v} a={X} b={Xp} className="geo-tirets" />
              <AngleDroit v={v} S={H} A={X} B={Q} t={8} />
              <Codage v={v} a={X} b={H} n={i + 1} />
              <Codage v={v} a={H} b={Xp} n={i + 1} />
            </g>
          );
        })}
        {im.map((X, i) => (surPlanche(X) ? <PointFixe key={i} v={v} P={X} nom={`${'ABC'[i]}′`} centre={centreImage} /> : null))}
      </>
    );
  },
  texte: ({ p }) => {
    const { P, Q, A, B, C } = p;
    const [Ap, Bp, Cp] = [A, B, C].map((X) => symetrique(X, P, Q));
    const hors = [Ap, Bp, Cp].some((X) => !surPlanche(X));
    return {
      phrases: [
        'A′, B′ et C′ sont les symétriques de A, B et C par rapport à l’axe (Δ) : l’axe est perpendiculaire à [AA′] et passe par son milieu (de même pour [BB′] et [CC′]).',
        'Les longueurs se conservent : A′B′ = AB, B′C′ = BC et A′C′ = AC. Le triangle A′B′C′ est superposable à ABC par pliage le long de (Δ).',
        ...(hors ? ['Une partie de la figure symétrique sort de la planche : rapproche le triangle de l’axe.'] : []),
      ],
      mesures: [
        ['AB', etiquetteMesure(distance(A, B))],
        ['A′B′', etiquetteMesure(distance(Ap, Bp))],
        ['BC', etiquetteMesure(distance(B, C))],
        ['B′C′', etiquetteMesure(distance(Bp, Cp))],
      ],
    };
  },
};

function sensRapporteur(O, A, B) {
  const det = (A[0] - O[0]) * (B[1] - O[1]) - (A[1] - O[1]) * (B[0] - O[0]);
  return det > 0 ? -1 : 1;
}

const angle = {
  points: { O: [3, 2], A: [10, 2], B: [7, 6.5] },
  options: [
    { id: 'rapporteur', type: 'bascule', libelle: 'Rapporteur', defaut: false },
    { id: 'bissectrice', type: 'bascule', libelle: 'Bissectrice', defaut: false },
  ],
  dessin: ({ v, p, o }) => {
    const { O, A, B } = p;
    const mesure = angleSommet(A, O, B);
    const sens = sensRapporteur(O, A, B);
    const bis = bissectrice(A, O, B);
    const droit = natureAngle(mesure) === 'droit';
    return (
      <>
        {o.rapporteur ? <Rapporteur v={v} O={O} A={A} sens={sens} rayon={Math.min(150, 3.4 * v.s)} /> : null}
        <DemiDroite v={v} a={O} b={A} />
        <DemiDroite v={v} a={O} b={B} />
        {droit ? <AngleDroit v={v} S={O} A={A} B={B} t={14} /> : <ArcAngle v={v} S={O} A={A} B={B} r={22} sens={-sens} />}
        {o.bissectrice && bis ? <DemiDroite v={v} a={O} b={plus(O, bis)} className="geo-trait-3" /> : null}
        {!o.rapporteur ? <MesureAngle v={v} S={O} A={A} B={B} texte={degres(mesure).replace('environ ', '≈ ')} d={44} /> : null}
      </>
    );
  },
  texte: ({ p, o }) => {
    const { O, A, B } = p;
    const m = angleSommet(A, O, B);
    const nat = natureAngle(m);
    const phrases = [
      <>
        L’angle <Chapeau>AOB</Chapeau> a pour sommet O et pour côtés les demi-droites [OA) et [OB). Il mesure {degres(m)} : c’est {NATURES_ANGLE[nat]}.
      </>,
    ];
    if (o.rapporteur) phrases.push('Pour mesurer : le centre du rapporteur sur le sommet O, le zéro sur le côté [OA), puis on lit la graduation sur le côté [OB).');
    if (o.bissectrice) phrases.push(`La bissectrice (en rouge) partage l’angle en deux angles de même mesure : ${degres(m / 2)} chacun.`);
    return {
      phrases,
      mesures: [[<Chapeau key="a">AOB</Chapeau>, degres(m)]],
    };
  },
};

const triangle = {
  points: { A: [2, 1.5], B: [9, 1.5], C: [5, 6.5] },
  dessin: ({ v, p, centre }) => {
    const { A, B, C } = p;
    const P = [A, B, C];
    const codes = codageLongueurs([distance(A, B), distance(B, C), distance(C, A)]);
    const nat = natureTriangle(A, B, C);
    return (
      <>
        <Polygone v={v} points={P} />
        {[[A, B], [B, C], [C, A]].map(([X, Y], i) => (
          <g key={i}>
            <Codage v={v} a={X} b={Y} n={codes[i]} />
            <Cote v={v} a={X} b={Y} centre={centre} texte={etiquetteMesure(distance(X, Y))} d={codes[i] ? 20 : 13} />
          </g>
        ))}
        {P.map((S, i) => {
          const X = P[(i + 1) % 3];
          const Y = P[(i + 2) % 3];
          if (nat.sommet === 'ABC'[i] && nat.type.startsWith('rectangle')) return <AngleDroit key={i} v={v} S={S} A={X} B={Y} t={12} />;
          return <ArcAngle key={i} v={v} S={S} A={X} B={Y} r={16} />;
        })}
      </>
    );
  },
  texte: ({ p }) => {
    const { A, B, C } = p;
    const nat = natureTriangle(A, B, C);
    const angles = [angleSommet(B, A, C), angleSommet(A, B, C), angleSommet(A, C, B)];
    const phrases = [`Le triangle ABC est ${nat.libelle}${nat.exacte || nat.type === 'quelconque' ? '' : ' (à la précision du dessin)'}.`];
    if (nat.type === 'isocele') phrases.push(`Ses deux côtés issus de ${nat.sommet} ont la même longueur.`);
    if (nat.type === 'equilateral') phrases.push('Ses trois côtés ont la même longueur.');
    if (nat.type.startsWith('rectangle')) phrases.push(`Il a un angle droit en ${nat.sommet}.`);
    return {
      phrases,
      mesures: [
        ['AB', etiquetteMesure(distance(A, B))],
        ['BC', etiquetteMesure(distance(B, C))],
        ['CA', etiquetteMesure(distance(C, A))],
        ['Périmètre', etiquetteMesure(perimetre([A, B, C]))],
        [<Chapeau key="a">BAC</Chapeau>, degres(angles[0])],
        [<Chapeau key="b">ABC</Chapeau>, degres(angles[1])],
        [<Chapeau key="c">ACB</Chapeau>, degres(angles[2])],
      ],
    };
  },
};

const quadrilatere = {
  points: { A: [2, 1.5], B: [8, 1.5], C: [10, 6], D: [4, 6] },
  options: [{ id: 'diagonales', type: 'bascule', libelle: 'Diagonales', defaut: true }],
  dessin: ({ v, p, o, centre }) => {
    const { A, B, C, D } = p;
    const P = [A, B, C, D];
    const cotes = [0, 1, 2, 3].map((i) => distance(P[i], P[(i + 1) % 4]));
    const codes = codageLongueurs(cotes);
    return (
      <>
        <Polygone v={v} points={P} />
        {o.diagonales ? (
          <>
            <Seg v={v} a={A} b={C} className="geo-tirets" />
            <Seg v={v} a={B} b={D} className="geo-tirets" />
          </>
        ) : null}
        {P.map((X, i) => {
          const Y = P[(i + 1) % 4];
          return (
            <g key={i}>
              <Codage v={v} a={X} b={Y} n={codes[i]} />
              <Cote v={v} a={X} b={Y} centre={centre} texte={etiquetteMesure(cotes[i])} d={codes[i] ? 20 : 13} />
            </g>
          );
        })}
        {P.map((S, i) => {
          const X = P[(i + 3) % 4];
          const Y = P[(i + 1) % 4];
          return natureAngle(angleSommet(X, S, Y)) === 'droit' ? <AngleDroit key={i} v={v} S={S} A={X} B={Y} t={12} /> : null;
        })}
      </>
    );
  },
  texte: ({ p }) => {
    const { A, B, C, D } = p;
    const nat = natureQuadrilatere(A, B, C, D);
    const phrases = [`ABCD est ${['aplati', 'croise'].includes(nat.type) ? '' : 'un '}${nat.libelle}${nat.exacte || ['quelconque', 'aplati', 'croise'].includes(nat.type) ? '' : ' (à la précision du dessin)'}.`];
    if (nat.paralleles.length) phrases.push(`Côtés opposés parallèles : ${nat.paralleles.map(([x, y]) => `(${x}) // (${y})`).join(' et ')}.`);
    const P = [A, B, C, D];
    const droits = P.filter((S, i) => natureAngle(angleSommet(P[(i + 3) % 4], S, P[(i + 1) % 4])) === 'droit').length;
    if (droits && !['rectangle', 'carre'].includes(nat.type)) phrases.push(`Il a ${droits === 1 ? 'un angle droit' : `${droits} angles droits`}.`);
    if (nat.type === 'trapeze') {
      // Côtés non parallèles : ceux qui ne figurent pas dans la paire de bases.
      const [ab, bc, cd, da] = [0, 1, 2, 3].map((i) => distance(P[i], P[(i + 1) % 4]));
      const basesABDC = positionDroites(A, B, D, C).relation === 'paralleles';
      const [l1, l2] = basesABDC ? [bc, da] : [ab, cd];
      if (droits) phrases.push('C’est un trapèze rectangle : un de ses côtés non parallèles est perpendiculaire aux bases.');
      else if (Math.abs(l1 - l2) <= 0.05) phrases.push('Ses côtés non parallèles ont la même longueur : c’est un trapèze isocèle.');
    }
    return {
      phrases,
      mesures: [
        ['AB', etiquetteMesure(distance(A, B))],
        ['BC', etiquetteMesure(distance(B, C))],
        ['CD', etiquetteMesure(distance(C, D))],
        ['DA', etiquetteMesure(distance(D, A))],
        ['AC', etiquetteMesure(distance(A, C))],
        ['BD', etiquetteMesure(distance(B, D))],
      ],
    };
  },
};

// Aire : A coin fixe en bas à gauche du dessin, C coin opposé (déplaçable) ; les côtés suivent le quadrillage.
function sommetsAire(p, forme) {
  const { A, C } = p;
  if (forme === 'carre') {
    const c = Math.max(0.5, Math.abs(C[0] - A[0]));
    const sy = C[1] >= A[1] ? 1 : -1;
    const Cc = [A[0] + (C[0] >= A[0] ? c : -c), A[1] + sy * c];
    return [A, [Cc[0], A[1]], Cc, [A[0], Cc[1]]];
  }
  if (forme === 'triangle') return [A, [C[0], A[1]], [A[0], C[1]]];
  return [A, [C[0], A[1]], C, [A[0], C[1]]];
}

const aire = {
  points: { A: [2, 1.5], C: [7, 4.5] },
  deplacables: ['C'],
  options: [{ id: 'forme', choix: [['rectangle', 'Rectangle'], ['carre', 'Carré'], ['triangle', 'Triangle rectangle'], ['disque', 'Disque']], defaut: 'rectangle' }],
  contraindre: (p, o) => {
    if (o.forme !== 'carre') return p;
    const s = sommetsAire(p, 'carre');
    return { ...p, C: s[2] };
  },
  dessin: ({ v, p, o }) =>
    o.forme === 'disque' ? (
      <>
        <circle cx={v.X(p.A[0])} cy={v.Y(p.A[1])} r={distance(p.A, p.C) * v.s} className="geo-cercle" />
        <Seg v={v} a={p.A} b={p.C} className="geo-trait-3" />
      </>
    ) : (
      <Polygone v={v} points={sommetsAire(p, o.forme)} />
    ),
  texte: ({ p, o }) => {
    if (o.forme === 'disque') {
      const r = distance(p.A, p.C);
      return {
        phrases: [
          `Disque de centre A et de rayon AC, ${enMots(r)}.`,
          `Aire = π × r × r ≈ 3,14 × ${ecrireFr(arrondi(r, 1))} × ${ecrireFr(arrondi(r, 1))} ≈ ${ecrireMesure(3.14 * r * r, 'cm2', 2).texte} (π ≈ 3,14). On peut comparer avec les carreaux de 1 cm² recouverts.`,
          `Périmètre du cercle = 2 × π × r ≈ ${ecrireMesure(2 * 3.14 * r).texte}.`,
        ],
        mesures: [['Rayon', etiquetteMesure(r)], ['Aire', `≈ ${ecrireFr(arrondi(3.14 * r * r, 2))} cm²`]],
      };
    }
    const s = sommetsAire(p, o.forme);
    const L = arrondi(Math.abs(s[1][0] - s[0][0]), 1);
    const l = arrondi(Math.abs((o.forme === 'triangle' ? s[2][1] : s[3][1]) - s[0][1]), 1);
    const f = ecrireFr;
    if (L === 0 || l === 0) return { phrases: ['Déplace le point C pour former la figure.'], mesures: [] };
    if (o.forme === 'carre') {
      return {
        phrases: [`Carré de côté c = ${f(L)} cm. Aire = c × c = ${f(L)} × ${f(L)} = ${f(arrondi(L * L, 2))} cm².`, `Périmètre = 4 × c = 4 × ${f(L)} = ${f(arrondi(4 * L, 1))} cm.`],
        mesures: [['Côté', `${f(L)} cm`], ['Aire', `${f(arrondi(L * L, 2))} cm²`]],
      };
    }
    if (o.forme === 'triangle') {
      const hyp = Math.hypot(L, l);
      return {
        phrases: [
          `Triangle rectangle de côtés de l’angle droit ${f(L)} cm et ${f(l)} cm : c’est la moitié d’un rectangle de ${f(L)} cm sur ${f(l)} cm.`,
          `Aire = (${f(L)} × ${f(l)}) : 2 = ${f(arrondi((L * l) / 2, 3))} cm².`,
          `Périmètre = ${f(L)} + ${f(l)} + ${enMots(hyp)} (le troisième côté, mesuré à la règle), soit ${enMots(L + l + hyp)}.`,
        ],
        mesures: [['Aire', `${f(arrondi((L * l) / 2, 3))} cm²`]],
      };
    }
    return {
      phrases: [
        `Rectangle de longueur L = ${f(Math.max(L, l))} cm et de largeur l = ${f(Math.min(L, l))} cm. Aire = L × l = ${f(Math.max(L, l))} × ${f(Math.min(L, l))} = ${f(arrondi(L * l, 2))} cm² : on peut compter les carreaux de 1 cm².`,
        `Périmètre = 2 × (L + l) = 2 × (${f(Math.max(L, l))} + ${f(Math.min(L, l))}) = ${f(arrondi(2 * (L + l), 1))} cm.`,
      ],
      mesures: [['Aire', `${f(arrondi(L * l, 2))} cm²`], ['Périmètre', `${f(arrondi(2 * (L + l), 1))} cm`]],
    };
  },
};

export const SCENES = { droites, cercle, perpendiculaires, mediatrice, paralleles, symetrie, angle, triangle, quadrilatere, aire, ...SCENES_5E, ...SCENES_4E, ...SCENES_3E };
export const NOMS_SCENES = Object.keys(SCENES);
