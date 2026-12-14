/* Service worker: stores the whole game on the device so it works offline.
   After changing any file, bump VERSION so phones download the update. */
const VERSION = 'sq-v3';
const FILES = [
  './', 'index.html', 'manifest.js', 'manifest.webmanifest',
  'css/style.css', 'css/arcane.css',
  'fonts/PressStart2P-latin.woff2', 'fonts/PressStart2P-latin-ext.woff2', 'fonts/VT323-latin.woff2', 'fonts/VT323-latin-ext.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png',
  'js/core/sq.js', 'js/core/util.js', 'js/core/store.js', 'js/core/audio.js', 'js/core/fx.js', 'js/core/ui.js',
  'js/core/grammar.js', 'js/core/quiz.js', 'js/core/achievements.js', 'js/core/app.js',
  'js/modes/daily.js', 'js/modes/vocab.js', 'js/modes/tenses.js', 'js/modes/cases.js', 'js/modes/decliner.js', 'js/modes/phrases.js', 'js/modes/grammar.js',
  'data/vocab/a1.js', 'data/vocab/a2.js', 'data/vocab/b1_b2.js', 'data/verbs.js', 'data/nouns.js',
  'data/case_templates.js', 'data/case_guide.js', 'data/lexicon/nouns_lex.js', 'data/phrases.js', 'data/grammar_notes.js', 'data/tips.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Serve from the cache (works offline); refresh the cached copy in the background when online
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(VERSION).then(async cache => {
    const hit = await cache.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(res => { if (res.ok) cache.put(e.request, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  }));
});
