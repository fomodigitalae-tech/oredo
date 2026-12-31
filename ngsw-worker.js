var CACHE_VERSION = 1;
var CURRENT_CACHES = {dynamic: 'dynamic-v' + CACHE_VERSION, static: 'static-v' + CACHE_VERSION};
self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open(CURRENT_CACHES.static)
      .then(function(cache) {
        return cache.addAll(['/']);
      })
  );
});
self.addEventListener('activate', function(event) {
  var expectedCacheNames = Object.keys(CURRENT_CACHES).map(function(key) { return CURRENT_CACHES[key]; });
  event.waitUntil(
    caches.keys().then(function(cacheNames) {
      return Promise.all(
        cacheNames.map(function(cacheName) {
          if (expectedCacheNames.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
self.addEventListener('fetch', function(event) {
  event.respondWith(
    caches.match(event.request).then(function(response) {
      return response || fetch(event.request);
    })
  );
});
