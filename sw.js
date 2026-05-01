
                const CACHE_NAME = 'monster-v1777595492722';
                const ASSETS = ["./","./index.html","./manifest.json","./icon.png","./offline.html"];
                
                self.addEventListener('install', e => {
                    self.skipWaiting();
                    e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)));
                });

                self.addEventListener('activate', e => {
                    e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))));
                    self.clients.claim();
                });

                self.addEventListener('fetch', e => {
                    const url = new URL(e.request.url);
                    // Network-First for HTML
                    if (e.request.mode === 'navigate') {
                        e.respondWith(fetch(e.request).catch(() => caches.match('./offline.html')));
                        return;
                    }
                    // Cache-First for CSS/JS/Images
                    e.respondWith(caches.match(e.request).then(res => res || fetch(e.request)));
                });