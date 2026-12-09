// Cases d'une opération posée, communes à OperationPosee et DivisionPosee. Chaque case
// peut n'apparaître qu'à partir d'une étape (`etape`), passer en gris (`gris` : vrai, ou le
// numéro de l'étape où le zéro devient inutile), porter une virgule ou un « 1 » de dizaine
// ajouté (soustraction par compensation). Le calcul est dans src/lib/maths/operations.js.

/** Vrai si l'élément qui apparaît à l'étape `e` est visible à l'étape `k`. */
export const visible = (e, k) => e == null || e <= k;

const estGris = (g, k) => g === true || (typeof g === 'number' && g <= k);

/** Une case : chiffre, virgule éventuelle, « 1 » de dizaine ajoutée. */
export function Case({ cel, k, actif = false, souligne = false }) {
  const montre = cel.c !== '' && visible(cel.etape, k);
  const classes = [];
  if (montre && estGris(cel.gris, k)) classes.push('nb-gris');
  if (actif) classes.push('nb-actif');
  if (montre && cel.etape != null && cel.etape === k) classes.push('nb-nouveau');
  if (souligne) classes.push('nb-souligne');
  const virgule = cel.virgule && visible(cel.virgule.etape, k);
  const dix = cel.dix && visible(cel.dix.etape, k);
  return (
    <td className={classes.join(' ') || undefined}>
      {dix ? <span className="nb-dix">1</span> : null}
      {montre ? cel.c : ''}
      {virgule ? <span className={`nb-virgule${estGris(cel.virgule.gris, k) ? ' nb-gris' : ''}`}>,</span> : null}
    </td>
  );
}

/** Texte lisible d'une ligne pour les lecteurs d'écran (« 1 2 5 virgule 7 »). */
export function lireLigne(cellules, k) {
  return cellules
    .map((cel) => {
      const c = cel.c !== '' && visible(cel.etape, k) ? cel.c : '';
      const v = cel.virgule && visible(cel.virgule.etape, k) ? ',' : '';
      return c + v;
    })
    .join('')
    .trim();
}

/** Boutons du pas à pas : étape suivante, tout afficher, recommencer. */
export function BoutonsPasAPas({ k, total, setK }) {
  return (
    <div className="nb-boutons">
      <button type="button" className="btn-sym btn-sym-primary btn-sym-sm" onClick={() => setK(Math.min(total, k + 1))} disabled={k >= total}>
        Étape suivante
      </button>
      <button type="button" className="btn-sym btn-sym-ghost btn-sym-sm" onClick={() => setK(total)} disabled={k >= total}>
        Tout afficher
      </button>
      <button type="button" className="btn-sym btn-sym-ghost btn-sym-sm" onClick={() => setK(0)} disabled={k === 0}>
        Recommencer
      </button>
      <span className="nb-compteur" aria-hidden="true">
        Étape {k} sur {total}
      </span>
    </div>
  );
}
