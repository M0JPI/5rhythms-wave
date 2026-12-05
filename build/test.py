"""Smoke test of _site/index.html in headless Chrome: no script errors, and the main sheets open."""
import asyncio, os, shutil, sys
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
            await step("plans", "#plansBtn", "#loveChk"); await step("close", "#sheet .close, #sheetClose", "#cv")
            await step("menu", "#menuBtn", "#mReload"); await step("reset panel", "#mReload", "#rsGo")
            await step("keep", "#rsNo", "#cv"); await step("play", "#play", "#cv")
            await pg.wait_for_timeout(1200)
            fails += [f"{vw['width']}: script error: {e}" for e in errs]
        await b.close()
    print("\n".join(fails) or "all checks passed"); sys.exit(1 if fails else 0)
asyncio.run(main())
