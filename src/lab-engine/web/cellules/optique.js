// L'optique du microscope : à partir de la préparation peinte (micrographie.js), calcule l'image
// vue dans l'oculaire. Un seul contexte WebGL est partagé par toutes les vues (oculaire, photos,
// compte rendu) ; sans WebGL, on affiche la préparation avec un flou simple.
//  - Défocalisation : disque de confusion, et contraste d'épaisseur qui s'inverse de part et
//    d'autre de la mise au point (frange de Becke), comme en fond clair.
//  - Lampe : image sombre et jaunâtre, juste, ou délavée.
//  - Bord du champ : diaphragme net, assombrissement et légère frange colorée.
import { champ, ecart, eclairement, flou, sansHuile } from '@/lab-engine/models/cellules/modele';
import { MARGE, peindre, vivante } from './micrographie';

const VERT = `#version 300 es
in vec2 p; out vec2 uv; void main() { uv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }`;
const FRAG = `#version 300 es
precision highp float;
in vec2 uv; out vec4 sortie;
uniform sampler2D tA; uniform sampler2D tH;
uniform float uN; uniform float uMarge; uniform float uFlou; uniform float uDz; uniform float uLum; uniform vec2 uDecal; uniform float uGraine; uniform float uFin;
float hasard(vec2 q) { return fract(sin(dot(q, vec2(12.9898, 78.233)) + uGraine) * 43758.5453); }
vec3 prep(vec2 q, float biais) { return texture(tA, q, biais).rgb; }
float ep(vec2 q, float biais) { return texture(tH, q, biais).r; }
void main() {
  vec2 c = uv - 0.5;
  float r = length(c) * 2.0; // 1 au bord du champ
  vec2 q = 0.5 + c * uMarge + uDecal;
  float px = 1.0 / uN;
  float R = uFlou * px;
  // Aberration colorée : nulle au centre, légère au bord.
  vec2 ab = c * uMarge * 0.0035 * r * r;
  vec3 col; float hc;
  if (uFlou < 0.6) {
    col = vec3(prep(q - ab, 0.0).r, prep(q, 0.0).g, prep(q + ab, 0.0).b);
    hc = ep(q, 0.0);
  } else {
    col = vec3(0.0); hc = 0.0;
    float biais = log2(max(1.0, uFlou * 0.42));
    for (int i = 0; i < 36; i++) {
      float a = float(i) * 2.39996;
      vec2 o = vec2(cos(a), sin(a)) * R * sqrt((float(i) + 0.5) / 36.0);
      col += vec3(prep(q - ab + o, biais).r, prep(q + o, biais).g, prep(q + ab + o, biais).b);
      hc += ep(q + o, biais);
    }
    col /= 36.0; hc /= 36.0;
  }
  // Transport d'intensité : I ~ 1 - dz * laplacien(épaisseur).
  float w = (1.1 + uFlou * 0.7) * uFin * px;
  float bh = log2(max(1.0, uFlou * 0.42 * uFin));
  float hx = ep(q + vec2(w, 0.0), bh) - ep(q - vec2(w, 0.0), bh);
  float hy = ep(q + vec2(0.0, w), bh) - ep(q - vec2(0.0, w), bh);
  float moy = (ep(q + vec2(w, 0.0), bh) + ep(q - vec2(w, 0.0), bh) + ep(q + vec2(0.0, w), bh) + ep(q - vec2(0.0, w), bh)) * 0.25;
  float hm = uFlou < 0.6 ? hc : ep(q, bh);
  float lap = moy - hm;
  float becke = -lap * uDz;
  // Éclairage un peu oblique : un soupçon de relief.
  float relief = (hx * 0.62 + hy * -0.78) * 0.42 / (1.0 + uFlou * 0.4);
  col *= clamp(1.0 + becke + relief, 0.25, 1.6);
  // Lampe : lumière chaude quand elle est faible ; détails pâles noyés quand elle est trop forte.
  float e = uLum;
  vec3 lampe = mix(vec3(1.0, 0.86, 0.62), vec3(0.985, 0.99, 1.0), smoothstep(0.15, 0.7, e));
  vec3 im = col * lampe * e * 1.07;
  im = im / (1.0 + max(vec3(0.0), im - 0.94) * 0.6);
  // Éclairage inégal, vignettage, grain du capteur.
  im *= 1.03 - 0.1 * dot(c - vec2(0.08, -0.05), c - vec2(0.08, -0.05)) * 4.0;
  im *= 1.0 - 0.3 * smoothstep(0.76, 1.0, r);
  im += (hasard(gl_FragCoord.xy) - 0.5) * (0.018 + 0.03 * smoothstep(0.7, 0.1, e));
  float bord = smoothstep(1.0, 0.994, r);
  sortie = vec4(clamp(im, 0.0, 1.0) * bord, bord);
}`;

let optique; // undefined : pas encore essayé ; null : pas de WebGL2
function preparer() {
  if (optique !== undefined) return optique;
  optique = null;
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2', { premultipliedAlpha: true, preserveDrawingBuffer: true, antialias: false });
    if (!gl) return null;
    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      return s;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    const tex = ['tA', 'tH'].map((nom, k) => {
      const t = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0 + k);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.uniform1i(gl.getUniformLocation(prog, nom), k);
      return t;
    });
    const u = Object.fromEntries(['uN', 'uMarge', 'uFlou', 'uDz', 'uLum', 'uDecal', 'uGraine', 'uFin'].map((n) => [n, gl.getUniformLocation(prog, n)]));
    c.addEventListener('webglcontextlost', () => {
      optique = undefined;
    });
    optique = { c, gl, tex, u, source: null };
  } catch {
    optique = null;
  }
  return optique;
}

const toile = (n) => {
  const c = document.createElement('canvas');
  c.width = c.height = n;
  return c;
};

/** Une vue de l'oculaire : garde la préparation peinte et ne la repeint que si c'est utile. */
export class VueOculaire {
  /** N : côté (px) de la préparation peinte ; `identites` : garder la carte des structures. */
  constructor(N = 1024, identites = false) {
    this.N = N;
    this.a = toile(N);
    this.h = toile(N);
    this.i = identites ? toile(N) : null;
    this.ga = this.a.getContext('2d');
    this.gh = this.h.getContext('2d');
    this.gi = this.i?.getContext('2d', { willReadFrequently: true });
    this.cle = null;
    this.peint = null;
    this.cout = 0;
  }

  /** Repeint si la préparation a changé (ou bouge). `glisse` : lame en train de glisser. */
  actualiser(m, t = 0, glisse = false) {
    const cle = [m.prep, m.objectif, m.colorant, m.champ].join('|');
    const bouge = vivante(m) && t > 0;
    const memeLieu = this.peint && this.peint.cx === m.cx && this.peint.cy === m.cy;
    if (this.cle === cle && !bouge && memeLieu) return;
    // Glissement d'une préparation longue à peindre : on décale d'abord l'image déjà peinte.
    if (this.cle === cle && glisse && !bouge && this.cout > 24) {
      const d = Math.hypot(m.cx - this.peint.cx, m.cy - this.peint.cy) / champ(m.objectif);
      if (d < (1 / MARGE - 1) / 2) return;
    }
    const t0 = performance.now();
    peindre(this.ga, this.gh, this.gi, m, this.N, t);
    this.cout = performance.now() - t0;
    this.cle = cle;
    this.peint = { cx: m.cx, cy: m.cy };
    this.neuf = true;
  }

  /** Dessine l'image de l'oculaire dans un canvas 2D (carré). */
  rendre(cible, m, t = 0, glisse = false) {
    this.actualiser(m, t, glisse);
    const g = cible.getContext('2d');
    const n = cible.width;
    const ec = ecart(m);
    let f = flou(m) * (m.objectif === 4 ? 0.5 : m.objectif === 10 ? 0.75 : 1.25);
    if (sansHuile(m)) f = Math.max(f, 7);
    const F = Math.min(46, f) * (this.N / 1024);
    const e = eclairement(m) / 72;
    const lum = m.prep || m.prep === null ? Math.min(1.9, 0.1 + 0.9 * Math.pow(Math.min(1, e), 0.62) + Math.max(0, e - 1.05) * 0.75) : 1;
    const k = champ(m.objectif);
    const decal = this.peint ? [((m.cx - this.peint.cx) / k) * MARGE, ((m.cy - this.peint.cy) / k) * MARGE] : [0, 0];
    const o = preparer();
    if (!o) {
      g.clearRect(0, 0, n, n);
      g.save();
      g.beginPath();
      g.arc(n / 2, n / 2, n / 2, 0, Math.PI * 2);
      g.clip();
      g.filter = `blur(${((F * n) / this.N).toFixed(1)}px) brightness(${Math.min(1.5, lum).toFixed(2)})`;
      const w = n / MARGE;
      g.drawImage(this.a, (n - w) / 2 - decal[0] * w, (n - w) / 2 - decal[1] * w, w, w);
      g.restore();
      return;
    }
    const { gl, u } = o;
    if (o.source !== this || this.neuf) {
      [this.a, this.h].forEach((c, i) => {
        gl.activeTexture(gl.TEXTURE0 + i);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
        gl.generateMipmap(gl.TEXTURE_2D);
      });
      o.source = this;
      this.neuf = false;
    }
    if (o.c.width !== n) {
      o.c.width = n;
      o.c.height = n;
    }
    gl.viewport(0, 0, n, n);
    gl.uniform1f(u.uN, this.N);
    gl.uniform1f(u.uMarge, MARGE);
    gl.uniform1f(u.uFlou, F);
    // Légère avance de mise au point : les bords ressortent un peu même quand l'image est nette.
    const dz = 1.5 + Math.max(-6, Math.min(6, ec * 0.35));
    gl.uniform1f(u.uDz, dz);
    gl.uniform1f(u.uLum, lum);
    gl.uniform2f(u.uDecal, decal[0], -decal[1]);
    gl.uniform1f(u.uGraine, vivante(m) ? (t * 7) % 10 : 0);
    gl.uniform1f(u.uFin, this.N / 1024);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    g.clearRect(0, 0, n, n);
    g.drawImage(o.c, 0, 0);
  }
}
