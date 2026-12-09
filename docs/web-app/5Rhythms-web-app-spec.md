# 5Rhythms Wave spec — the web app

> **Public copy.** The master copy of this spec is kept in John's Claude project; this copy is made by `build/public_docs.py` from the common core and the web app's docs.

Version 11.3.1 · 9 December 2026. The web app's spec, kept in the 5Rhythms project's library (`web-app/`) and in the public copy (`docs/web-app/` in its repository). Read the core, `5Rhythms-app-spec.md`, first, all of it: it holds what both apps share (the working rules, the plan file and the planning steps, the version history). Then this doc, and for a web app change its reference doc, `web-app/5Rhythms-ref-web-app.md` (the screen, the modes, the albums and playlists, marks, ☰, storage, installing, the repository and the build). Its history is in the core's "Version history".

## What the web app is

A web app at https://m0jpi.github.io/5rhythms-wave/, installable from Chrome, built from John's public repository `M0JPI/5rhythms-wave`. A browser can't hear Spotify, so it runs on **plan and clock, taps**: start a plan's first song in Spotify and tap ▶ together, and ♪⏭ or the song list puts the wave back with the music. It has the wheel, map, panels and modes (the dance, Rhythm Massage, and the Rhythms of Lovemaking as a switch on the dance), Albums (Roth's whole waves), Plans (the same `.wave.txt` files), Open in Spotify links, and a free wave of 30 minutes by default. Marks are never kept. Nothing is measured or listened to.

## Procedure: web app change (the UX, or a plan in the web app)

**Reads:** `web-app/5Rhythms-ref-web-app.md`; "Plan file" in the core for a plan.

1. Clone `M0JPI/5rhythms-wave` (add it to the session if needed) and read the code involved in `src/`.
2. Make the change. Keep the look the apps share; nothing shakes, no text doubled or ghosted ("Every thread": visuals).
3. Run `python3 build/build.py` and `python3 build/test.py`; add to `build/test.py` when the change adds a sheet, a button or a flow worth guarding. Check a visual change in short headless screenshots at 412×891 and 891×412 (Chrome is at `/usr/bin/google-chrome`).
4. Raise the spec's version and `APP_VERSION` in `src/app.js` together, update `web-app/5Rhythms-ref-web-app.md` (and this doc, or the core where both apps change), add a line to the core's "Version history", and make `docs/` with `build/public_docs.py`.
5. Commit and push to main; the Actions run builds, tests and deploys. Check it went green (the public API's `actions/runs` for the repository).
6. Give: what changed, what was tested, and that a reload (or Reset) on the phone picks it up; send the changed `.md` files.

A plan, for one app or both, follows the core's "Procedure: plan a wave playlist"; for the web app, add its file to `playlists/` and `playlists/order.txt` as `web-app/5Rhythms-ref-web-app.md` says.

## Backlog

Codes as the core's "Backlog" says.

**Done:**
- **S2 Web app: Chrome's PWA guidelines** (v11.0.61 the keyboard order, v11.0.62 the rest; "The screen" and "Installing and updating" in `web-app/5Rhythms-ref-web-app.md`). Lighthouse no longer has a PWA category (dropped in its version 12), so the done-when became: accessibility and best practice with no failures, and Chrome's own installability check passing.

## Notes

- (5 Dec, web 1.2.8) Chrome on Android drops a page's canvases while it is in the background (switching to Spotify), and they come back blank: anything drawn once and kept (the wheel, the map, the button symbols) must be drawn again on return and when a canvas reports itself lost; and the wheel's area can change size after drawing, so it is refitted whenever it does. (5 Dec, v11.0.23) Redraw the way Chrome's guidance says rather than on every return: listen for `contextlost`/`contextrestored` on every kept canvas, check once on return, use a ResizeObserver, and do the work once in the next frame; redrawing everything on each return was the stall other apps don't have.
