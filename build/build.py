"""Builds the 5Rhythms Wave phone app into _site/ for GitHub Pages: the page (app + plans in one file),
the service worker, version.json, the manifest and the icons. Run from the repo root: python3 build/build.py"""
import base64, hashlib, json, os, re, shutil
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
SITE = "https://m0jpi.github.io/5rhythms-wave/"
DESC = "The 5Rhythms wave on Roth's wheel, for dancing, for touch and for closeness: wave plans, albums and Rhythm Massage, on a clock you start with the music."
# share-link tags (S2, v11.0.62): a shared link shows the icon, the name and a line
og = f"""<meta property="og:type" content="website">
<meta property="og:title" content="5Rhythms Wave">
<meta property="og:description" content="{DESC}">
<meta property="og:url" content="{SITE}">
<meta property="og:image" content="{SITE}icon-512.png">
<meta name="twitter:card" content="summary">"""
head = f"""{og}
<link rel="manifest" href="manifest.webmanifest">
<meta name="theme-color" content="#180f1f">
<meta name="mobile-web-app-capable" content="yes">
<link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<script>window.APP_BUILD = "{build}";</script>
</head>"""
reg = """<script>
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost"))
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
</script>
</body>"""
page = src.replace("</head>", head).replace("</body>", reg)
# a content-security policy (S2, v11.0.62): only this site's own code runs, each inline script allowed by its hash;
# styles may be inline (the page sets colours per rhythm); nothing is fetched from anywhere else
hashes = []
for m in re.finditer(r"<script(?![^>]*type=\"text/plain\")[^>]*>(.*?)</script>", page, re.S):
    hashes.append("'sha256-" + base64.b64encode(hashlib.sha256(m.group(1).encode()).digest()).decode() + "'")
csp = ("default-src 'self'; script-src 'self' " + " ".join(hashes) + "; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; "
       "connect-src 'self'; font-src 'self'; manifest-src 'self'; worker-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'")
assert page.count('<meta charset="utf-8">') == 1
page = page.replace('<meta charset="utf-8">', f'<meta charset="utf-8">\n<meta http-equiv="Content-Security-Policy" content="{csp}">')
open(f"{D}/index.html", "w", encoding="utf-8").write(page)
json.dump({"build": build}, open(f"{D}/version.json", "w"))
json.dump({"name": "5Rhythms Wave", "short_name": "5R Wave", "id": "./", "start_url": "./", "scope": "./",
           "display": "standalone", "orientation": "any", "background_color": "#180f1f", "theme_color": "#180f1f",
           "lang": "en-GB", "dir": "ltr", "categories": ["health", "fitness", "lifestyle", "music"],
           "launch_handler": {"client_mode": "navigate-existing"},
           "shortcuts": [{"name": "Dance", "short_name": "Dance", "url": "./?mode=dance", "icons": [{"src": "icon-192.png", "sizes": "192x192"}]},
                         {"name": "Rhythm Massage", "short_name": "Massage", "url": "./?mode=massage", "icons": [{"src": "icon-192.png", "sizes": "192x192"}]},
                         {"name": "Albums: Roth's whole waves", "short_name": "Albums", "url": "./?open=albums", "icons": [{"src": "icon-192.png", "sizes": "192x192"}]}],
           "screenshots": [{"src": "screenshot-narrow.jpg", "sizes": "824x1782", "type": "image/jpeg", "form_factor": "narrow", "label": "The wheel, the map and the rhythm buttons on a phone"},
                           {"src": "screenshot-wide.jpg", "sizes": "1280x720", "type": "image/jpeg", "form_factor": "wide", "label": "The wheel beside the map and the panel, side by side"}],
           "description": "The 5Rhythms wave on Roth's wheel, for dancing, for touch and for closeness: wave plans, albums and Rhythm Massage, on a clock you start with the music.",
           "icons": [{"src": "icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any"},
                     {"src": "icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any"},
                     {"src": "icon-maskable-192.png", "sizes": "192x192", "type": "image/png", "purpose": "maskable"},
                     {"src": "icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}]},
          open(f"{D}/manifest.webmanifest", "w"), indent=1)
for f in os.listdir("static"): shutil.copy(f"static/{f}", f"{D}/{f}")
open(f"{D}/.nojekyll", "w").close()
# the offline page (S2, v11.0.62): shown only if the saved copy of the app is ever missing with no connection
open(f"{D}/offline.html", "w", encoding="utf-8").write("""<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#180f1f">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src 'self'">
<title>5Rhythms Wave: offline</title><style>body{margin:0;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;
background:#180f1f;color:#e8e6e2;font:16px/1.5 Roboto,system-ui,sans-serif;text-align:center;padding:24px;box-sizing:border-box}
h1{font:600 24px Georgia,serif;color:#e8ba60;margin:16px 0 8px}p{color:#aaa0b0;max-width:30em;margin:4px 0}img{width:96px;height:96px}</style></head>
<body><img src="icon-192.png" alt=""><h1>5Rhythms Wave</h1><p>No connection, and the app hasn't been saved on this device yet.</p>
<p>Connect once and open it again: from then on it works offline.</p></body></html>
""")
files = ["./", "index.html", "offline.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-192.png", "icon-maskable-512.png", "apple-touch-icon.png"]
ver = hashlib.sha1(page.encode()).hexdigest()[:10]          # a new build gets a new cache, so the phone picks it up
open(f"{D}/sw.js", "w").write(f"""// 5Rhythms Wave: keeps the app on the phone so it opens without a connection.
const CACHE = "5rw-{ver}", FILES = {json.dumps(files)};
self.addEventListener("install", e => {{ e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {{cache: "reload"}}))))); self.skipWaiting(); }});
self.addEventListener("activate", e => {{ e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); }});
self.addEventListener("fetch", e => {{
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  // Quick return: a plain open of the app shows the saved copy at once and refreshes it in the background, so
  // coming back after Android closed the app waits for no network. Update and Reset (an address with ?b=) ask the
  // network first, to be sure of the newest. The page is always fetched under a new address (index.html?b=<time>):
  // GitHub Pages' servers keep a page up to 10 minutes after a new version is published, and ignore "no-cache"
  // (5 Dec 2026, v11.0.18). A new build reaches the saved copy in the background; the Update bar offers it.
  const u = new URL(e.request.url), page = e.request.mode === "navigate" || (u.pathname.endsWith("/") || u.pathname.endsWith("/index.html"));
  const key = page ? "index.html" : e.request;
  const fresh = () => fetch(page ? new URL("index.html?b=" + Date.now(), self.registration.scope).href : e.request.url, {{cache: "no-store", credentials: "same-origin"}})
    .then(r => {{ if (r.ok){{ const c = r.clone(); caches.open(CACHE).then(x => x.put(key, c)); }} return r; }});
  const saved = () => caches.match(key, {{ignoreSearch: true}}).then(r => r || (page ? caches.match("index.html") : undefined));
  if (page && /[?&]b=[0-9]/.test(u.search)) e.respondWith(fresh().catch(saved).then(r => r || caches.match("offline.html")));          // Update, Reset: the network first
  else e.respondWith(saved().then(r => {{ if (r){{ e.waitUntil(fresh().catch(() => {{}})); return r; }} return fresh(); }}).catch(() => fresh())
    .catch(() => page ? caches.match("offline.html") : Response.error()));             // nothing saved and no connection
}});
""")
print(len(order), "plans, build", build)
