const CACHE_NAME = 'kiddos-books-v6';

// Strip the `redirected` flag (Cloudflare Pages 308-redirects .html URLs,
// and Chrome rejects serving `redirected: true` responses from a Service Worker)
async function cleanResponse(resp) {
  if (!resp || !resp.redirected) return resp;
  const body = await resp.arrayBuffer();
  const headers = new Headers(resp.headers);
  return new Response(body, {
    status: resp.status,
    statusText: resp.statusText,
    headers
  });
}

// Core shell cached automatically on SW install
const CORE_SHELL = [
  './',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './images/cover.jpg',
  './brooklyn-paris/images/cover.jpg',
  './grosse-pointe/images/cover.jpg'
];

// Complete list of all 3 books (HTML, watercolor illustrations, neural MP3 narrations)
const ALL_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './caroline-pizza-quest.html',
  './brooklyn-paris/',
  './brooklyn-paris/index.html',
  './grosse-pointe/',
  './grosse-pointe/index.html',
  './puzzles/',
  './puzzles/index.html',
  './puzzles/games-ch1-logic.js',
  './puzzles/games-ch2-literacy.js',
  './puzzles/games-ch3-math.js',
  './puzzles/games-ch4-spatial.js',
  './puzzles/games-ch5-motor.js',
  './puzzles/games-ch6-social.js',
  './puzzles/games-ch7-create.js',
  './puzzles/images/spot-park-a.jpg',
  './puzzles/images/spot-park-b.jpg',
  './puzzles/images/spot-space-a.jpg',
  './puzzles/images/spot-space-b.jpg',
  './puzzles/images/spot-dino-a.jpg',
  './puzzles/images/spot-dino-b.jpg',
  './puzzles/images/spot-mermaid-a.jpg',
  './puzzles/images/spot-mermaid-b.jpg',
  './images/cover.jpg',
  './images/p1.jpg',
  './images/p2.jpg',
  './images/p3.jpg',
  './images/p4.jpg',
  './images/p5.jpg',
  './images/p6.jpg',
  './images/p7.jpg',
  './images/p8.jpg',
  './images/p9.jpg',
  './images/p10.jpg',
  './images/p11.jpg',
  './images/p12.jpg',
  './images/p13.jpg',
  './audio/cover.mp3',
  './audio/p1.mp3',
  './audio/p2.mp3',
  './audio/p3.mp3',
  './audio/p4.mp3',
  './audio/p5.mp3',
  './audio/p6.mp3',
  './audio/p7.mp3',
  './audio/p8.mp3',
  './audio/p9.mp3',
  './audio/p10.mp3',
  './audio/p11.mp3',
  './audio/p12.mp3',
  './audio/p13.mp3',
  './audio/sound_a.mp3',
  './audio/sound_m.mp3',
  './audio/sound_n.mp3',
  './audio/sound_p.mp3',
  './audio/sound_s.mp3',
  './audio/sound_u.mp3',
  './audio/pz_letter.mp3',
  './audio/pz_rhyme1.mp3',
  './audio/pz_rhyme2.mp3',
  './audio/pz_math.mp3',
  './audio/pz_word1.mp3',
  './audio/pz_word2.mp3',
  './audio/pz_pattern.mp3',
  './brooklyn-paris/images/cover.jpg',
  './brooklyn-paris/images/p1.jpg',
  './brooklyn-paris/images/p2.jpg',
  './brooklyn-paris/images/p3.jpg',
  './brooklyn-paris/images/p4.jpg',
  './brooklyn-paris/images/p5.jpg',
  './brooklyn-paris/images/p6.jpg',
  './brooklyn-paris/images/p7.jpg',
  './brooklyn-paris/images/p8.jpg',
  './brooklyn-paris/images/p9.jpg',
  './brooklyn-paris/images/p10.jpg',
  './brooklyn-paris/images/p11.jpg',
  './brooklyn-paris/images/p12.jpg',
  './brooklyn-paris/images/p13.jpg',
  './brooklyn-paris/audio/cover.mp3',
  './brooklyn-paris/audio/p1.mp3',
  './brooklyn-paris/audio/p2.mp3',
  './brooklyn-paris/audio/p3.mp3',
  './brooklyn-paris/audio/p4.mp3',
  './brooklyn-paris/audio/p5.mp3',
  './brooklyn-paris/audio/p6.mp3',
  './brooklyn-paris/audio/p7.mp3',
  './brooklyn-paris/audio/p8.mp3',
  './brooklyn-paris/audio/p9.mp3',
  './brooklyn-paris/audio/p10.mp3',
  './brooklyn-paris/audio/p11.mp3',
  './brooklyn-paris/audio/p12.mp3',
  './brooklyn-paris/audio/p13.mp3',
  './brooklyn-paris/audio/sound_a.mp3',
  './brooklyn-paris/audio/sound_b.mp3',
  './brooklyn-paris/audio/sound_c.mp3',
  './brooklyn-paris/audio/sound_l.mp3',
  './brooklyn-paris/audio/sound_o.mp3',
  './brooklyn-paris/audio/sound_s.mp3',
  './brooklyn-paris/audio/pz_letter.mp3',
  './brooklyn-paris/audio/pz_rhyme1.mp3',
  './brooklyn-paris/audio/pz_rhyme2.mp3',
  './brooklyn-paris/audio/pz_math.mp3',
  './brooklyn-paris/audio/pz_word1.mp3',
  './brooklyn-paris/audio/pz_word2.mp3',
  './brooklyn-paris/audio/pz_pattern.mp3',
  './grosse-pointe/images/cover.jpg',
  './grosse-pointe/images/p1.jpg',
  './grosse-pointe/images/p2.jpg',
  './grosse-pointe/images/p3.jpg',
  './grosse-pointe/images/p4.jpg',
  './grosse-pointe/images/p5.jpg',
  './grosse-pointe/images/p6.jpg',
  './grosse-pointe/images/p7.jpg',
  './grosse-pointe/images/p8.jpg',
  './grosse-pointe/images/p9.jpg',
  './grosse-pointe/images/p10.jpg',
  './grosse-pointe/images/p11.jpg',
  './grosse-pointe/images/p12a.jpg',
  './grosse-pointe/images/p12b.jpg',
  './grosse-pointe/images/p13.jpg',
  './grosse-pointe/audio/cover.mp3',
  './grosse-pointe/audio/p1.mp3',
  './grosse-pointe/audio/p2.mp3',
  './grosse-pointe/audio/p3.mp3',
  './grosse-pointe/audio/p4.mp3',
  './grosse-pointe/audio/p5.mp3',
  './grosse-pointe/audio/p6.mp3',
  './grosse-pointe/audio/p7.mp3',
  './grosse-pointe/audio/p8.mp3',
  './grosse-pointe/audio/p9.mp3',
  './grosse-pointe/audio/p10.mp3',
  './grosse-pointe/audio/p11.mp3',
  './grosse-pointe/audio/p12.mp3',
  './grosse-pointe/audio/p13.mp3',
  './grosse-pointe/audio/sound_d.mp3',
  './grosse-pointe/audio/sound_f.mp3',
  './grosse-pointe/audio/sound_g.mp3',
  './grosse-pointe/audio/sound_m.mp3',
  './grosse-pointe/audio/sound_o.mp3',
  './grosse-pointe/audio/sound_r.mp3',
  './grosse-pointe/audio/sound_u.mp3',
  './grosse-pointe/audio/pz_blend1.mp3',
  './grosse-pointe/audio/pz_blend2.mp3',
  './grosse-pointe/audio/pz_rhyme1.mp3',
  './grosse-pointe/audio/pz_rhyme2.mp3',
  './grosse-pointe/audio/pz_math.mp3',
  './grosse-pointe/audio/pz_word1.mp3',
  './grosse-pointe/audio/pz_word2.mp3',
  './grosse-pointe/audio/pz_skip.mp3',
  './grosse-pointe/audio/pz_spot.mp3'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(CORE_SHELL.map(async (asset) => {
      try {
        const resp = await fetch(asset, { cache: 'no-cache' });
        if (resp && resp.status === 200) {
          await cache.put(asset, await cleanResponse(resp));
        }
      } catch (_) {}
    }));
  })());
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

// Handle HTTP Range requests from cached MP3s (essential for iOS Safari & Android audio!)
async function handleRangeRequest(request, cachedResponse) {
  const rangeHeader = request.headers.get('range');
  if (!rangeHeader) return cachedResponse;

  const buf = await cachedResponse.arrayBuffer();
  const total = buf.byteLength;
  const match = /bytes=(\d+)-(\d*)/.exec(rangeHeader);
  if (!match) return cachedResponse;

  const start = parseInt(match[1], 10);
  const end = match[2] ? Math.min(parseInt(match[2], 10), total - 1) : total - 1;
  const sliced = buf.slice(start, end + 1);

  return new Response(sliced, {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'Content-Type': cachedResponse.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Range': `bytes ${start}-${end}/${total}`,
      'Content-Length': String(sliced.byteLength),
      'Accept-Ranges': 'bytes'
    }
  });
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Only cache same-origin files (let external Google Fonts fail gracefully offline)
  if (url.origin !== self.location.origin) {
    event.respondWith(fetch(req).catch(() => new Response('', { status: 204 })));
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);

    // Normalize Book 1 URL variants (Cloudflare Pretty URLs / legacy links)
    const p = url.pathname;
    if (/\/caroline-pizza-quest(\/|\/index\.html)?$/i.test(p)) {
      const book1 = await cache.match('./caroline-pizza-quest.html', { ignoreSearch: true });
      if (book1) return book1;
    }

    const cached = await cache.match(req, { ignoreSearch: true });
    if (cached) {
      if (req.headers.has('range')) {
        return handleRangeRequest(req, cached);
      }
      return cached;
    }

    // Check alternate .html / trailing-slash forms in cache
    if (p.endsWith('/')) {
      const idxMatch = await cache.match(p + 'index.html', { ignoreSearch: true });
      if (idxMatch) return idxMatch;
    } else if (!p.includes('.')) {
      const htmlMatch = await cache.match(p + '.html', { ignoreSearch: true })
        || await cache.match(p + '/index.html', { ignoreSearch: true });
      if (htmlMatch) return htmlMatch;
    }

    try {
      const networkResp = await fetch(req);
      if (networkResp && networkResp.status === 200) {
        const cleaned = await cleanResponse(networkResp.clone());
        await cache.put(req, cleaned.clone());
        return cleaned;
      }
      return networkResp;
    } catch {
      if (p.endsWith('/')) {
        const idxMatch = await cache.match(p + 'index.html', { ignoreSearch: true });
        if (idxMatch) return idxMatch;
      }
      return new Response('Offline — please connect to Wi-Fi once and tap Save All Offline.', {
        status: 503,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    }
  })());
});

// Download all 114 assets with live progress notifications
async function broadcast(msg) {
  const clients = await self.clients.matchAll({ includeUncontrolled: true });
  clients.forEach((c) => c.postMessage(msg));
}

async function getCachedCount() {
  const cache = await caches.open(CACHE_NAME);
  let count = 0;
  for (const asset of ALL_ASSETS) {
    const m = await cache.match(asset, { ignoreSearch: true });
    if (m) count++;
  }
  return count;
}

self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (data.type === 'CHECK_STATUS') {
    event.waitUntil((async () => {
      const done = await getCachedCount();
      await broadcast({ type: 'STATUS', done, total: ALL_ASSETS.length });
    })());
  }

  if (data.type === 'DOWNLOAD_ALL') {
    event.waitUntil((async () => {
      const cache = await caches.open(CACHE_NAME);
      const total = ALL_ASSETS.length;
      let done = 0;
      const batchSize = 6;

      for (let i = 0; i < total; i += batchSize) {
        const batch = ALL_ASSETS.slice(i, i + batchSize);
        await Promise.all(batch.map(async (asset) => {
          try {
            const existing = await cache.match(asset, { ignoreSearch: true });
            if (!existing) {
              const resp = await fetch(asset, { cache: 'no-cache' });
              if (resp && resp.status === 200) {
                await cache.put(asset, await cleanResponse(resp));
              }
            }
          } catch (_) {
            // ignore individual transient errors
          } finally {
            done++;
          }
        }));
        await broadcast({ type: 'PROGRESS', done, total });
      }

      const finalCount = await getCachedCount();
      await broadcast({ type: 'DONE', done: finalCount, total });
    })());
  }
});
