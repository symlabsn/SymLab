'use client';
// Roche dans la masse (bibliothèque SVT) : la matière est calculée en 3D, donc une cassure ou une coupe montre
// le vrai intérieur. Un jeu de nombres décrit la roche ; passer de l'un à l'autre fait grandir et s'aligner les cristaux.
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { useAnime } from '../figures/Objets3D';
import { alea, fbm3 } from './bruit';
import { rocher } from './geometrie';

const C = (k) => new THREE.Color(k);
/**
 * grain : taille des cristaux ; plat : aplatissement (0 à 1) ; bande : tri en lits clairs et sombres ; pli : ondulation ;
 * fin : part de pâte fine sans cristaux ; feuillet : lignes de fissilité ; mica, feld : parts ; tache : gros ronds isolés
 * (grenats, taches, coquilles) ; fondu : poches de magma ; eclat : brillance des micas.
 */
const base = { grain: 0.05, plat: 0, bande: 0, pli: 0.03, fin: 0, feuillet: 0, mica: 0.2, feld: 0.4, tache: 0, fondu: 0, eclat: 0, joint: 0.5, quartzC: C('#cfccc6'), feldC: C('#efe3d2'), micaC: C('#2a2724'), pateC: C('#8c948f'), tacheC: C('#7a1f22') };
const def = (o) => ({ ...base, ...o });
export const ASPECTS = {
  argile: def({ grain: 0.02, fin: 1, pli: 0.02, feuillet: 0.25, mica: 0.1, feld: 0.3, pateC: C('#9a978a'), joint: 0.2 }),
  ardoise: def({ grain: 0.022, plat: 0.9, fin: 0.9, pli: 0.012, feuillet: 0.95, mica: 0.6, feld: 0.1, eclat: 0.35, pateC: C('#3f4a58'), micaC: C('#5b6878'), joint: 0.2 }),
  micaschiste: def({ grain: 0.045, plat: 1, fin: 0.12, bande: 0.3, pli: 0.075, feuillet: 0.6, mica: 0.72, feld: 0.12, eclat: 1, tache: 0.55, micaC: C('#8f949b'), quartzC: C('#c4bfb4'), feldC: C('#d2c8b6'), pateC: C('#6d7175'), joint: 0.35 }),
  gneiss: def({ grain: 0.05, plat: 0.75, bande: 1, pli: 0.085, mica: 0.36, feld: 0.5, eclat: 0.45, micaC: C('#4b4239'), quartzC: C('#c4bfb6'), feldC: C('#e4cdb6'), joint: 0.4 }),
  'gneiss-oeille': def({ grain: 0.07, plat: 0.8, bande: 0.65, pli: 0.06, mica: 0.34, feld: 0.35, eclat: 0.45, tache: 0.95, tacheC: C('#efd9c4'), quartzC: C('#c4bfb6'), feldC: C('#e0c6b2'), micaC: C('#4b4239'), joint: 0.4 }),
  granite: def({ grain: 0.07, mica: 0.18, feld: 0.52, eclat: 0.3, joint: 0.55, quartzC: C('#b7b4ae'), feldC: C('#e6c8b3'), micaC: C('#3f3831') }),
  gres: def({ grain: 0.032, mica: 0, feld: 0.35, quartzC: C('#d8a56c'), feldC: C('#c58d52'), pateC: C('#a86f3c'), fin: 0.22, joint: 1 }),
  quartzite: def({ grain: 0.05, plat: 0.45, mica: 0.02, feld: 0.35, quartzC: C('#ece7dd'), feldC: C('#d9d0c2'), eclat: 0.25, pli: 0.04, joint: 0.35 }),
  calcaire: def({ grain: 0.02, fin: 0.94, mica: 0, feld: 0.4, feuillet: 0.1, pateC: C('#dccfa9'), quartzC: C('#e9dfc4'), tache: 0.8, tacheC: C('#f6efdc'), joint: 0.2 }),
  marbre: def({ grain: 0.06, mica: 0.0, feld: 0.5, quartzC: C('#f7f5f1'), feldC: C('#ebe7e1'), bande: 0.5, pli: 0.22, micaC: C('#8f949c'), eclat: 0.35, joint: 0.22 }),
  'schiste-tachete': def({ grain: 0.022, fin: 0.9, feuillet: 0.35, mica: 0.2, pateC: C('#6f6b63'), tache: 1, tacheC: C('#2c2926'), joint: 0.2 }),
  corneenne: def({ grain: 0.022, fin: 0.35, mica: 0.45, feld: 0.2, micaC: C('#2b2a2c'), quartzC: C('#6a6866'), feldC: C('#57524e'), pateC: C('#3a383a'), eclat: 0.2, joint: 0.3 }),
  migmatite: def({ grain: 0.072, plat: 0.55, bande: 0.9, pli: 0.24, mica: 0.3, feld: 0.55, fondu: 0.7, eclat: 0.35, quartzC: C('#cdbfb2'), feldC: C('#e5b79c'), micaC: C('#5a4437'), joint: 0.4 }),
  basalte: def({ grain: 0.02, fin: 0.62, mica: 0.42, feld: 0.25, eclat: 0.12, tache: 0.22, tacheC: C('#6b7a3c'), pateC: C('#46484d'), micaC: C('#2a2c31'), quartzC: C('#6f7276'), feldC: C('#8f949a'), joint: 0.25 }),
  amphibolite: def({ grain: 0.042, plat: 0.8, bande: 0.45, pli: 0.06, mica: 0.7, feld: 0.4, eclat: 0.5, micaC: C('#2f3a36'), quartzC: C('#aeb2a8'), feldC: C('#cfccbe'), joint: 0.35 }),
};
/** Mélange de deux aspects, pour suivre une transformation. */
export function meler(a, b, t, o = {}) {
  for (const k of Object.keys(base)) o[k] = a[k].isColor ? (o[k]?.isColor ? o[k] : new THREE.Color()).lerpColors(a[k], b[k], t) : a[k] + (b[k] - a[k]) * t;
  return o;
}

/** Hasard, brume et plus proche cristal, en trois dimensions (GLSL). */
export const BRUIT_3D = /* glsl */ `
  vec3 h33(vec3 p){ p = vec3(dot(p,vec3(127.1,311.7,74.7)), dot(p,vec3(269.5,183.3,246.1)), dot(p,vec3(113.5,271.9,124.6))); return fract(sin(p)*43758.5453); }
  float vn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); 
    return mix(mix(mix(h33(i).x,h33(i+vec3(1,0,0)).x,f.x),mix(h33(i+vec3(0,1,0)).x,h33(i+vec3(1,1,0)).x,f.x),f.y),mix(mix(h33(i+vec3(0,0,1)).x,h33(i+vec3(1,0,1)).x,f.x),mix(h33(i+vec3(0,1,1)).x,h33(i+vec3(1,1,1)).x,f.x),f.y),f.z); }
  float brume(vec3 p){ return vn(p)*.55 + vn(p*2.1+7.)*.3 + vn(p*4.3+3.)*.15; }
  // plus proche cristal : distance, écart au second, tirage au sort (x, y, z)
  void cellule(vec3 p, out float d, out float e, out vec3 h){ vec3 i = floor(p), f = fract(p); float a = 9., b = 9.; h = vec3(0.);
    for (int x=-1;x<=1;x++) for (int y=-1;y<=1;y++) for (int z=-1;z<=1;z++){ vec3 g = vec3(float(x),float(y),float(z)); vec3 o = h33(i+g); vec3 r = g+o*.86-f; float q = dot(r,r); if (q<a){ b=a; a=q; h=h33(i+g+17.3); } else if (q<b) b=q; }
    d = sqrt(a); e = sqrt(b)-d; }
`;
const COMMUN = /* glsl */ `
  uniform float uGrain, uPlat, uBande, uPli, uFin, uFeuillet, uMica, uFeld, uTache, uFondu, uEclat, uJoint, uChaud, uEch, uDec;
  uniform vec3 uQuartzC, uFeldC, uMicaC, uPateC, uTacheC;
  ${BRUIT_3D}
  // couleur, brillance, relief
  vec4 roche(vec3 P, out float brille, out vec3 hasard, out float feu){
    vec3 q = P; q.y += uPli*(sin(P.x*2.7+P.z*1.4+vn(P*1.6)*2.4)*.55 + (brume(P*1.9)-.5)*1.5);
    float lit = sin(q.y*34. + 2.6*vn(vec3(q.x*1.1,q.y*5.,q.z*1.1)*1.6))*.6 + sin(q.y*77.+1.7)*.25;
    vec3 g = q/uGrain; g.xz /= 1.+2.6*uPlat; g.y *= 1.+.9*uPlat;
    // Chaque recherche de cristal coûte cher : on ne la fait que si la roche en montre.
    float d = 0., e = 1.; vec3 h = vec3(.5); if (uFin<.97) cellule(g,d,e,h); hasard = h;
    float sombre = clamp(uMica*(1.+uBande*(lit*2.3-.15)),0.,1.);
    float estMica = step(h.x,sombre);
    float feld = step(h.y,uFeld);
    vec3 c = mix(mix(uQuartzC,uFeldC,feld),uMicaC,estMica);
    c *= .86+.28*h.z;
    c *= mix(1., smoothstep(-.02,.13,e), uJoint*.62);
    float grainFin = brume(P*26.);
    vec3 pate = uPateC*(.78+.3*grainFin+.2*brume(P*4.));
    float ligne = abs(fract(q.y*21.+vn(q*vec3(1.3,4.,1.3))*.9)-.5);
    float fissure = smoothstep(.1,.0,ligne)*uFeuillet;
    c = mix(c,pate,uFin); 
    float rond = 0.;
    if (uTache>.01) { float t2,te; vec3 th; cellule(vec3(q.x,q.y*(1.+.9*uPlat),q.z)*5.2+3.7,t2,te,th);
      rond = smoothstep(.27+.12*th.y,.2+.12*th.y,t2)*step(th.x,uTache*.62); if (rond>0.) c = mix(c,uTacheC*(.8+.4*brume(P*30.)),rond); }
    c *= 1.-.5*fissure;
    float poche = 0.;
    if (uFondu>.01) { poche = smoothstep(.62,.74,brume(q*vec3(2.2,4.4,2.2)+11.))*uFondu;
      if (poche>0.) { float d3,e3; vec3 h3; cellule(P/.075,d3,e3,h3); c = mix(c, mix(vec3(.93,.87,.8),vec3(.86,.66,.58),step(.6,h3.x))*(.9+.14*h3.z), poche); } }
    brille = uEclat*estMica*(1.-uFin*.7)*(1.-rond)*(1.-poche);
    feu = poche;
    return vec4(c, smoothstep(0.,.25,e)*(1.-uFin)*.6 + (1.-fissure)*.4 + rond*.3);
  }
`;
const NOMS_U = { uGrain: 'grain', uPlat: 'plat', uBande: 'bande', uPli: 'pli', uFin: 'fin', uFeuillet: 'feuillet', uMica: 'mica', uFeld: 'feld', uTache: 'tache', uFondu: 'fondu', uEclat: 'eclat', uJoint: 'joint', uQuartzC: 'quartzC', uFeldC: 'feldC', uMicaC: 'micaC', uPateC: 'pateC', uTacheC: 'tacheC' };
const uniformes = (a) => { const u = { uChaud: { value: 0 }, uEch: { value: 1 }, uDec: { value: 0 } }; for (const [k, n] of Object.entries(NOMS_U)) u[k] = { value: a[n].isColor ? a[n].clone() : a[n] }; return u; };
const poser = (u, a) => { for (const [k, n] of Object.entries(NOMS_U)) if (a[n].isColor) u[k].value.copy(a[n]); else u[k].value = a[n]; };

/** Matériau de roche massive ; `echelle` : zoom de la matière. Rend { mat, regler(aspect, chaleur 0 à 1), chauffer(x), monter(y) } ; `monter` suit une roche qui s'élève. */
export function materiauRoche(aspect, { echelle = 1 } = {}) {
  const u = uniformes(aspect);
  u.uEch.value = echelle;
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.82, side: THREE.DoubleSide });
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vRoche;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvRoche = position;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vRoche;\n${COMMUN}\nfloat rBrille, rFeu; vec3 rHasard;`)
      .replace('#include <color_fragment>', '#include <color_fragment>\nvec4 rc = roche(vRoche*uEch - vec3(0.,uDec,0.), rBrille, rHasard, rFeu); diffuseColor.rgb *= pow(rc.rgb, vec3(1.18))*.84*(1.-.45*min(1.,uChaud*1.6));')
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, .24, rBrille);')
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor = mix(metalnessFactor, .22, rBrille);')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = normalize(normal + (rHasard-.5)*(.12*(1.-uFin)+.75*rBrille));')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nif (uChaud>0.) totalEmissiveRadiance += uChaud*(vec3(1.,.16,.02)*(.5+.5*brume(vRoche*uEch*3.)) + rFeu*vec3(1.6,.55,.12));');
  };
  mat.customProgramCacheKey = () => 'roche-solide-3';
  return { mat, regler(a, chaud = 0) { poser(u, a); u.uChaud.value = chaud; }, chauffer(x) { u.uChaud.value = x; }, monter(y) { u.uDec.value = y * echelle; } };
}
/** Matériau fixe d'une roche connue, libéré avec le composant. */
export function useRoche(id, echelle = 1) {
  const r = useMemo(() => materiauRoche(ASPECTS[id], { echelle }), [id, echelle]);
  useEffect(() => () => r.mat.dispose(), [r]);
  return r.mat;
}

// ——— Échantillons de main
const FEUILLETEES = new Set(['ardoise', 'micaschiste', 'schiste-tachete']);
const GRAINES = { argile: 21, ardoise: 9, micaschiste: 16, gneiss: 27, granite: 11, gres: 3, quartzite: 34, calcaire: 14, marbre: 40, mystere: 52, 'gneiss-oeille': 12, corneenne: 8, migmatite: 18, 'schiste-tachete': 5 };
/** Forme d'un échantillon de rayon voisin de 1, posé sur y = 0 ; les roches en feuillets ont un bord en escalier. */
export function formeRoche(id, detail = 5) {
  const lames = FEUILLETEES.has(id);
  const g = rocher(1, GRAINES[id] ?? 7, { detail, aplati: id === 'ardoise' ? 0.42 : lames ? 0.55 : 0.72, rugosite: lames ? 0.12 : 0.24 });
  const p = g.attributes.position;
  const h = alea(GRAINES[id] ?? 7);
  const N = 40; const marches = Array.from({ length: N }, () => h());
  const pas = id === 'ardoise' ? 0.055 : 0.085;
  const plat = id === 'ardoise' ? 0.3 : lames ? 0.42 : 0.6;
  for (let i = 0; i < p.count; i++) {
    let [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
    y = Math.min(y, plat + (y - plat) * 0.22 + 0.02 * fbm3(x * 3, 1, z * 3, 3));
    if (lames) { const k = Math.floor((y + 1) / pas); const s = 1 - 0.12 * marches[k % N] + 0.04 * fbm3(x * 4, k, z * 4, 2); x *= s; z *= s; }
    p.setXYZ(i, x, y + 0.24, z);
  }
  g.computeVertexNormals();
  g.scale(0.92, 1, 0.78);
  return g;
}
/** Deux moitiés de l'échantillon, séparées à plat (feuillets) ou en travers (roche massive). */
export function fendre(g, id) {
  const lames = FEUILLETEES.has(id) || id === 'gneiss' || id === 'gneiss-oeille';
  return [-1, 1].map((s) => {
    const c = g.clone(); const p = c.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
      if (lames) { const j = 0.33 + 0.02 * fbm3(x * 2, 5, z * 2, 3); p.setY(i, s > 0 ? Math.max(y, j) : Math.min(y, j)); }
      else { const j = 0.08 + 0.16 * fbm3(3, y * 2.4, z * 2.4, 4) + 0.25 * (y - 0.4); p.setX(i, s > 0 ? Math.max(x, j) : Math.min(x, j)); }
    }
    c.computeVertexNormals();
    return c;
  });
}
export const enFeuillets = (id) => FEUILLETEES.has(id) || id === 'gneiss' || id === 'gneiss-oeille';

// ——— Lame mince : tranche de 0,03 mm vue au microscope, lumière naturelle ou polarisée
const LAME = /* glsl */ `
  varying vec2 vUv; uniform float uPol, uAngle, uSorte, uZoom;
  ${COMMUN}
  vec3 teinte(float t){ return .5+.5*cos(6.2832*(t+vec3(0.,.33,.67))); }
  void main(){
    vec2 c = vUv*2.-1.; float r = length(c); if (r>1.) discard;
    vec3 P = vec3(c.x,c.y,.37)*uZoom; vec3 q = P; q.y += uPli*(sin(P.x*2.7+vn(P*1.6)*2.4)*.55+(brume(P*1.9)-.5)*1.5);
    float lit = sin(q.y*34.+2.6*vn(vec3(q.x*1.1,q.y*5.,.3)*1.6))*.6+sin(q.y*77.+1.7)*.25;
    vec3 g = q/uGrain; g.xz /= 1.+2.6*uPlat; g.y *= 1.+.9*uPlat; float d,e; vec3 h; cellule(g,d,e,h);
    float sombre = clamp(uMica*(1.+uBande*(lit*2.3-.15)),0.,1.); float mica = step(h.x,sombre); float feld = step(h.y,uFeld);
    float a = uAngle + h.z*6.2832*mix(1.,.16,uPlat*mica); float ext = pow(abs(sin(2.*a)),1.2);
    // lumière naturelle
    vec3 n = mix(mix(vec3(.95,.95,.93),vec3(.9,.88,.84),feld), mix(vec3(.72,.55,.34),vec3(.42,.27,.15),h.z), mica);
    // lumière polarisée : quartz gris, feldspath rayé, mica vivement coloré ; calcite pastel
    float raies = step(.5,fract((q.x*cos(h.z*6.28)+q.y*sin(h.z*6.28))*46.));
    vec3 p = mix(vec3(.86,.87,.84)*ext*(.55+.45*h.y), vec3(.8,.82,.85)*mix(ext,abs(cos(2.*a)),raies*.8), feld);
    p = mix(p, teinte(h.y*.55+h.z*.4)*(.25+.75*ext), mica);
    if (uSorte>.5) { n = vec3(.94,.93,.9)*(.9+.1*h.z); p = mix(vec3(.93,.78,.86),vec3(.76,.93,.86),h.y)*(.45+.55*ext); float cl = min(abs(fract((q.x+q.y)*22.)-.5),abs(fract((q.x-q.y)*22.)-.5)); n *= .8+.2*smoothstep(0.,.08,cl); p *= .82+.18*smoothstep(0.,.08,cl); }
    float bord = smoothstep(.0,.1,e); n *= mix(1.,bord,.55*(.5+uJoint)); p *= mix(1.,bord,.6);
    vec3 pn = mix(uPateC,vec3(.8,.76,.66),.45)*(.75+.5*brume(P*34.)); vec3 pp = pn*.42*(.5+brume(P*50.));
    if (uSorte>.5) pp = pn*.7;
    // petits micas couchés dans la pâte
    vec3 g2 = q/.02; g2.x /= 1.+5.*uPlat; float d2,e2; vec3 h2; cellule(g2,d2,e2,h2); float petit = step(h2.x,.35*uPlat+.05); pn = mix(pn,pn*.55,petit*uFeuillet); pp = mix(pp,teinte(h2.y*.5)*.8,petit*.7*uPlat);
    n = mix(n,pn,uFin); p = mix(p,pp,uFin);
    float t2,te; vec3 th; cellule(vec3(q.x,q.y*(1.+.9*uPlat),q.z)*5.2+3.7,t2,te,th); float rond = smoothstep(.29+.12*th.y,.25+.12*th.y,t2)*step(th.x,uTache*.62)*step(.01,uTache);
    vec3 tn = mix(uTacheC,vec3(.95,.82,.8),.35); vec3 tp = uTacheC.r>.7 ? vec3(.75,.77,.8)*(.35+.65*abs(sin(2.*(uAngle+th.z*6.)))) : uTacheC*.12;
    n = mix(n,tn,rond); p = mix(p,tp,rond);
    float poche = smoothstep(.62,.74,brume(q*vec3(2.2,4.4,2.2)+11.))*uFondu; float d3,e3; vec3 h3; cellule(P/.075,d3,e3,h3); float x3 = abs(sin(2.*(uAngle+h3.z*6.28)));
    n = mix(n,vec3(.94,.92,.88)*mix(.6,1.,smoothstep(0.,.08,e3)),poche); p = mix(p,vec3(.84,.86,.86)*x3*smoothstep(0.,.08,e3),poche);
    vec3 o = mix(n,p,uPol); o *= 1.-.35*smoothstep(.82,1.,r);
    gl_FragColor = vec4(pow(o,vec3(1.9)),1.);
    #include <colorspace_fragment>
  }`;
const CALCITE = new Set(['calcaire', 'marbre']);
/** Disque de rayon 1. `aspect()` : aspect courant, relu à chaque image ; `angle` en degrés. */
export function LameMince({ id, aspect = null, calcite = CALCITE.has(id), polarise = false, angle = 0, zoom = 0.62, ...props }) {
  const mat = useMemo(() => new THREE.ShaderMaterial({ uniforms: { ...uniformes(ASPECTS.argile), uPol: { value: 0 }, uAngle: { value: 0 }, uSorte: { value: 0 }, uZoom: { value: zoom } }, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: LAME }), [zoom]);
  useEffect(() => () => mat.dispose(), [mat]);
  useAnime((t, dt) => {
    const u = mat.uniforms;
    poser(u, aspect ? aspect() : ASPECTS[id]);
    u.uSorte.value = calcite ? 1 : 0;
    u.uAngle.value = (angle * Math.PI) / 180;
    u.uPol.value += ((polarise ? 1 : 0) - u.uPol.value) * (dt >= 1 ? 1 : 1 - Math.exp(-dt * 5));
  });
  return <mesh material={mat} {...props}><circleGeometry args={[1, 96]} /></mesh>;
}
