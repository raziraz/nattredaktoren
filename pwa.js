'use strict';
(async () => {
  const status = document.getElementById('pwaStatus');
  if (!('serviceWorker' in navigator) || !window.isSecureContext || location.protocol === 'file:') {
    status.textContent = 'Offline kräver localhost eller HTTPS.';
    return;
  }
  try {
    // Existing registrations work even when the server is stopped.
    let registration = await navigator.serviceWorker.getRegistration('./');
    if (!registration || registration.scope !== new URL('./', location.href).href) {
      registration = await navigator.serviceWorker.register('./sw.js');
    }
    const updateNotice = () => { status.textContent = 'Ny version redo. Spara och stäng alla appfönster.'; };
    const watch = worker => {
      if (worker) worker.addEventListener('statechange', () => {
        if (worker.state === 'installed' && registration.waiting && navigator.serviceWorker.controller) updateNotice();
      });
    };
    registration.addEventListener('updatefound', () => watch(registration.installing));
    watch(registration.installing);
    await navigator.serviceWorker.ready;
    status.textContent = 'Appen är redo offline.';
    if (registration.waiting && navigator.serviceWorker.controller) updateNotice();
    registration.update().catch(() => {}); // Offline is normal.
  } catch (error) {
    status.textContent = 'Offline inte tillgängligt. Försök igen online.';
    console.warn('PWA:', error);
  }
})();
