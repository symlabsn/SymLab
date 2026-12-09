'use client';
// « Ma classe » : gardée sur l'appareil (même valeur que le cahier de labo). Le menu,
// la bibliothèque et les suggestions s'y adaptent ; aucun compte n'est créé.
import Link from 'next/link';
import { GraduationCap } from 'lucide-react';
import { useHydrated, useLabStore } from '@/components/labo/useLabStore';
import { LEVEL_CYCLE, levelFromClasse } from '@/modules/academic';

export const CLASSES = ['6e', '5e', '4e', '3e', '2nde S', '1ère S1', '1ère S2', 'Tle S1', 'Tle S2'];

export default function ChoixClasse() {
  const [store, update] = useLabStore();
  const pret = useHydrated();
  const classe = store.profile?.classe || '';
  const niveau = levelFromClasse(classe);
  const choisir = (valeur) => update((s) => ({ ...s, profile: { ...s.profile, classe: valeur } }));

  return (
    <section className="rub-section" aria-labelledby="esp-classe">
      <h2 id="esp-classe">Ma classe</h2>
      <article className="rub-carte">
        <div className="rub-carte-tete">
          <span className="rub-ico">
            <GraduationCap size={22} aria-hidden="true" />
          </span>
        </div>
        <label htmlFor="esp-classe-choix" className="font-bold">
          Je suis en
        </label>
        <select
          id="esp-classe-choix"
          className="input-sym"
          value={pret && CLASSES.includes(classe) ? classe : pret && classe ? '__autre' : ''}
          onChange={(e) => e.target.value !== '__autre' && choisir(e.target.value)}
          disabled={!pret}
        >
          <option value="">Pas de classe choisie</option>
          {CLASSES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
          {pret && classe && !CLASSES.includes(classe) ? <option value="__autre">{classe} (saisie dans le cahier de labo)</option> : null}
        </select>
        <p className="text-sm" style={{ color: 'var(--muted)' }}>
          Le menu s’adapte à ta classe : l’atelier Python, par exemple, est proposé à partir de la Seconde. Ce choix reste
          sur cet appareil.
        </p>
        {niveau ? (
          <Link
            href={`/bibliotheque?cycle=${LEVEL_CYCLE[niveau] === 'college' ? 'college' : 'lycee'}`}
            className="btn-sym btn-sym-primary btn-sym-sm justify-self-start"
          >
            Mes cours de {classe}
          </Link>
        ) : null}
      </article>
    </section>
  );
}
