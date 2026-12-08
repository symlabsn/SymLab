'use client';

// Préparation du Labo d'investigation pour une utilisation sans connexion.

/** Appelle `fn` quand le service worker contrôle la page (ou tout de suite s'il n'y en a pas). */
export function whenOfflineReady(fn, fallbackMs = 8000) {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator) || process.env.NODE_ENV !== 'production') {
    fn();
    return () => {};
  }
  if (navigator.serviceWorker.controller) {
    fn();
    return () => {};
  }
  let done = false;
  const run = () => {
    if (done) return;
    done = true;
    fn();
  };
  navigator.serviceWorker.addEventListener('controllerchange', run, { once: true });
  // Service worker bloqué (navigation privée…) : on télécharge quand même.
  const t = window.setTimeout(run, fallbackMs);
  return () => {
    done = true;
    window.clearTimeout(t);
    navigator.serviceWorker.removeEventListener('controllerchange', run);
  };
}

/**
 * Demande au service worker d'enregistrer ces pages (et leurs fichiers) sur l'appareil.
 * `onDone({ pages, skipped })` est appelé quand c'est fait.
 */
export function warmOffline(urls, onDone) {
  if (typeof navigator === 'undefined' || !navigator.serviceWorker?.controller) return () => {};
  const onMessage = (e) => {
    if (e.data?.type === 'WARM_DONE') onDone?.(e.data);
  };
  navigator.serviceWorker.addEventListener('message', onMessage);
  navigator.serviceWorker.controller.postMessage({ type: 'WARM', urls });
  return () => navigator.serviceWorker.removeEventListener('message', onMessage);
}
