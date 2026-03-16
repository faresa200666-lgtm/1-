// Service Worker for PWA
const CACHE_NAME = 'dog-care-v1';
const urlsToCache = [
  '/',
  '/a.html',
  '/styles.css',
  '/dark-mode.js',
  '/manifest.json',
  '/cheerful dog.jpg',
  '/Customized package.jpg',
  '/Dog food.jpg',
  '/Dog grooming.jpg',
  '/Dog transportation.jpg',
  '/Dog walking.jpg',
  '/Veterinary care.jpg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});