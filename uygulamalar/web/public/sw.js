/*
 * MaviSudoku service worker
 * - Sayfalar: önce ağ; olmazsa önbellekteki kopya; o da yoksa çevrimdışı sayfası
 * - /_next/static, yazı tipleri, simgeler: önbellekten (dosya adları sürümlü)
 * - API istekleri asla önbelleğe alınmaz (skor, oturum, sıralama hep canlı)
 * Oyun sayfaları kurulumda önbelleğe alınır; internet yokken oyun bulmacayı cihazda üretir.
 */
const SURUM = 'ms-v3';
const SAYFALAR = ['/', '/cevrimdisi', '/oyna/mini4', '/oyna/mini6', '/oyna/kolay', '/oyna/orta', '/oyna/zor', '/oyna/uzman', '/oyna/usta', '/oyna/ekstrem'];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(SURUM);
    // Biri başarısız olsa da diğerleri önbelleğe girsin
    const dosyalar = new Set();
    await Promise.all(SAYFALAR.map(async (u) => {
      try {
        const r = await fetch(u, { credentials: 'same-origin' });
        if (!r.ok) return;
        // Sayfanın kullandığı JS/CSS/yazı tipi dosyalarını da al: yoksa çevrimdışında sayfa çalışmaz
        const html = await r.clone().text();
        for (const m of html.matchAll(/\/_next\/static\/[^"'\s)\\]+/g)) dosyalar.add(m[0]);
        await c.put(u, r);
      } catch { /* sonra */ }
    }));
    await Promise.all([...dosyalar].map(async (u) => {
      try { if (!(await c.match(u))) { const r = await fetch(u); if (r.ok) await c.put(u, r); } } catch { /* yok say */ }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== SURUM) await caches.delete(k);
    await self.clients.claim();
  })());
});

const statikMi = (u) => u.pathname.startsWith('/_next/static/') || u.pathname.startsWith('/yazitipi/') || u.pathname.startsWith('/simge/');

self.addEventListener('fetch', (e) => {
  const istek = e.request;
  if (istek.method !== 'GET') return;
  const u = new URL(istek.url);
  if (u.origin !== self.location.origin || u.pathname.startsWith('/api/')) return;

  if (statikMi(u)) {
    e.respondWith((async () => {
      const c = await caches.open(SURUM);
      const var_ = await c.match(istek);
      if (var_) return var_;
      const r = await fetch(istek);
      if (r.ok) c.put(istek, r.clone());
      return r;
    })());
    return;
  }

  if (istek.mode === 'navigate') {
    e.respondWith((async () => {
      const c = await caches.open(SURUM);
      try {
        const r = await fetch(istek);
        // Yalnızca sorgusuz sayfaların taze kopyasını sakla
        if (r.ok && !u.search) c.put(u.pathname, r.clone());
        return r;
      } catch {
        return (await c.match(u.pathname)) || (await c.match('/cevrimdisi')) || Response.error();
      }
    })());
  }
});

// Davet bildirimleri: sunucu içeriksiz "dürtme" gönderir, metin buradan çekilir
self.addEventListener('push', (e) => {
  e.waitUntil((async () => {
    let b = null;
    try { const r = await fetch('/api/bildirim', { credentials: 'same-origin', cache: 'no-store' }); if (r.ok) b = await r.json(); } catch { /* çevrimdışı */ }
    const baslik = b?.baslik ?? 'MaviSudoku';
    await self.registration.showNotification(baslik, {
      body: b?.govde ?? 'Seni bekleyen bir davet olabilir.',
      icon: '/simge/simge-192.png', badge: '/simge/simge-192.png', tag: b?.etiket ?? 'mavisudoku', renotify: true,
      data: { adres: b?.adres ?? '/arkadas' },
    });
  })());
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const adres = new URL(e.notification.data?.adres ?? '/arkadas', self.location.origin).href;
  e.waitUntil((async () => {
    const pencereler = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const p of pencereler) { if (p.url.startsWith(self.location.origin)) { await p.navigate(adres).catch(() => null); return p.focus(); } }
    return self.clients.openWindow(adres);
  })());
});
