// Ossature d'un animal articulé : hiérarchie d'os three.js construite à partir de positions de
// repos absolues, peau déformée (SkinnedMesh), os visibles pour la couche squelette. Partagée par
// les animaux de la bibliothèque SVT (locomotion, ferme, savane).
import * as THREE from 'three';

/** Construit une hiérarchie d'os à partir de positions de repos absolues. */
export class Ossature {
  constructor() {
    this.liste = [];
    this.par = {};
    this.abs = {};
  }
  os(nom, parent, p) {
    const b = new THREE.Bone();
    b.name = nom;
    const q = parent ? this.abs[parent] : [0, 0, 0];
    b.position.set(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
    if (parent) this.par[parent].add(b);
    this.par[nom] = b;
    this.abs[nom] = [...p];
    this.liste.push(b);
    return b;
  }
  i(nom) {
    return this.liste.indexOf(this.par[nom]);
  }
  finir() {
    this.liste[0].updateMatrixWorld(true);
    this.squelette = new THREE.Skeleton(this.liste);
    return this;
  }
  peau(geo, materiau) {
    const m = new THREE.SkinnedMesh(geo, materiau);
    m.bind(this.squelette, new THREE.Matrix4());
    m.frustumCulled = false;
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  }
  /** Os visible (couche squelette) rattaché à l'os `nom` ; géométrie en coordonnées absolues de repos. */
  visible(nom, geo, materiau) {
    const [x, y, z] = this.abs[nom];
    geo.translate(-x, -y, -z);
    const m = new THREE.Mesh(geo, materiau);
    m.castShadow = true;
    m.userData.os = true;
    m.visible = false;
    this.par[nom].add(m);
    return m;
  }
}
