// Basic service worker: cache shell and enable offline form queue (illustrative)
self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  self.clients.claim();
});

// Placeholder for background sync
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-reports') {
    event.waitUntil(handleQueuedReports());
  }
});

async function handleQueuedReports(){
  // TODO: Read queued reports from IndexedDB and POST when online
}
