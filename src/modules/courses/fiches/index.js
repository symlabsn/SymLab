// Fiches des chapitres, par programme du référentiel. Un programme sans fichier ici a
// tous ses chapitres « not_started » pour la V2 (son ancien cours reste lisible).
import { fichesRedigees } from './lycee.js';
import maths3e from './maths-3e.js';
import maths4e from './maths-4e.js';
import maths5e from './maths-5e.js';
import maths6e from './maths-6e.js';
import pc2ndeS from './pc-2nde-s.js';
import pc3e from './pc-3e.js';
import pc4e from './pc-4e.js';
import svt3e from './svt-3e.js';
import svt4e from './svt-4e.js';
import svt5e from './svt-5e.js';
import svt6e from './svt-6e.js';

export const FICHES_PAR_PROGRAMME = {
  'svt-1ere-s': fichesRedigees(['L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7', 'L8', 'L9', 'L10', 'L11', 'L12', 'L13', 'L14', 'L15', 'L16', 'L17', 'L18', 'L19', 'L20', 'L21', 'L22', 'L23', 'L24', 'L25', 'L26', 'L27', 'L28']),
  'pc-1ere-s': fichesRedigees(['P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7', 'P8', 'P9', 'P10', 'P11', 'C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7-C8', 'C9', 'C10', 'C11']),
  'maths-1ere-s': fichesRedigees(['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9', 'M10', 'M11', 'M12', 'M13', 'M14']),
  'svt-2nde-s': fichesRedigees(['L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7', 'L8', 'L9', 'L10']),
  'maths-2nde-s': fichesRedigees(['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9', 'M10', 'M11']),
  'maths-6e': maths6e,
  'maths-5e': maths5e,
  'maths-4e': maths4e,
  'maths-3e': maths3e,
  'pc-4e': pc4e,
  'pc-3e': pc3e,
  // P12 garde sa simulation du levier, écrite avant le report des simulations du lycée.
  'pc-2nde-s': fichesRedigees(['P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7', 'P8', 'P9', 'P10', 'P11', 'P12', 'P13', 'P14', 'P15', 'C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8', 'C9', 'C10'], pc2ndeS),
  'svt-6e': svt6e,
  'svt-5e': svt5e,
  'svt-4e': svt4e,
  'svt-3e': svt3e,
};
