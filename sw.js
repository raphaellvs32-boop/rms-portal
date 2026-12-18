/* Portal RMS · service worker de SUSPENSÃO (temporário).
   Substitui o sw.js do app enquanto o site está fora do ar (por orientação da área).
   Ele apaga todo o cache guardado, assume o controle, recarrega as telas abertas
   e se desinstala — assim quem tinha o app instalado também cai na página de suspensão.
   Para religar o portal: restaurar sw.portal.js por cima deste arquivo. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    try { const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); } catch {}
    await self.clients.claim();
    try { const ws = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
      ws.forEach(w => { try { w.navigate ? w.navigate(w.url) : null; } catch {} }); } catch {}
    try { await self.registration.unregister(); } catch {}
  })());
});
/* sem handler de fetch: tudo vai para a rede, que agora serve a página de suspensão */
