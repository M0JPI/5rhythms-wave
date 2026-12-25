"""Smoke test of _site/index.html in headless Chrome: no script errors, and the main sheets open."""
import asyncio, functools, http.server, os, shutil, sys, threading
from playwright.async_api import async_playwright
CHROME = shutil.which("google-chrome") or shutil.which("google-chrome-stable") or shutil.which("chromium")
async def main():
    fails = []
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--no-sandbox"])
        for vw in [{"width": 412, "height": 891}, {"width": 891, "height": 412}]:
            pg = await (await b.new_context(viewport=vw)).new_page(); errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)[:300]))
            await pg.goto("file://" + os.path.abspath("_site/index.html")); await pg.wait_for_timeout(1500)
            async def step(name, sel, expect):
                try:
                    await pg.click(sel, timeout=4000); await pg.wait_for_timeout(300)
                    if not await pg.is_visible(expect): fails.append(f"{vw['width']}: {name}: {expect} not shown")
                except Exception as e: fails.append(f"{vw['width']}: {name}: {str(e)[:120]}")
            await step("welcome", "#welcomeGo", "#cv")
            await step("albums", "#albumsBtn", "#sheet"); await pg.click("#sheet .srow", timeout=4000); await pg.wait_for_timeout(300)
            await step("song list", "#songsBtn", "#sheet .spbig"); await step("close", "#sheet .close, #sheetClose", "#cv")
            await step("plans", "#plansBtn", "#loveChk")
            if not await pg.evaluate("(() => { const r = [...document.querySelectorAll('#sheet .song')]; return r.length > 0 && r.every(x => x.querySelector('.segbar i')); })()"): fails.append(f"{vw['width']}: a playlist without its rhythm bands")
            await step("close", "#sheet .close, #sheetClose", "#cv")
            await step("menu", "#menuBtn", "#mReload"); await step("reset panel", "#mReload", "#rsGo")
            await step("keep", "#rsNo", "#cv"); await pg.evaluate("welcomeSheet()")
            if not await pg.evaluate("['welcomeGo','welcomeXmas','mReload'].every(i => document.querySelector('#sheet #' + i))"): fails.append(f"{vw['width']}: the welcome is missing a button")
            await step("reset from the welcome", "#sheet #mReload", "#rsGo"); await step("keep", "#rsNo", "#cv"); await step("play", "#play", "#cv")
            await pg.wait_for_timeout(1200)
            fails += [f"{vw['width']}: script error: {e}" for e in errs]
        # Christmas (v11.16): the season's dates, then the 🎄 button out of season and the playlist's place in it
        def at(day): return "(() => { const D = Date, t = new D('%sT12:00:00').getTime(); window.Date = class extends D { constructor(...a){ if (a.length) super(...a); else super(t); } static now(){ return t; } }; })()" % day
        names = "[...document.querySelectorAll('#sheet .song b')].map(x => x.textContent)"
        for day, shown in [("2026-11-30", False), ("2026-12-01", True), ("2027-01-06", True), ("2027-01-07", False)]:
            ctx = await b.new_context(viewport={"width": 412, "height": 891}); await ctx.add_init_script(at(day)); pg = await ctx.new_page(); errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)[:300]))
            await pg.goto("file://" + os.path.abspath("_site/index.html")); await pg.wait_for_timeout(700)
            await pg.click("#welcomeGo"); await pg.click("#plansBtn"); n = await pg.evaluate(names)
            if (n[0] == "Christmas Wave") != shown or ("Christmas Wave" in n) != shown: fails.append(f"Christmas on {day}: first is {n[0]}, expected {'shown first' if shown else 'hidden'}")
            await pg.click("#sheetClose"); await pg.evaluate("welcomeSheet()"); await pg.click("#welcomeXmas"); n = await pg.evaluate(names)
            if not n or n[0] != "Christmas Wave": fails.append(f"Christmas on {day}: the tree button didn't show it first")
            if not shown:                 # chosen, kept over a reload, then put away: gone, and no longer the plan
                await pg.click("#sheet .srow"); await pg.wait_for_timeout(1200); await pg.reload(); await pg.wait_for_timeout(700)
                if await pg.evaluate("curPlan() && curPlan().name") != "Christmas Wave": fails.append(f"Christmas on {day}: not kept over a reload")
                await pg.evaluate("welcomeSheet()"); await pg.click("#welcomeXmas"); await pg.click("#plansBtn")
                if "Christmas Wave" in await pg.evaluate(names) or await pg.evaluate("curPlan()"): fails.append(f"Christmas on {day}: not put away")
            fails += [f"Christmas on {day}: script error: {e}" for e in errs]; await ctx.close()
        # Reset it, really pressed: served over http (as on the phone), saved state is cleared, the page reloads fresh
        class Quiet(http.server.SimpleHTTPRequestHandler):
            def log_message(self, *a, **k): pass
        h = functools.partial(Quiet, directory=os.path.abspath("_site"))
        srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), h); threading.Thread(target=srv.serve_forever, daemon=True).start()
        try:
            pg = await (await b.new_context(viewport={"width": 412, "height": 891})).new_page(); errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)[:300]))
            await pg.goto(f"http://127.0.0.1:{srv.server_address[1]}/"); await pg.wait_for_timeout(1200)
            await pg.click("#welcomeGo", timeout=4000); await pg.evaluate("S.wheel = 0; save()")
            await pg.click("#menuBtn"); await pg.click("#mReload"); await pg.click("#rsGo", timeout=4000); await pg.wait_for_timeout(2500)
            if not await pg.is_visible("#welcomeGo"): fails.append("reset: the app did not reload to its welcome")
            if await pg.evaluate("S.wheel") != 1: fails.append("reset: saved settings were not cleared")
            # Chrome's own installability check (S2), and the manifest's shortcuts, screenshots and maskable icons
            cdp = await pg.context.new_cdp_session(pg)
            ie = [e for e in (await cdp.send("Page.getInstallabilityErrors")).get("installabilityErrors", []) if e.get("errorId") != "in-incognito"]   # test browsers are incognito
            if ie: fails.append("install: " + "; ".join(e.get("errorId", "?") for e in ie))
            m = await pg.evaluate("fetch('manifest.webmanifest').then(r => r.json())")
            if len(m.get("shortcuts", [])) != 3 or len(m.get("screenshots", [])) != 2 or sum(i["purpose"] == "maskable" for i in m["icons"]) != 2:
                fails.append("manifest: shortcuts, screenshots or maskable icons missing")
            # a shortcut address opens straight to its mode, with no welcome
            pg2 = await pg.context.new_page(); await pg2.goto(f"http://127.0.0.1:{srv.server_address[1]}/?mode=massage"); await pg2.wait_for_timeout(1200)
            if await pg2.evaluate("S.mode") != "massage" or await pg2.is_visible("#welcomeGo"): fails.append("shortcut: ?mode=massage did not open Massage")
            fails += [f"reset: script error: {e}" for e in errs]
        except Exception as e: fails.append("reset: " + str(e)[:150])
        finally: srv.shutdown()
        await b.close()
    print("\n".join(fails) or "all checks passed"); sys.exit(1 if fails else 0)
asyncio.run(main())
