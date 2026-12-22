// Service worker : met l'appli en cache pour qu'elle s'ouvre même hors ligne.
// Pensez à changer VERSION à chaque mise à jour pour forcer le rafraîchissement.
const VERSION = 'v13';
const CACHE = `mon-espace-${VERSION}`;
const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/style.css',
  './js/app.js',
  './js/store.js',
  './js/modules.js',
  './js/notifs.js',
  './js/pages/aujourdhui.js',
  './js/pages/bientot.js',
  './js/pages/calendrier.js',
  './js/pages/actu.js',
  './js/actu-data.js',
  './data/actu.json',
  './data/langues.json',
  './data/langues-semaine.json',
  './js/langues-data.js',
  './js/pages/langues.js',
  './js/pages/stage.js',
  './js/stage-script.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Réseau d'abord (pour avoir la dernière version), cache si hors ligne.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    // no-cache : redemande toujours la version à jour au serveur (GitHub garde sinon 10 min en mémoire)
    fetch(new URL(e.request.url).origin === location.origin ? new Request(e.request, { cache: 'no-cache' }) : e.request)
      .then((res) => {
        const copy = res.clone();
        if (new URL(e.request.url).origin === location.origin) {
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request).then((r) => r || caches.match('./index.html')))
  );
});

// Notifications envoyées par .github/workflows/notifs.yml.
// L'iPhone retire l'autorisation si un message reçu n'affiche rien : on affiche toujours quelque chose.
self.addEventListener('push', (e) => {
  let m = {};
  try { m = e.data.json(); } catch {}
  e.waitUntil(self.registration.showNotification(m.titre || 'Mon Espace', {
    body: m.texte || "Ton espace t'attend.",
    icon: 'icons/icon-192.png',
    data: { page: m.page || '#/aujourdhui' }
  }));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const { page } = e.notification.data;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((ouvertes) => {
    if (!ouvertes.length) return self.clients.openWindow(new URL(page, self.registration.scope).href);
    ouvertes[0].postMessage({ page });
    return ouvertes[0].focus();
  }));
});
