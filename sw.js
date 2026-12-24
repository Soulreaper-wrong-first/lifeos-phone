// Keeps the app's own files, so that it opens without internet. The build fills in the version and the file names.
const CACHE = 'lifeos-phone-51ad4fbf0411';
const FILES = ["./","./apple-touch-icon.png","./assets/fira-sans-latin-400-normal-a0AnQzuD.woff2","./assets/fira-sans-latin-600-normal-CXKlxLG9.woff2","./assets/fira-sans-latin-700-normal-CRhwpWTq.woff2","./assets/fira-sans-latin-800-normal-Cs3RH8Mk.woff2","./assets/index-C_R8pSQO.js","./assets/index-DHCfe22R.css","./assets/stix-two-text-latin-700-normal-DKp3ysJt.woff2","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./index.html","./licences.txt","./manifest.webmanifest"];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: 'reload' })))),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((all) => all.filter((name) => name.startsWith('lifeos-phone-') && name !== CACHE))
      .then((old) => Promise.all(old.map((name) => caches.delete(name))))
      .then(() => self.clients.claim()),
  );
});

// The page asks for this only as it opens, never while he types.
self.addEventListener('message', (event) => {
  if (event.data === 'now') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  // GitHub's API is another origin and never passes through here.
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  const wanted = request.mode === 'navigate' ? './index.html' : request;
  event.respondWith(caches.match(wanted, { cacheName: CACHE }).then((kept) => kept ?? fetch(request)));
});
