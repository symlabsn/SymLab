'use client';
// Images vues par une personne : le tableau de la classe et une page de livre.
import { toile } from '../optique/Projection';

const police = (t, g = 700) => `${g} ${t}px Georgia, serif`;
/** 1024 × 640 : ce que l'on voit. Une unité = 1/1024 de la largeur, soit 0,3 radian au total. */
export const spectacle = (vue) =>
  vue === 'loin'
    ? toile('tableau-classe', 1024, 640, (g, l, h) => {
        const mur = g.createLinearGradient(0, 0, 0, h);
        mur.addColorStop(0, '#e9dcc0');
        mur.addColorStop(1, '#cdb98f');
        g.fillStyle = mur;
        g.fillRect(0, 0, l, h);
        g.fillStyle = '#7a4d26';
        g.fillRect(60, 60, 904, 470);
        const v = g.createLinearGradient(80, 80, 940, 510);
        v.addColorStop(0, '#24503f');
        v.addColorStop(1, '#1b3f33');
        g.fillStyle = v;
        g.fillRect(80, 80, 864, 430);
        for (let i = 0; i < 26; i++) {
          g.fillStyle = `rgba(230,240,235,${0.015 + (i % 4) * 0.007})`;
          g.beginPath();
          g.ellipse(120 + ((i * 173) % 800), 120 + ((i * 97) % 360), 90, 20, (i % 5) * 0.4 - 0.8, 0, 7);
          g.fill();
        }
        g.fillStyle = '#f6f4e8';
        g.font = police(40);
        g.fillText('Physique : les lentilles', 120, 142);
        g.strokeStyle = '#f0b34a';
        g.lineWidth = 4;
        g.beginPath();
        g.moveTo(120, 158);
        g.lineTo(570, 158);
        g.stroke();
        g.font = police(33, 400);
        ['Le foyer image F′', 'La distance focale f′', 'La vergence : C = 1 / f′', 'Exercice 3, page 12'].forEach((t, i) => g.fillText(t, 120, 214 + i * 56));
        g.strokeStyle = '#f6f4e8';
        g.lineWidth = 5;
        g.beginPath();
        g.moveTo(590, 330);
        g.lineTo(920, 330);
        g.moveTo(740, 220);
        g.lineTo(740, 440);
        g.moveTo(728, 236);
        g.lineTo(740, 218);
        g.lineTo(752, 236);
        g.moveTo(728, 424);
        g.lineTo(740, 442);
        g.lineTo(752, 424);
        g.stroke();
        g.strokeStyle = '#ffd35a';
        g.beginPath();
        for (const y of [-70, 70]) {
          g.moveTo(600, 330 + y);
          g.lineTo(740, 330 + y);
          g.lineTo(890, 330);
        }
        g.stroke();
        g.fillStyle = '#ffd35a';
        g.font = police(30);
        g.fillText('F′', 878, 372);
        g.fillStyle = '#8b5a2e';
        g.fillRect(60, 530, 904, 16);
        g.fillStyle = '#fdfdf6';
        for (const x of [180, 230, 640]) g.fillRect(x, 520, 34, 9);
        g.fillStyle = '#9a8156';
        g.fillRect(0, 590, l, 50);
      })
    : toile('page-livre', 1024, 640, (g, l, h) => {
        g.fillStyle = '#6b4a2c';
        g.fillRect(0, 0, l, h);
        const p = g.createLinearGradient(0, 0, l, 0);
        p.addColorStop(0, '#fdf8ea');
        p.addColorStop(0.47, '#f3ead2');
        p.addColorStop(0.5, '#cdbf9c');
        p.addColorStop(0.53, '#f3ead2');
        p.addColorStop(1, '#fdf8ea');
        g.fillStyle = p;
        g.fillRect(40, 30, l - 80, h - 60);
        g.fillStyle = '#221a12';
        g.font = police(34);
        g.fillText('Le lièvre et la pluie', 84, 92);
        g.font = police(25, 400);
        const a = ['Un matin, un lièvre', 'regarda le ciel et vit un', 'nuage pas plus grand', 'qu’une graine de mil.', '« Il pleuvra ce soir »,', 'dit-il à la tortue.', 'Personne ne le crut.', 'Il couvrit pourtant son', 'grenier de paille neuve.'];
        const b = ['À la nuit tombée, le', 'vent se leva d’un coup.', 'La pluie frappa les toits', 'et les cours du village.', 'Au matin, un seul grenier', 'était resté sec : celui', 'du lièvre, qui savait', 'regarder les petites', 'choses de loin.'];
        a.forEach((t, i) => g.fillText(t, 84, 148 + i * 50));
        b.forEach((t, i) => g.fillText(t, 560, 98 + i * 50));
        g.font = police(20, 400);
        g.fillText('14', 250, 596);
        g.fillText('15', 750, 596);
      });
