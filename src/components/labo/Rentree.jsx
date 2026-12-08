'use client';

import { GraduationCap } from 'lucide-react';
import { AFTER_BAC, confirmPromotion, nextClasse } from '@/modules/experiments';
import { useLabStore } from './useLabStore';

/** Bandeau de rentrée : l'année écoulée est rangée dans le cahier, l'élève confirme sa classe. */
export default function RentreeBanner() {
  const [store, update] = useLabStore();
  const p = store.promotion;
  if (!p) return null;
  const next = nextClasse(p.from);
  const choose = (classe) => update((s) => confirmPromotion(s, classe));

  return (
    <section className="labo-card labo-rentree" aria-labelledby="rentree-titre">
      <span className="labo-rentree-ico" aria-hidden="true">
        <GraduationCap size={22} />
      </span>
      <div className="labo-stack-sm">
        <h2 id="rentree-titre" className="labo-h2">
          Bonne année scolaire {p.year} !
        </h2>
        <p>
          Tes travaux de l’an dernier sont rangés dans ton cahier de labo, rubrique « Mes années précédentes » : rien
          n’est perdu. Cette année, tu es en…
        </p>
        <div className="labo-actions">
          {next && (
            <button type="button" className="btn-sym btn-sym-primary" onClick={() => choose(next)}>
              {next === AFTER_BAC ? 'Études supérieures' : next}
            </button>
          )}
          <button type="button" className="btn-sym btn-sym-ghost" onClick={() => choose(p.from)}>
            Toujours en {p.from}
          </button>
        </div>
        <p className="labo-note">Une autre classe ? Tu peux la changer à tout moment dans ton cahier de labo.</p>
      </div>
    </section>
  );
}
