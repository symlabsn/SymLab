// Halo rond et doux posé autour d'une lampe allumée.
import * as THREE from 'three';
import { une } from '../commun/mesures';

export const lueurDouce = () =>
  une('t-halo', () => {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d');
    const d = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    d.addColorStop(0, 'rgba(255,255,255,1)');
    d.addColorStop(0.3, 'rgba(255,255,255,0.35)');
    d.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = d;
    g.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  });
