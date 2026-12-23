'use client';
// La planche à figures en 3D : les sommets sont des aimants que l'on fait glisser, les côtés des
// élastiques, les diagonales des fils de laine. Règle et rapporteur se posent sur ce qu'on touche.
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import * as F from '@/lab-engine/models/figures/modele';
import { Etiquette, Laboratoire, useAmbiance } from '../svt3d/Ambiance';
import { rythme } from '../svt3d/commandes';
import { Aimant, Cercle, Crayon, Equerre, Film, K, Pelote, PlancheQuadrillee, Punaise, Rapporteur, Regle, Secteur, Trait, Y, v3 } from './materiel';

export const COULEUR_SOMMET = ['#1553c1', '#c0392b', '#17823b', '#8e44ad', '#b9650b', '#0e7490', '#475569'];
const DROITES = { hauteurs: '#c2255c', mediatrices: '#0e7490', bissectrices: '#b9650b' };
const TABLE = [8.4, 5.6];

const centre = (pts) => ({ x: pts.reduce((s, p) => s + p.x, 0) / pts.length, y: pts.reduce((s, p) => s + p.y, 0) / pts.length });
/** Point décalé de `d` cm depuis le milieu de [ab], vers l'extérieur de la figure. */
function dehors(a, b, c, d = 0.75) {
  const m = F.milieu(a, b);
  const l = F.distance(a, b) || 1;
  let n = { x: -(b.y - a.y) / l, y: (b.x - a.x) / l };
  if (n.x * (m.x - c.x) + n.y * (m.y - c.y) < 0) n = { x: -n.x, y: -n.y };
  return { p: { x: m.x + n.x * d, y: m.y + n.y * d }, n };
}
/** Droite passant par p et q, coupée au bord de la planche. */
function etendre(p, q, marge = 0.4) {
  const d = { x: q.x - p.x, y: q.y - p.y };
  const l = Math.hypot(d.x, d.y) || 1;
  const u = { x: d.x / l, y: d.y / l };
  const [X, H] = [F.PLANCHE.x + marge, F.PLANCHE.y + marge];
  const t = [(X - p.x) / u.x, (-X - p.x) / u.x, (H - p.y) / u.y, (-H - p.y) / u.y].filter(Number.isFinite);
  const plus = Math.min(...t.filter((v) => v > 0));
  const moins = Math.max(...t.filter((v) => v < 0));
  return [{ x: p.x + u.x * moins, y: p.y + u.y * moins }, { x: p.x + u.x * plus, y: p.y + u.y * plus }];
}

function Contour({ points, couleur = '#1553c1', onCote, opacite = 1 }) {
  return points.map((p, i) => <Trait key={i} a={p} b={points[(i + 1) % points.length]} couleur={couleur} onClick={onCote ? () => onCote(i) : undefined} nom={`cote-${i}`} opacite={opacite} />);
}

function MesuresPosees({ m, r }) {
  const c = centre(m.points);
  const n = m.points.length;
  const montre = (a) => m.montrer.includes(a);
  return (
    <>
      {montre('longueurs') &&
        r.cotes.map((k, i) => (
          <Etiquette key={k.nom} position={v3(dehors(m.points[i], m.points[(i + 1) % n], c).p, Y + 0.05).toArray()} variante="fg-mesure">
            {F.cm(k.valeur)}
          </Etiquette>
        ))}
      {montre('angles') &&
        r.angles.map((a, i) => {
          const o = m.points[i];
          const [av, ap] = [m.points[(i + n - 1) % n], m.points[(i + 1) % n]];
          const u = (q) => ({ x: (q.x - o.x) / F.distance(o, q), y: (q.y - o.y) / F.distance(o, q) });
          const [p, q] = [u(av), u(ap)];
          const s = { x: p.x + q.x, y: p.y + q.y };
          const l = Math.hypot(s.x, s.y) || 1;
          const droit = Math.abs(a.valeur - 90) < 1e-6;
          return (
            <group key={a.nom}>
              {a.valeur < 180 && <Secteur o={o} a={av} b={ap} couleur={droit ? '#c0392b' : COULEUR_SOMMET[i]} droit={droit} />}
              <Etiquette position={v3({ x: o.x + (s.x / l) * 1.5, y: o.y + (s.y / l) * 1.5 }, Y + 0.04).toArray()} variante="fg-angle">
                {F.deg(a.valeur)}
              </Etiquette>
            </group>
          );
        })}
    </>
  );
}

function Diagonales({ m, r }) {
  const [a, b, c, d] = m.points;
  if (!r.quadri || r.quadri.croise) return null;
  // Point d'intersection des diagonales.
  const D = (c.x - a.x) * (d.y - b.y) - (c.y - a.y) * (d.x - b.x);
  const t = ((b.x - a.x) * (d.y - b.y) - (b.y - a.y) * (d.x - b.x)) / D;
  const o = { x: a.x + t * (c.x - a.x), y: a.y + t * (c.y - a.y) };
  const vers = (p, k) => ({ x: o.x + (p.x - o.x) * k, y: o.y + (p.y - o.y) * k });
  const etiq = (p, i) => (
    <Etiquette key={i} position={v3(vers(p, 0.4), Y + 0.05).toArray()} variante="fg-diagonale">
      {F.cm(F.distance(o, p))}
    </Etiquette>
  );
  return (
    <>
      <Trait a={a} b={c} couleur="#c2255c" genre="laine" r={0.016} y={Y + 0.055} />
      <Trait a={b} b={d} couleur="#17823b" genre="laine" r={0.016} y={Y + 0.065} />
      {r.quadri.diagonalesPerpendiculaires && <Secteur o={o} a={b} b={c} droit couleur="#0a2257" />}
      <Punaise p={o} />
      {m.montrer.includes('longueurs') && [a, b, c, d].map(etiq)}
    </>
  );
}

function Remarquables({ m, r }) {
  const t = r.triangle;
  if (!t) return null;
  const montre = (a) => m.montrer.includes(a);
  const P = m.points;
  const dansPlanche = (p) => F.dansPlanche(p);
  return (
    <>
      {montre('hauteurs') && (
        <>
          {P.map((p, i) => {
            const pied = t.pieds[i];
            const autre = P[(i + 1) % 3];
            if (F.distance(p, pied) < 0.05) return null;
            const [x, y] = etendre(p, pied);
            return (
              <group key={i}>
                <Trait a={x} b={y} couleur={DROITES.hauteurs} genre="crayon" r={0.009} y={Y + 0.012} />
                <Trait a={P[(i + 1) % 3]} b={pied} couleur="#7a8798" genre="crayon" r={0.005} y={Y + 0.01} />
                {F.distance(pied, autre) > 0.05 && <Secteur o={pied} a={autre} b={p} droit couleur={DROITES.hauteurs} />}
              </group>
            );
          })}
          {dansPlanche(t.orthocentre) && <Punaise p={t.orthocentre} couleur="#e0528d" />}
          {dansPlanche(t.orthocentre) && (
            <Etiquette position={v3(t.orthocentre, Y + 0.22).toArray()} variante="fg-point">
              H
            </Etiquette>
          )}
        </>
      )}
      {(montre('mediatrices') || montre('cercle')) && (
        <>
          {montre('mediatrices') &&
            P.map((p, i) => {
              const q = P[(i + 1) % 3];
              const mi = F.milieu(p, q);
              const [x, y] = etendre(mi, { x: mi.x - (q.y - p.y), y: mi.y + (q.x - p.x) });
              return (
                <group key={i}>
                  <Trait a={x} b={y} couleur={DROITES.mediatrices} genre="crayon" r={0.009} y={Y + 0.013} />
                  <Punaise p={mi} r={0.028} />
                </group>
              );
            })}
          {montre('cercle') && <Cercle o={t.circonscrit} r={t.rayon} />}
          {dansPlanche(t.circonscrit) && <Punaise p={t.circonscrit} couleur="#1aa3b8" />}
          {dansPlanche(t.circonscrit) && (
            <Etiquette position={v3(t.circonscrit, Y + 0.22).toArray()} variante="fg-point">
              O
            </Etiquette>
          )}
        </>
      )}
      {montre('bissectrices') && (
        <>
          {P.map((p, i) => {
            const [x, y] = etendre(p, t.inscrit);
            return <Trait key={i} a={x} b={y} couleur={DROITES.bissectrices} genre="crayon" r={0.009} y={Y + 0.014} />;
          })}
          <Punaise p={t.inscrit} couleur="#f0a030" />
          <Etiquette position={v3(t.inscrit, Y + 0.22).toArray()} variante="fg-point">
            I
          </Etiquette>
        </>
      )}
    </>
  );
}

/** Calque transparent qui tourne d'un demi-tour autour de O. */
function Calque({ m }) {
  const g = useRef();
  const t = useRef(m.tour ? 1 : 0);
  const { anime } = useAmbiance();
  const { invalidate } = useThree();
  const o = v3(m.centre, 0);
  useEffect(() => {
    if (!anime) t.current = m.tour ? 1 : 0;
    invalidate();
  }, [m.tour, anime, invalidate]);
  useFrame((_, dt) => {
    if (!g.current) return;
    const but = m.tour ? 1 : 0;
    if (anime && t.current !== but) t.current += Math.sign(but - t.current) * Math.min(Math.abs(but - t.current), dt * 0.45 * rythme());
    const k = t.current;
    const doux = k * k * (3 - 2 * k);
    g.current.rotation.y = Math.PI * doux;
    g.current.position.y = 0.05 + Math.sin(Math.PI * k) * 0.18;
  });
  const pts = m.points.map((p) => ({ x: p.x - m.centre.x, y: p.y - m.centre.y }));
  return (
    <group position={[o.x, 0, o.z]}>
      <group ref={g}>
        <Film points={pts} couleur="#f5b000" opacite={0.45} />
        <Contour points={pts} couleur="#d98900" />
        {/* Bras du demi-tour : il relie le centre au point A. */}
        <Trait a={{ x: 0, y: 0 }} b={pts[0]} couleur="#0a2257" genre="laine" r={0.01} />
      </group>
    </group>
  );
}

function Symetrie({ m, actions }) {
  const image = m.points.map((p) => F.symetrique(p, m.centre));
  const juste = F.essaiJuste(m);
  const A = m.points[0];
  return (
    <>
      <Film points={m.points} couleur="#1553c1" />
      <Contour points={m.points} />
      {m.image && (
        <>
          <Film points={image} couleur="#c0392b" />
          <Contour points={image} couleur="#c0392b" />
          {m.points.map((p, i) => i > 0 && <Trait key={i} a={p} b={image[i]} couleur="#8a94a6" genre="crayon" r={0.006} y={Y + 0.012} />)}
          {image.map(
            (p, i) =>
              i > 0 && (
                <Etiquette key={i} position={v3(p, Y + 0.16).toArray()} variante="fg-point">
                  {F.NOMS[i]}′
                </Etiquette>
              ),
          )}
          <Calque key={`${m.figure}`} m={m} />
        </>
      )}
      <Trait a={A} b={m.centre} couleur="#17823b" genre="laine" r={0.013} />
      <Trait a={m.centre} b={m.essai} couleur={juste ? '#17823b' : '#c2255c'} genre="laine" r={0.013} />
      <Etiquette position={v3(F.milieu(A, m.centre), Y + 0.08).toArray()} variante="fg-mesure">
        OA = {F.cm(F.distance(A, m.centre))}
      </Etiquette>
      <Etiquette position={v3(F.milieu(m.centre, m.essai), Y + 0.08).toArray()} variante={juste ? 'fg-mesure' : 'fg-diagonale'}>
        OA′ = {F.cm(F.distance(m.essai, m.centre))}
      </Etiquette>
      {m.points.map((p, i) => (
        <Aimant key={i} p={p} nom={F.NOMS[i]} couleur={COULEUR_SOMMET[0]} onGlisse={(q) => actions.deplacer(i, q)} />
      ))}
      <Aimant p={m.centre} nom="O" couleur="#0a2257" onGlisse={actions.deplacerCentre} />
      <Aimant p={m.essai} nom="A′" couleur={juste ? '#17823b' : '#c0392b'} onGlisse={actions.deplacerEssai} />
    </>
  );
}

/** Arcs de compas d'une construction avec trois longueurs (même quand ils ne se coupent pas). */
function Arcs({ arcs, points, impossible }) {
  const a = impossible ? { x: -arcs.ab / 2, y: -2 } : points[0];
  const b = impossible ? { x: arcs.ab / 2, y: -2 } : points[1];
  return (
    <>
      <Cercle o={a} r={arcs.ac} couleur="#17823b" ouverture={Math.PI} />
      <Cercle o={b} r={arcs.bc} couleur="#b9650b" ouverture={Math.PI} />
      {impossible && (
        <>
          <Trait a={a} b={b} couleur="#1553c1" />
          <Punaise p={a} />
          <Punaise p={b} />
          <Etiquette position={v3({ x: a.x, y: a.y - 0.8 }, Y + 0.05).toArray()} variante="fg-point">
            A
          </Etiquette>
          <Etiquette position={v3({ x: b.x, y: b.y - 0.8 }, Y + 0.05).toArray()} variante="fg-point">
            B
          </Etiquette>
        </>
      )}
    </>
  );
}

export const cadragePlanche = (aspect) => {
  const large = aspect > 0.95;
  const d = large ? Math.max(7.1, 8.3 / aspect) : 6.9 / aspect;
  return { position: [0, d * 0.88, d * 0.47 + 0.12], cible: [0, 0, 0.12] };
};

export default function Planche3D({ m, r, extra, actions }) {
  const n = m.points.length;
  const c = centre(m.points);
  const sym = m.famille === 'symetrie';
  const { cote = null, sommet = null, arcs = null, raison = null } = extra;
  const impossible = !!raison && !!arcs;
  const regle = !sym && cote !== null && cote < n ? [m.points[cote], m.points[(cote + 1) % n]] : null;
  const exterieur = regle && dehors(regle[0], regle[1], c).n;
  // La règle se pose à l'extérieur : à gauche ou à droite du sens a vers b.
  const sens = regle ? Math.sign(-(regle[1].y - regle[0].y) * exterieur.x + (regle[1].x - regle[0].x) * exterieur.y) : 1;
  return (
    <>
      <Laboratoire table={TABLE} etendueOmbres={5} soleil={[-0.5, 0.85, -0.25]} />
      <PlancheQuadrillee />
      <Pelote position={[-1.9, 0.22, -2.1]} />
      <Pelote position={[-1.35, 0.17, -2.25]} rayon={0.18} couleur="#1f9d4c" />
      <Crayon position={[0.6, 0.04, -2.05]} rotation={[0, 0.12, 0]} />
      <Crayon position={[0.9, 0.04, -2.3]} rotation={[0, -0.18, 0]} couleur="#1c5fc4" />
      <Equerre position={[2.9, 0.003, 1.2]} rotation={[0, 0.35, 0]} />
      {sym ? (
        <Symetrie m={m} actions={actions} />
      ) : (
        <>
          {arcs && <Arcs arcs={arcs} points={m.points} impossible={impossible} />}
          {!impossible && (
            <>
              <Film points={m.points} opacite={m.montrer.includes('aire') ? 0.5 : 0.24} />
              <Contour points={m.points} onCote={actions.choisirCote} />
              <MesuresPosees m={m} r={r} />
              {m.montrer.includes('aire') && (
                <Etiquette position={v3(c, Y + 0.06).toArray()} variante="fg-aire">
                  {F.nf(r.aire)} cm²
                </Etiquette>
              )}
              {m.montrer.includes('diagonales') && n === 4 && <Diagonales m={m} r={r} />}
              {m.montrer.includes('hauteurs') && n === 4 && r.hauteur && <HauteurBases m={m} />}
              <Remarquables m={m} r={r} />
              {regle && <Regle a={regle[0]} b={regle[1]} cote={sens} />}
              {sommet !== null && sommet < n && r.angles[sommet]?.valeur < 180 && <Rapporteur o={m.points[sommet]} a={m.points[(sommet + 1) % n]} b={m.points[(sommet + n - 1) % n]} />}
              {m.points.map((p, i) => (
                <Aimant key={i} p={p} nom={F.NOMS[i]} couleur={COULEUR_SOMMET[i]} actif={sommet === i} onGlisse={(q) => actions.deplacer(i, q)} onTouche={() => actions.choisirSommet(i)} />
              ))}
            </>
          )}
        </>
      )}
    </>
  );
}

/** Hauteur d'un trapèze ou d'un parallélogramme, tracée depuis D. */
function HauteurBases({ m }) {
  const { h, pied } = F.hauteurBases(m.points);
  const [a, b, , d] = m.points;
  return (
    <>
      <Trait a={d} b={pied} couleur={DROITES.hauteurs} genre="laine" r={0.014} />
      <Trait a={a} b={pied} couleur="#7a8798" genre="crayon" r={0.006} y={Y + 0.011} />
      <Secteur o={pied} a={F.distance(pied, b) > 0.05 ? b : a} b={d} droit couleur={DROITES.hauteurs} />
      <Etiquette position={v3(F.milieu(d, pied), Y + 0.07).toArray()} variante="fg-diagonale">
        h = {F.cm(h)}
      </Etiquette>
    </>
  );
}
export { K };
