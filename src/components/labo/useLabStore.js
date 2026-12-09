'use client';

// Cahier de laboratoire de l'élève, conservé sur l'appareil (localStorage).
// Fonctionne sans compte et sans connexion : c'est la condition pour que chaque
// élève puisse expérimenter, même avec un téléphone partagé ou sans forfait.

import { useCallback, useSyncExternalStore } from 'react';
import { rollover, schoolYearOf } from '@/modules/experiments';

const KEY = 'symlab-labo-v1';
const EMPTY = Object.freeze({ profile: { name: '', classe: '' }, inv: {}, free: {} });

let cache = null;
const listeners = new Set();

// Prénom et classe donnés à l'ancienne fenêtre d'accueil du site (retirée en décembre 2026),
// s'ils sont encore sur l'appareil : repris par défaut dans le cahier de labo.
const SITE_LEVELS = { '6eme': '6e', '5eme': '5e', '4eme': '4e', '3eme': '3e', '2nde': '2nde', '1ere': '1ère', tle: 'Tle' };

function siteProfile() {
  try {
    const u = JSON.parse(window.localStorage.getItem('symlab_user_data') || 'null');
    if (!u || typeof u !== 'object') return {};
    const name = [u.prenom, u.nom].filter((x) => typeof x === 'string' && x.trim()).join(' ').trim();
    return { name: name.slice(0, 60), classe: SITE_LEVELS[u.niveau] || '' };
  } catch {
    return {};
  }
}

function read() {
  if (cache) return cache;
  if (typeof window === 'undefined') return EMPTY;
  let base = EMPTY;
  try {
    const parsed = JSON.parse(window.localStorage.getItem(KEY) || 'null');
    if (parsed && typeof parsed === 'object') {
      base = { ...EMPTY, ...parsed, profile: { ...EMPTY.profile, ...(parsed.profile || {}) } };
    }
  } catch {
    base = EMPTY;
  }
  const site = siteProfile();
  const withProfile = {
    ...base,
    profile: { name: base.profile.name || site.name || '', classe: base.profile.classe || site.classe || '' },
  };
  // Nouvelle année scolaire : les travaux de l'année écoulée sont rangés (jamais effacés).
  cache = rollover(withProfile, Date.now());
  if (cache !== withProfile) save(cache);
  return cache;
}

function save(next) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Mémoire pleine ou navigation privée : on garde l'état en mémoire pour la séance.
  }
}

function write(next) {
  cache = next;
  save(next);
  listeners.forEach((l) => l());
}

function subscribe(listener) {
  listeners.add(listener);
  const onStorage = (e) => {
    if (e.key === KEY) {
      cache = null;
      listener();
    }
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

const getServerSnapshot = () => EMPTY;

/** Renvoie [store, update] ; update(fn) reçoit l'état courant et renvoie le nouvel état. */
export function useLabStore() {
  const store = useSyncExternalStore(subscribe, read, getServerSnapshot);
  const update = useCallback((fn) => write(fn(read())), []);
  return [store, update];
}

/** Vrai une fois le cahier lu sur l'appareil (évite d'afficher un état vide trompeur). */
export function useHydrated() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

export const newId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;

/** État d'une investigation guidée ; `version` est la version du protocole notée quand l'élève commence. */
export function useInvestigation(id, version) {
  const [store, update] = useLabStore();
  const inv = store.inv[id] || null;

  const setInv = useCallback(
    (patch) => {
      update((s) => {
        const prev = s.inv[id] || { createdAt: Date.now(), year: schoolYearOf(Date.now()), step: 0, mode: 'virtual', rows: [], ...(version ? { version } : {}) };
        const next = typeof patch === 'function' ? patch(prev) : { ...prev, ...patch };
        return { ...s, inv: { ...s.inv, [id]: { ...next, updatedAt: Date.now() } } };
      });
    },
    [id, update, version]
  );

  const reset = useCallback(() => {
    update((s) => {
      const nextInv = { ...s.inv };
      delete nextInv[id];
      return { ...s, inv: nextInv };
    });
  }, [id, update]);

  return { inv, setInv, reset, profile: store.profile };
}

export function useProfile() {
  const [store, update] = useLabStore();
  const setProfile = useCallback(
    (patch) => update((s) => ({ ...s, profile: { ...s.profile, ...patch } })),
    [update]
  );
  return [store.profile, setProfile];
}
