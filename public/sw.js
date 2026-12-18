/* SymLab · service worker
 *
 * Rend SymLab utilisable sans connexion, sur un téléphone ou un ordinateur partagé :
 * - les fichiers de l'application (/_next/static, noms hachés) sont gardés et servis
 *   depuis l'appareil ;
 * - les pages sont demandées au réseau d'abord (contenu toujours frais) et, si la
 *   connexion manque ou traîne, servies depuis la dernière version enregistrée ;
 * - les pages du Labo d'investigation sont enregistrées à l'avance, pour que l'élève
 *   puisse expérimenter même s'il ne les a jamais ouvertes en ligne.
 * Les mesures de l'élève, elles, restent dans le localStorage de son navigateur.
 */

const VERSION = 'v1';
const PAGES = `symlab-pages-${VERSION}`;
const ASSETS = 'symlab-assets'; // noms hachés : utiles d'une version à l'autre
const RUNTIME = `symlab-runtime-${VERSION}`; // images, polices, KaTeX
const MODELES = 'symlab-modeles'; // animaux sculptés du labo (public/modeles), quelques centaines de Ko
const CORE = ['/', '/labo', '/labo/cahier', '/labo/libre'];
const MAX_ASSETS = 400;
const MAX_RUNTIME = 80;
const MAX_RUNTIME_BYTES = 700 * 1024;
const NAV_TIMEOUT = 4000;
const FRESH_MS = 12 * 60 * 60 * 1000;

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(warm(CORE, true).catch(() => {}));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keep = [PAGES, ASSETS, RUNTIME, MODELES];
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k.startsWith('symlab-') && !keep.includes(k)).map((k) => caches.delete(k)));
      await self.clients.claim();
    })()
  );
});

// Une page demande d'enregistrer d'autres pages (ex. l'accueil du labo, toutes les investigations).
self.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || data.type !== 'WARM' || !Array.isArray(data.urls)) return;
  const urls = data.urls.filter((u) => typeof u === 'string' && u.startsWith('/') && !u.startsWith('//')).slice(0, 40);
  event.waitUntil(
    warm(urls, false)
      .catch(() => ({ pages: 0, skipped: false }))
      .then((result) => {
        if (event.source && event.source.postMessage) event.source.postMessage({ type: 'WARM_DONE', ...result });
      })
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  const url = new URL(req.url);

  if (url.origin === self.location.origin) {
    if (url.pathname.startsWith('/_next/static/')) {
      event.respondWith(cacheFirst(req));
      return;
    }
    if (req.mode === 'navigate') {
      event.respondWith(navigate(event));
      return;
    }
    // Navigation interne de Next.js : laissée au réseau. Hors connexion, Next.js
    // recharge alors la page, qui est servie depuis l'appareil.
    if (req.headers.get('RSC') === '1' || url.searchParams.has('_rsc')) return;
    if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/_vercel/')) return;
    if (url.pathname.startsWith('/modeles/')) {
      event.respondWith(modele(event, req));
      return;
    }
    if (
      req.destination === 'image' ||
      req.destination === 'font' ||
      url.pathname.startsWith('/icons/') ||
      url.pathname === '/manifest.webmanifest' ||
      url.pathname === '/favicon.ico'
    ) {
      event.respondWith(staleWhileRevalidate(event, req));
    }
    return;
  }

  // Formules mathématiques (KaTeX) chargées depuis jsDelivr.
  if (url.hostname === 'cdn.jsdelivr.net') event.respondWith(staleWhileRevalidate(event, req));
});

/* ---------- Stratégies ---------- */

async function cacheFirst(req) {
  const cache = await caches.open(ASSETS);
  const hit = await cache.match(req, { ignoreVary: true });
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok && (res.type === 'basic' || res.type === 'cors')) {
    await cache.put(req, res.clone());
    trim(ASSETS, MAX_ASSETS);
  }
  return res;
}

// La requête réseau part tout de suite (et l'événement reste vivant jusqu'à sa fin) ;
// la copie enregistrée est servie si elle existe, puis remplacée par la nouvelle.
function staleWhileRevalidate(event, req) {
  const network = fetch(req).then(async (res) => {
    const size = Number(res.headers.get('content-length') || 0);
    if (res.ok && (res.type === 'basic' || res.type === 'cors') && size <= MAX_RUNTIME_BYTES) {
      const cache = await caches.open(RUNTIME);
      await cache.put(req, res.clone());
      trim(RUNTIME, MAX_RUNTIME);
    }
    return res;
  });
  event.waitUntil(network.catch(() => {}));
  return (async () => {
    const cache = await caches.open(RUNTIME);
    const hit = await cache.match(req, { ignoreVary: true });
    return hit || network;
  })();
}

// Modèle 3D : la copie enregistrée sert tout de suite (hors connexion aussi) et la version du
// serveur la remplace en arrière-plan.
function modele(event, req) {
  const network = fetch(req).then(async (res) => {
    if (res.ok && res.type === 'basic') await (await caches.open(MODELES)).put(req, res.clone());
    return res;
  });
  event.waitUntil(network.catch(() => {}));
  return (async () => {
    const hit = await (await caches.open(MODELES)).match(req);
    return hit || network;
  })();
}

function navigate(event) {
  const req = event.request;
  // Une page = un chemin : /labo/libre?id=… est la même page que /labo/libre.
  const key = new URL(req.url).pathname;
  const network = fetch(req).then(async (res) => {
    if (isHtml(res)) {
      const cache = await caches.open(PAGES);
      await cache.put(key, stamp(res, await res.clone().text()));
    }
    return res;
  });
  event.waitUntil(network.catch(() => {}));

  return (async () => {
    const cache = await caches.open(PAGES);
    const cached = await cache.match(key, { ignoreVary: true });
    if (!cached) {
      try {
        return await network;
      } catch {
        return offlinePage();
      }
    }
    try {
      return await Promise.race([
        network,
        new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), NAV_TIMEOUT)),
      ]);
    } catch {
      return cached;
    }
  })();
}

/* ---------- Enregistrement à l'avance ---------- */

async function warm(urls, force) {
  const connection = self.navigator && self.navigator.connection;
  if (!force && connection && connection.saveData) return { pages: 0, skipped: true };
  const pages = await caches.open(PAGES);
  const queue = [...new Set(urls)];
  const assets = new Set();
  let count = 0;
  // Une page après l'autre, pour ne pas saturer une petite connexion.
  for (let i = 0; i < queue.length; i += 1) {
    const url = queue[i];
    try {
      const hit = await pages.match(url, { ignoreVary: true });
      const at = hit ? Number(hit.headers.get('sw-fetched-at') || 0) : 0;
      if (hit && !force && Date.now() - at < FRESH_MS) {
        count += 1;
        continue;
      }
      const res = await fetch(url, { credentials: 'same-origin' });
      if (!isHtml(res)) continue;
      const html = await res.text();
      await pages.put(url, stamp(res, html));
      count += 1;
      staticUrls(html).forEach((a) => assets.add(a));
      // L'accueil du labo donne la liste des investigations à enregistrer aussi.
      if (url === '/labo') {
        for (const m of html.matchAll(/href="(\/labo\/[a-z0-9-]+)"/g)) if (!queue.includes(m[1])) queue.push(m[1]);
      }
    } catch {
      // Page indisponible pour l'instant : elle sera enregistrée à la prochaine visite.
    }
  }
  const cache = await caches.open(ASSETS);
  for (const a of assets) {
    try {
      if (await cache.match(a, { ignoreVary: true })) continue;
      const res = await fetch(a);
      if (res.ok) await cache.put(a, res);
    } catch {
      // Fichier indisponible : il sera mis en cache quand la page le demandera.
    }
  }
  await trim(ASSETS, MAX_ASSETS);
  return { pages: count, skipped: false };
}

/* ---------- Outils ---------- */

function isHtml(res) {
  return res && res.ok && res.type === 'basic' && (res.headers.get('content-type') || '').includes('text/html');
}

/** Copie d'une réponse HTML, datée, sans en-têtes qui gêneraient sa relecture hors ligne. */
function stamp(res, body) {
  const headers = new Headers(res.headers);
  ['content-encoding', 'content-length', 'vary', 'set-cookie'].forEach((h) => headers.delete(h));
  headers.set('sw-fetched-at', String(Date.now()));
  return new Response(body, { status: res.status, statusText: res.statusText, headers });
}

/** Fichiers de l'application cités par une page (scripts, styles, polices). */
function staticUrls(html) {
  const found = new Set();
  for (const m of html.matchAll(/(?:\/_next\/)?(static\/(?:chunks|css|media)\/[^"'\\\s<>)]+)/g)) {
    found.add(`/_next/${m[1]}`);
  }
  return [...found];
}

async function trim(name, max) {
  const cache = await caches.open(name);
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - max; i += 1) await cache.delete(keys[i]);
}

function offlinePage() {
  const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>Hors connexion · SymLab</title>
<style>
body{margin:0;min-height:100vh;display:grid;place-items:center;background:#F1F6F6;color:#0F2A33;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;line-height:1.5}
main{max-width:440px;margin:24px;padding:28px 24px;background:#fff;border:1px solid #CFDEDF;border-radius:18px}
h1{font-size:1.35rem;margin:0 0 8px}p{margin:0 0 14px;color:#526D75}
a{display:block;margin-top:10px;padding:12px 16px;border-radius:12px;background:#0E7C86;color:#fff;font-weight:700;text-decoration:none;text-align:center}
a.ghost{background:#D4EBEC;color:#0F2A33}
</style></head><body><main>
<h1>Tu es hors connexion</h1>
<p>Cette page n’est pas encore enregistrée sur ton appareil. Le Labo d’investigation et ton cahier de labo, eux, fonctionnent sans connexion.</p>
<a href="/labo">Ouvrir le Labo d’investigation</a>
<a class="ghost" href="/labo/cahier">Mon cahier de labo</a>
</main></body></html>`;
  return new Response(html, { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
