"""Builds the 5Rhythms Wave phone app into _site/ for GitHub Pages: the page (app + plans in one file),
the service worker, version.json, the manifest and the icons. Run from the repo root: python3 build/build.py"""
import hashlib, json, os, shutil
D = "_site"; shutil.rmtree(D, ignore_errors=True); os.makedirs(D)
order = [l.strip() for l in open("plans/order.txt", encoding="utf-8") if l.strip()]
parts = []
for b in order:
    t = open(f"plans/{b}", encoding="utf-8").read().replace("\r", "")
    assert "</script" not in t.lower(), b
    parts.append(f"=====FILE: {b}=====\n{t.strip()}\n")
src = open("src/page.html", encoding="utf-8").read().replace("%%PLANS%%", "".join(parts)).replace("%%APP%%", open("src/app.js", encoding="utf-8").read())
assert src.count("</head>") == 1 and src.count("</body>") == 1
build = hashlib.sha1(src.encode()).hexdigest()[:8]      # this build's name, checked against version.json
head = f"""<link rel="manifest" href="manifest.webmanifest">
<meta name="theme-color" content="#180f1f">
<meta name="mobile-web-app-capable" content="yes">
<link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<script>window.APP_BUILD = "{build}";</script>
</head>"""
reg = """<script>
if ("serviceWorker" in navigator && location.protocol === "https:")
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
</script>
</body>"""
page = src.replace("</head>", head).replace("</body>", reg)
open(f"{D}/index.html", "w", encoding="utf-8").write(page)
json.dump({"build": build}, open(f"{D}/version.json", "w"))
json.dump({"name": "5Rhythms Wave", "short_name": "5R Wave", "id": "./", "start_url": "./", "scope": "./",
           "display": "standalone", "orientation": "any", "background_color": "#180f1f", "theme_color": "#180f1f",
           "description": "The 5Rhythms wave on the wheels: plans, albums, Rhythm Massage and the Rhythms of Lovemaking, on a clock you start with the music.",
           "icons": [{"src": "icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any"},
                     {"src": "icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any"},
                     {"src": "icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}]},
          open(f"{D}/manifest.webmanifest", "w"), indent=1)
for f in os.listdir("static"): shutil.copy(f"static/{f}", f"{D}/{f}")
open(f"{D}/.nojekyll", "w").close()
files = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png"]
ver = hashlib.sha1(page.encode()).hexdigest()[:10]          # a new build gets a new cache, so the phone picks it up
open(f"{D}/sw.js", "w").write(f"""// 5Rhythms Wave: keeps the app on the phone so it opens without a connection.
const CACHE = "5rw-{ver}", FILES = {json.dumps(files)};
self.addEventListener("install", e => {{ e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {{cache: "reload"}}))))); self.skipWaiting(); }});
self.addEventListener("activate", e => {{ e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); }});
self.addEventListener("fetch", e => {{
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  // the network first, so a new version arrives when online; the cache when offline.
  // The page itself is asked for under a new address each time (index.html?b=<time>): GitHub Pages' servers keep a
  // page up to 10 minutes after a new version is published, and ignore "no-cache", so without it Update could reload
  // the old version while version.json already named the new one (5 Dec 2026, v11.0.18)
  const u = new URL(e.request.url), page = e.request.mode === "navigate" || (u.pathname.endsWith("/") || u.pathname.endsWith("/index.html"));
  const url = page ? new URL("index.html?b=" + Date.now(), self.registration.scope).href : e.request.url;
  e.respondWith(fetch(url, {{cache: "no-store", credentials: "same-origin"}}).then(r => {{
      if (r.ok){{ const c = r.clone(); caches.open(CACHE).then(x => x.put(page ? "index.html" : e.request, c)); }} return r; }})
    .catch(() => caches.match(page ? "index.html" : e.request, {{ignoreSearch: true}}).then(r => r || caches.match("index.html"))));
}});
""")
print(len(order), "plans, build", build)
