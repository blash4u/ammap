// 전자구역 설치(홈 화면 바로가기)를 위한 최소 서비스 워커.
// 데이터는 캐시하지 않고 항상 네트워크에서 불러옵니다.
self.addEventListener('install', (e) => { self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', (e) => {
  e.respondWith(fetch(e.request));
});
