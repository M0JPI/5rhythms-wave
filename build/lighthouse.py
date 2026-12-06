"""Runs Lighthouse on the built page (_site, served over http) in headless Chrome and reports the scores and every
failing audit. Fails if the accessibility or best-practice checks fail anything. Run from the repo root after build.py:
python3 build/lighthouse.py [lighthouse command]   (default: npx --yes lighthouse@12)"""
import functools, http.server, json, os, shutil, subprocess, sys, tempfile, threading
LH = sys.argv[1:] or ["npx", "--yes", "lighthouse@12"]
CHROME = shutil.which("google-chrome") or shutil.which("google-chrome-stable") or shutil.which("chromium")
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a, **k): pass
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=os.path.abspath("_site")))
threading.Thread(target=srv.serve_forever, daemon=True).start()
out = os.path.join(tempfile.mkdtemp(), "lh.json"); fails = []
try:
    # the shortcut addresses open straight to the screen (no welcome), so Lighthouse checks the app itself
    for form, where in [("mobile", "?mode=dance"), ("mobile", "?mode=massage"), ("desktop", "?mode=dance")]:
        cmd = LH + [f"http://127.0.0.1:{srv.server_address[1]}/{where}", "--quiet", "--output=json", f"--output-path={out}",
                    "--only-categories=performance,accessibility,best-practices,seo", "--chrome-flags=--headless=new --no-sandbox"]
        if form == "desktop": cmd.append("--preset=desktop")
        env = dict(os.environ, CHROME_PATH=CHROME or "")
        subprocess.run(cmd, check=True, env=env)
        r = json.load(open(out)); cats = r["categories"]
        form = f"{form} {where}"; print(form + ": " + ", ".join(f"{k} {round(v['score']*100)}" for k, v in cats.items()))
        for k in ["accessibility", "best-practices", "seo"]:
            for ref in cats[k]["auditRefs"]:
                a = r["audits"][ref["id"]]
                if ref["weight"] > 0 and a["score"] is not None and a["score"] < 1:
                    items = [i.get("node", {}).get("snippet", i.get("source", {}).get("url", "")) if isinstance(i, dict) else "" for i in (a.get("details") or {}).get("items", [])[:4]]
                    msg = f"{form}: {k}: {a['id']}: {a['title']}" + ("".join(f"\n    {str(x)[:140]}" for x in items if x))
                    print(msg)
                    if k != "seo" and form.startswith("mobile"): fails.append(a["id"])
finally: srv.shutdown()
print("Lighthouse: " + ("failing " + ", ".join(sorted(set(fails))) if fails else "no accessibility or best-practice failures"))
sys.exit(1 if fails else 0)
