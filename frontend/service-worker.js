// frontend/service-worker.js
const CACHE_NAME = 'streak-shell-v1'
const ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/src/main.jsx',
  '/src/styles.css',
  '/icons/icon-192.png',
  '/icons/icon-512.png'
]

// Install - cache app shell
self.addEventListener('install', (ev) => {
  ev.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  )
})

// Activate - cleanup old caches
self.addEventListener('activate', (ev) => {
  ev.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
    )).then(() => self.clients.claim())
  )
})

// Fetch - try cache first, then network, fallback to cache
self.addEventListener('fetch', (ev) => {
  if (ev.request.method !== 'GET') return
  ev.respondWith(
    caches.match(ev.request).then(cached => cached || fetch(ev.request).then(resp => {
      // optionally cache new requests (skipped for API calls)
      return resp
    })).catch(() => caches.match('/index.html'))
  )
})
