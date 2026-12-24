// 這個網址搬到 /expo/ 了。以前開過的裝置：把已下載的發音檔搬過去、刪掉舊檔、解除自己，再帶到新位置
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  const old = self.location.origin + '/medica2026/', to = self.location.origin + '/expo/medica2026/';
  for (const n of await caches.keys()) { const c = await caches.open(n);
    for (const q of await c.keys()) if (q.url.startsWith(old)) { const f = q.url.split('/').pop();
      if (n === 'medica26' && /\.bin$/.test(f)) { const r = await c.match(q); if (r) await c.put(to + f, r); }
      await c.delete(q); } }
  await self.clients.claim();
  const w = await self.clients.matchAll({type: 'window'});
  await self.registration.unregister();
  for (const x of w) if (x.url.startsWith(old)) x.navigate(x.url.includes('/booth3d') ? to + 'booth3d/' : to).catch(() => {});
})()));
