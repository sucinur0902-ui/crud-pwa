const CACHE_NAME = 'crud-pwa-v1';

const urlsToCache = [
    '/',
    '/index.html',
    '/style.css',
    '/app.js'
];

self.addEventListener('install', event => {

    event.waitUntil(

        caches.open(CACHE_NAME)
            .then(cache => {
                return cache.addAll(urlsToCache);
            })

    );

});

self.addEventListener('fetch', event => {

    event.respondWith(

        caches.match(event.request)
            .then(response => {

                return response || fetch(event.request);

            })

    );

});

self.addEventListener('push', event => {

    const options = {
        body: 'Ada tugas baru nih!',
        icon: 'icon.png'
    };

    event.waitUntil(

        self.registration.showNotification(
            'CRUD PWA Notification',
            options
        )

    );

});