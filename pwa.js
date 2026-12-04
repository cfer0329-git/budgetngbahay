// BnB install helper: registers the service worker and makes sure the manifest is linked.
(function () {
  if (!document.querySelector('link[rel="manifest"]')) {
    var l = document.createElement('link'); l.rel = 'manifest'; l.href = '/manifest.webmanifest';
    document.head.appendChild(l);
  }
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('/sw.js').catch(function (e) { console.warn('SW failed', e); });
    });
  }
})();
