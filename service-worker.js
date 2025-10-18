self.addEventListener ('install', (event) => {
  console.log('[ServiceWorker] Instalando...');

  event.waitUntil (
    caches.open("contador-palavras-caracteres-cache").then((cache) => {
      console.log('[ServiceWorker] Armazenando arquivos no cache');
      return cache.addAll ([
        "/index.html",
        "/manifest.json",
        "/icon192x192.png",
        "/icon512x512.png"
      ]);
    })
  );
});



self.addEventListener('activate', (event) => {
  console.log('[ServiceWorker] Ativado');

  event.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(
        keyList.map((key) => {
          if (key !== "contador-palavras-caracteres-cache") {
            console.log('[ServiceWorker] Removendo cache antigo:', key);
            return caches.delete(key);
          }
        })
      );
    })
  );
});



self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      if (response) {
        return response;
      }

      return fetch(event.request).catch(() => {
        if (event.request.mode === 'navigate')
          return caches.match('/index.html');
      });
    })
  );
});