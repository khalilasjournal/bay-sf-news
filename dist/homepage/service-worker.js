/* Public reading cache. Exact release inputs are generated outside the distribution. */
const scope = new URL(self.registration.scope);
const cacheName = 'baysf-public-reading:' + scope.pathname + ':evidence-61f-held';
const priorPublicCacheNames = new Set(['launch-v56-2','public-61a','public-61b','public-61c']
    .map(revision => 'baysf-webapp:' + scope.pathname + ':' + revision));
priorPublicCacheNames.add('baysf-public-reading:' + scope.pathname + ':clear-61d');
priorPublicCacheNames.add('baysf-public-reading:' + scope.pathname + ':evidence-61e-held');
priorPublicCacheNames.add('baysf-public-reading:' + scope.pathname + ':evidence-61e');
const home = new URL('index.html', scope).href;
const offline = new URL('offline.html', scope).href;
const readingRoutes = new Set(["","about.html","ai-rents-housing-unaffordability-alexander-lurie-real-estate.html","al-pastor-papi-december-31-closure-commercial-rent-hike.html","bay-lens.html","download-app.html","faq.html","follow-the-ledger.html","follow-the-money.html","follow-the-record.html","growsf-growusa-super-pac-scott-wiener-connie-chan-ca11.html","growsf-tech-donors-stalled-housing-sf-rent-eviction-debate.html","index.html","lgbtq.html","lurie-d8-endorsement-reversal-manny-yekutiel-recall-rules.html","mayor-daniel-lurie-public-records-violations-sunshine-task-force.html","offline.html","opinion-commercial-rent-stabilization-small-business-sf.html","recall-daniel-lurie-notice-of-intent-sf-elections-rules.html","sanctuary-city-soma-ice-encounter-flock-cameras-trump-call.html","sf-democrats-apologize-manny-yekutiel-nancy-tung-connie-chan.html","sf-flood-prep-101-free-sandbags-king-tides-311-grants.html","sf-shelter-closures-1500-bed-pledge-family-homelessness-2026.html","sfpd-overtime-audit-51000-ineligible-10b-hours.html"]);
const assetVersions = new Map([
  [
    "app-drawer.css",
    [
      "?v=menu-ink-19"
    ]
  ],
  [
    "app-drawer.js",
    [
      "?v=launch-v56-1"
    ]
  ],
  [
    "app-edition.js",
    [
      "?v=launch-v56-1"
    ]
  ],
  [
    "app-icon-192.png",
    [
      ""
    ]
  ],
  [
    "app-icon-512.png",
    [
      ""
    ]
  ],
  [
    "assets/civic-center-city-hall-camera-rig.webp",
    [
      ""
    ]
  ],
  [
    "assets/inline-83f6c0cc2a1e58a257f2.webp",
    [
      ""
    ]
  ],
  [
    "assets/inline-95c14f5f91539f6db823.webp",
    [
      ""
    ]
  ],
  [
    "assets/inline-962257e1c18f147a6273.webp",
    [
      ""
    ]
  ],
  [
    "assets/karl-05-cloud-20261206.webp",
    [
      ""
    ]
  ],
  [
    "assets/mission-dolores-park.jpg",
    [
      ""
    ]
  ],
  [
    "bay-article-contrast.css",
    [
      "?v=release-61a"
    ]
  ],
  [
    "bay-story-search.css",
    [
      "?v=56"
    ]
  ],
  [
    "bay-story-search.js",
    [
      "?v=launch-v56-1"
    ]
  ],
  [
    "city-dashboard.css",
    [
      "?v=44"
    ]
  ],
  [
    "city-dashboard.js",
    [
      "?v=launch-v56-1"
    ]
  ],
  [
    "civic-art/calendar-december-2026.webp",
    [
      ""
    ]
  ],
  [
    "civic-art/case-calendar-hero.webp",
    [
      ""
    ]
  ],
  [
    "civic-art/case-documents-hero.webp",
    [
      ""
    ]
  ],
  [
    "civic-art/case-documents.webp",
    [
      ""
    ]
  ],
  [
    "civic-art/case-folder-mini.webp",
    [
      ""
    ]
  ],
  [
    "civic-art/case-folder.webp",
    [
      ""
    ]
  ],
  [
    "civic-journey.css",
    [
      ""
    ]
  ],
  [
    "civic-polish.css",
    [
      "?v=clear-61d"
    ]
  ],
  [
    "civic-records.css",
    [
      ""
    ]
  ],
  [
    "civic-visuals.css",
    [
      ""
    ]
  ],
  [
    "data/edition.json",
    [
      ""
    ]
  ],
  [
    "follow-the-calendar.js",
    [
      ""
    ]
  ],
  [
    "follow-the-ledger.css",
    [
      ""
    ]
  ],
  [
    "follow-the-ledger.js",
    [
      ""
    ]
  ],
  [
    "glass-controls.css",
    [
      "?v=42"
    ]
  ],
  [
    "glass-press.js",
    [
      "?v=release-61a"
    ]
  ],
  [
    "glass-switch.js",
    [
      "?v=release-61a"
    ]
  ],
  [
    "help-now.css",
    [
      "?v=50"
    ]
  ],
  [
    "karl-cameo.css",
    [
      "?v=1"
    ]
  ],
  [
    "karl-cameo.js",
    [
      "?v=1"
    ]
  ],
  [
    "manifest.webmanifest",
    [
      ""
    ]
  ],
  [
    "masthead-search-polish.css",
    [
      "?v=61r2"
    ]
  ],
  [
    "newsroom-nav.css",
    [
      "?v=release-61b"
    ]
  ],
  [
    "phone-nav.css",
    [
      "?v=radio-61c"
    ]
  ],
  [
    "phone-nav.js",
    [
      "?v=radio-61c"
    ]
  ],
  [
    "radio-dial.css",
    [
      "?v=2"
    ]
  ],
  [
    "radio-directory.js",
    [
      "?v=1"
    ]
  ],
  [
    "radio-playback.css",
    [
      "?v=1"
    ]
  ],
  [
    "radio-playback.js",
    [
      "?v=1"
    ]
  ],
  [
    "rapid-a11y.css",
    [
      "?v=61"
    ]
  ],
  [
    "reader-feedback.css",
    [
      "?v=clear-61d"
    ]
  ],
  [
    "reader-local.js",
    [
      "?v=release-61a"
    ]
  ],
  [
    "reader-settings.js",
    [
      "?v=settings-1"
    ]
  ],
  [
    "site.css",
    [
      "?v=56"
    ]
  ],
  [
    "site.js",
    [
      "?v=evidence-61e"
    ]
  ],
  [
    "social-icons/bluesky.svg",
    [
      ""
    ]
  ],
  [
    "social-icons/instagram.svg",
    [
      ""
    ]
  ],
  [
    "social-icons/threads.svg",
    [
      ""
    ]
  ],
  [
    "social-icons/tiktok.svg",
    [
      ""
    ]
  ],
  [
    "social-icons/x.svg",
    [
      ""
    ]
  ],
  [
    "social-icons/youtube.svg",
    [
      ""
    ]
  ],
  [
    "team.css",
    [
      "?v=1"
    ]
  ],
  [
    "theme.js",
    [
      "?v=release-61a"
    ]
  ],
  [
    "ticker.css",
    [
      "?v=headlines-33"
    ]
  ],
  [
    "tokens.css",
    [
      "?v=50"
    ]
  ],
  [
    "weather-glass.css",
    [
      "?v=release-61a"
    ]
  ],
  [
    "weather-menu-polish.css",
    [
      "?v=61"
    ]
  ],
  [
    "weather.js",
    [
      "?v=release-61a"
    ]
  ],
  [
    "web-app.js",
    [
      "?v=responsive-2"
    ]
  ],
  [
    "winter-shelter.js",
    [
      "?v=50"
    ]
  ]
]);
const coreAssets = ["app-drawer.css?v=menu-ink-19","app-drawer.js?v=launch-v56-1","app-icon-192.png","bay-article-contrast.css?v=release-61a","bay-story-search.css?v=56","bay-story-search.js?v=launch-v56-1","city-dashboard.css?v=44","city-dashboard.js?v=launch-v56-1","civic-polish.css?v=clear-61d","civic-visuals.css","data/edition.json","glass-controls.css?v=42","glass-press.js?v=release-61a","glass-switch.js?v=release-61a","manifest.webmanifest","masthead-search-polish.css?v=61r2","newsroom-nav.css?v=release-61b","phone-nav.css?v=radio-61c","phone-nav.js?v=radio-61c","rapid-a11y.css?v=61","reader-local.js?v=release-61a","site.css?v=56","site.js?v=evidence-61e","theme.js?v=release-61a","ticker.css?v=headlines-33","tokens.css?v=50","weather-menu-polish.css?v=61","web-app.js?v=responsive-2"];

const rejectCacheControl = /(?:^|,)\s*(?:private|no-store|no-cache|must-revalidate|proxy-revalidate)(?:\s*(?:=|,|$))/i;
const preservedVariants = new Set(['accept-encoding']);
const mimes = {
    html: ['text/html'],
    css: ['text/css'],
    js: ['application/javascript', 'text/javascript', 'application/ecmascript', 'text/ecmascript', 'application/x-javascript'],
    json: ['application/json'],
    webmanifest: ['application/manifest+json', 'application/json'],
    png: ['image/png'],
    webp: ['image/webp'],
    jpg: ['image/jpeg'],
    svg: ['image/svg+xml']
};
function canSave(response, expectedUrl) {
    if (response.status !== 200 || response.redirected ||
        response.url && response.url !== expectedUrl ||
        rejectCacheControl.test(response.headers.get('Cache-Control') || '') ||
        /no-cache/i.test(response.headers.get('Pragma') || '')) return false;
    const content = (response.headers.get('Content-Type') || '').split(';',1)[0].trim().toLowerCase();
    const vary = (response.headers.get('Vary') || '').toLowerCase().split(',').map(x=>x.trim()).filter(Boolean);
    if (vary.some(x=>!preservedVariants.has(x))) return false;
    const p = new URL(expectedUrl).pathname;
    return Boolean(mimes[p.endsWith('/') ? 'html' : p.split('.').at(-1)]?.includes(content));
}
function pull(request, cache = 'no-cache') {
    // This worker serves deliberately public routes, never a credentialed variant.
    return fetch(request,{cache,credentials:'omit'});
}
async function store(cache, key, response, requestedUrl = key) {
    if (canSave(response, requestedUrl)) {
        try { await cache.put(key, response.clone()); } catch {}
    } else if ([200, 401, 403, 404, 410, 451].includes(response.status) ||
        response.redirected && response.status < 500) {
        // Online responses win. Briefs removed in a newer deployment must not
        // reappear from this version's cache after an origin denial or removal.
        try { await cache.delete(key); } catch {}
    }
}

self.addEventListener('install', event => event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    for (const url of [offline, home]) {
        try { await store(cache,url,await pull(url,'reload')); } catch {}
    }
    const pending = [...coreAssets];
    await Promise.all(Array.from({length:4},async()=>{
        while (pending.length) {
            const absolute = new URL(pending.shift(),scope).href;
            try { await store(cache,absolute,await pull(absolute,'reload')); } catch {}
        }
    }));
})()));

self.addEventListener('activate', event=>event.waitUntil((async()=>{
    const names = await caches.keys();
    await Promise.all(names.filter(n=>priorPublicCacheNames.has(n)).map(n=>caches.delete(n)));
    await self.clients.claim();
})()));
self.addEventListener('message', event=>{
    if (event.data === 'activate-update') event.waitUntil(self.skipWaiting());
});

const newest = new Map();
const writes = new Map();
let serial = 0;
function update(cache,key,receipt,live,url) {
    const prior = writes.get(key) || Promise.resolve();
    const next = prior.catch(()=>{}).then(async()=>{
        if (newest.get(key) === receipt) await store(cache,key,live,url);
    });
    writes.set(key,next);
    return next.finally(()=>{ if (writes.get(key) === next) writes.delete(key); });
}
function offlineNotice() {
    return new Response(
        '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Bay.SF is offline</title><main><h1>Bay.SF is offline</h1><p>Reconnect and reload to view this page.</p></main></html>',
        {status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}}
    );
}
self.addEventListener('fetch', event=>{
    const request = event.request;
    const u = new URL(request.url);
    u.hash = "";
    if (request.method !== 'GET' || u.origin !== scope.origin || !u.pathname.startsWith(scope.pathname)
        || request.headers.has('authorization') || request.headers.has('range')) return;
    const path = u.pathname.slice(scope.pathname.length);
    const navigation = request.mode === 'navigate';
    if (navigation ? (!readingRoutes.has(path) || !!u.search) : !assetVersions.get(path)?.includes(u.search)) return;
    const key = navigation && !path ? home : u.href;
    const receipt = ++serial;
    newest.set(key,receipt);
    event.respondWith((async()=>{
        const cache = await caches.open(cacheName).catch(()=>null);
        try {
            const live = await pull(request);
            if (cache) await update(cache,key,receipt,live,u.href);
            return live;
        } catch {
            const match = resource => cache?.match(resource).catch(()=>undefined);
            return (await match(key)) || (navigation ? (await match(offline)) || offlineNotice() : Response.error());
        }
    })());
});
