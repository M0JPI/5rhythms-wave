# 5Rhythms app spec — reference: the phone app

> **Public copy.** The master copy of this spec is kept in John's Claude project; this copy is made by `build/public_docs.py` and leaves out John's to-do, the Windows app's detector procedures and `ref/5Rhythms-ref-detector.md` and `ref/5Rhythms-ref-code.md`.

Version 11.0.52 · 6 December 2026 (the version this doc last changed in). Part of the spec: the core, `5Rhythms-app-spec.md`, says what both apps do; this doc holds the phone app's detail. Its earlier history (web 1.0–1.3.13, 5 Dec 2026) is in the core's "Version history".

## What it is

The 5Rhythms Wave phone app is a web app (a PWA) for Android and iPhone browsers, tablets and Chromebooks: https://m0jpi.github.io/5rhythms-wave/, from John's public repository `M0JPI/5rhythms-wave` (its README welcomes the Radical Faeries). Chrome offers **Install app**, and it then runs in its own window with the Windows app's icon (Chaos's spiral on the plum disc).

A browser can't hear Spotify, so it runs on **plan and clock, taps**: you start a plan's first song in Spotify and tap ▶ together, and the wave runs on a clock; when Spotify moves to the next song early or late, ♪⏭ or a tap on the song in the song list puts the wave back with the music. Nothing is measured or listened to. The wheel, map, starburst, sperm and egg, breath cue and panels are the Windows app's, drawn in canvas, with the five role icons beside each practice word (v11.0.10: the dancer's footprints, the singer's notes, the poet's nib and writing, the actor's two masks, the healer's hands, drawn as on the Windows wheel).

A web app can't play Spotify itself: Spotify's own player for web pages needs a registered developer app, Premium, and at most five users (Dec 2026). So each album, plan and song has **Open in Spotify** links instead.

## The screen

- **Portrait** on a phone: the header, the wheel, the map, the five rhythm buttons, the controls, the footer and the panel, top to bottom.
- **Side by side** when the screen is wider than tall (at least 560 px; a phone in landscape, a tablet or a Chromebook): the wheel on the left, the rest on the right.
- **Wheel sizes:** a tap on the inner wheel steps it large, medium, small, so more of the panel shows. Small keeps the wheel big and crops its outer bands: across the full width in portrait; side by side, a narrow strip with the wheel a little taller than the screen, its width worked out from the wheel's size so its edges sit just outside "Childhood" (Staccato) and "Death" (Stillness), whatever the screen (`stripHalf`, v11.0.4; at most half the width).
- **Taps on the wheel** (v11.0.12): on the inner wheel (the centre, the rhythm, the part and the feeling) a tap steps the wheel size as above; on a sector's sensations or shadow band it zooms in, so that sector's outer bands fill the wheel's area, drawn sharp at that size, with the map and controls running on (the particles rest while zoomed; the hub, Breathe and what the rhythm asks, stays in its place at the centre of the zoomed wheel, v11.0.13); any tap goes back. **Zoomed in on the rhythm now showing** (v11.0.33, v11.0.34): ▏◀, ▶▏, ♪⏭, ⟲, a song chosen in the song list and a mark 1–5 that move the wave to another rhythm move the zoom to that rhythm's sensations; a zoom on another rhythm stays where it is. The life stages and roles rings are neutral: taps there do nothing.
- **The white dot on the map** (v11.0.39) moves smoothly in every mode: it follows the music's place exactly while that moves on, drawn between pixels and between the strand's points so it never steps, and when the place jumps (a rhythm marked in the free wave, a step or song skipped, start again, a new plan) it glides there in about a third of a second instead of leaping.
- **When a plan or album finishes** (v11.0.40, the dance): the plan is let go and its last rhythm stays, as the free wave, stopped with the clock at the start. A toast says so. Tap a number to move on, or ▶ to start the clock.
- **The biggest wheel size** (v11.0.41) is as large as the screen allows: upright, the width of the screen or the height left under the buttons, whichever is smaller; side by side, the height of the screen. The two smaller sizes keep room below as before.
- **Default wheel sizes** (v11.0.42): a new install starts on the middle size. Full screen switches to the large wheel, and leaving it returns to the size chosen before (kept even if the app is closed while full screen).
- **Reset it** (v11.0.43) closes its panel at once and cannot be held up: clearing the service worker and the cache each wait at most 2 seconds, then the page reloads fresh. The CI test now presses Reset it for real.
- **Roth's line in Lovemaking** (v11.0.44) changes with the rhythm: Flowing "A leisurely interplay of flowing rhythms." · Staccato "The rhythms are the language of lovemaking." · Chaos "Surrender to the energy, let it take over." · Lyrical "We take each other in, honoring and cherishing anew." · Stillness "Blissful, fulfilled stillness." All credited Gabrielle Roth · Maps to Ecstasy, 1989.
- **The line in Massage** (v11.0.45) changes with the step: Feet "Create a peaceful atmosphere." · Legs "The energy of giving and receiving is circular." · Back Whitman's "If anything is sacred, the human body is sacred." · Neck "Be aware of how relaxed you are." · Front "Attend to every detail." · Belly "The aim is to blend with it, to partner it like a dancer." Roth's are credited Gabrielle Roth · Maps to Ecstasy, 1989.
- **Roth's line in the Dance panel** (v11.0.46), as in the Windows app, after the query: Flowing and Stillness "If you don't hold on, you don't even have to let go." · Lyrical "It takes a lot of discipline to be a free spirit." · Staccato (v11.0.52) "the 'nice normal neutral neurotic', you know, just holding everything together, holding on…" followed by that same line, credited Gabrielle Roth · New Dimensions, 1981 & 1998; the ☰ sources line adds Roth's New Dimensions interview with Justine Willis Toms (episode 1598) · Chaos "Chaos is the nature of the universe." Credited Gabrielle Roth · New Dimensions, 1998 (the interview the shadow ring comes from).
- **The zoom takes in the body ring** (v11.0.48): zoomed on a sector's sensations, the view now runs from the body / heart / mind / soul / spirit ring (so its word, BODY for Flowing, shows) out to the shadow band. On Flowing, which sits upright, that ring's inner edge is the bottom edge of the screen; the other sectors are centred as before.
- **Coming back from another app** (v11.0.49; the whole app from v11.0.50): after more than a second away, the app is held blank (`#app.veil`) until its size has stayed put for three frames, at most 0.8 s, then fades in over a quarter of a second. Whatever Android repaints or re-lays-out in pieces, such as the controls drawn at the top and then moved down, is never seen. A size change during the wait restarts the count. A quicker return (a notification pulled down) shows the last picture as before.
- **The breath cue** (B, or ☰; v11.0.51) is one 14 s cycle shared by the wheel's brightness and the hub's centre circle (`breathB`): in 4 s (brightening, the circle growing), hold 2 s, out 6 s (dimming, shrinking), hold 2 s. With the cue off, the hub keeps its own period for the rhythm (Flowing 8 s, Staccato 4, Chaos 3, Lyrical 6, Stillness 12).
- **No smears at the screen's edge** (v11.0.51): the particles fade out over their last 36 px before the wheel area's edge and are let go 6 px from it, so none are held against it (the Chaos and Staccato pull is toward a ring that lies off a narrow screen, which used to pile dots up along the edge).
- **S opens Spotify** (v11.0.51), as the ↗ button does (with a keyboard; the keys list in ☰ names it).
- **Full screen** (☰, or F with a keyboard) hides the top buttons; Back, a swipe down from the top edge, or Esc leaves it. On an iPhone, where a page can't go full screen, the buttons hide instead.
- **Header:** the tabs Dance and Massage, **Albums ▾** and **Plans ▾** (gold, highlighted while one of theirs is playing), and ☰.
- **Rhythm buttons:** 1 Flowing to 5 Stillness, each with its icon; Chaos's icon is lime on its button (the wheel keeps Chaos's own colour), and black on the striped button while it is selected (v11.0.24).
- **Controls:** ⟲ start again, ▏◀ back (a bar like ▶▏ on's, v11.0.35; ▶ alone is play), ▶ play or pause, ▶▏ on, ♪⏭ next song and ♪≡ the song list (both only on a plan; ♪≡ has a bold gold border until first used, then stays gold without one), ⌫ remove the mark now (held for 0.6 s, it clears the marks on this song or in this session, v11.0.36), and **Spotify ↗** (v11.0.36, where 0 was; a green-tinted button like the ↗ on albums, with "Spotify" under the arrow, v11.0.38) opens the plan or album chosen in Spotify, or Roth's Initiation when none is; the 0 key still clears the marks when pressed twice.
- **The wheel is in front** (v11.0.21): the particles and the sperm pass behind it in every mode, so they never cross its words; the egg's surface stays behind them, and the one large sperm at the egg and the breath cue stay on top.
- **Nothing shakes, and no text is doubled or ghosted** (as in the Windows app).
- **Redrawing** (v11.0.23) follows Chrome's guidance for installed web apps, so the app behaves like other apps: coming back to it shows the last picture at once, with no redraw. What would cause one asks for it, and the work is done once, at the start of the next animation frame, so a burst of events gives one redraw and the old picture stays up until the new one is ready. The causes: **canvas context loss** (Chrome may drop a canvas's memory in the background; its `contextlost` and `contextrestored` events, on the screen's canvases and on every kept off-screen layer, made by `keptCanvas`, redraw them); a **check on return** (`visibilitychange`, `resume`, and `pageshow` from the back/forward cache: a lost context, or a wheel layer found empty by reading one pixel of its core ring); **size** (a `ResizeObserver` on the app and on the wheel's area, laid out in the next frame; a turn between portrait and side by side also redraws the panel; `resize` only where there is no ResizeObserver); the **pixel ratio** (a `matchMedia` resolution watch); and the **fonts** loading (the wheel's words redrawn in the right font). Nothing polls: the once-a-second check for lost canvases and size is gone, and a canvas's size is set only when it changes, since setting it clears it. **Saving** follows the Page Lifecycle too: on hiding (`visibilitychange`), `pagehide` and `freeze`, as Chrome may freeze or discard a page in the background without another chance; there is no `unload` handler, so the back/forward cache can keep the page. The rhythm buttons' symbols are SVG, so they never need redrawing (v11.0.11).

## Modes

- **The dance.** Without a plan it is the **free wave** on the map: 30 minutes by default (30, 45, 50, 60 or 75 in ☰), in five equal bands, Flowing to Stillness; ▶ starts it, 1–5 say the rhythm, and each band fills as its rhythm is danced, to its share of the length (Flowing, Staccato and Chaos 20%, Lyrical 15%, Stillness 25%); past its share the dot waits at the band's end and the label says "+3 min in Staccato". On a plan, the wave is the plan's, song by song.
- **Rhythm Massage** (its tab): the route of the hands, as in the Windows app, on its own clock or on a massage plan; it starts at step 1 when entered.
- **The Rhythms of Lovemaking** is a switch on the dance, not a tab: the **Lovemaking mode** checkbox at the foot of Albums and Plans puts the egg, the sperm and the lovemaking panel on the plan playing, sharing its plan and clock. A lovemaking plan (`shape: lovemaking`) turns it on; any other plan or album opens in the dance.
- **▏◀ and ▶▏ always do something** (v11.0.36): in the free wave, with no plan, they step the rhythm as 1–5 do (Flowing to Stillness; at an end a pop-up says so); at the first or last step of massage or lovemaking a pop-up says so; and otherwise they move between songs in the dance, and between steps or rhythms in massage and lovemaking (on a plan, until the song changes, as Windows v10.3).
- **Lovemaking's Stillness** (v11.0.14): the sperm turn to point inward, at the wheel and the egg, while they drift round it (turning smoothly, as in the Windows app's encounter modes).
- **The sperm** (lovemaking; v11.0.20, as the Windows app's `visual._sperm`): 600 of them (the dance shows 240 dots), pale (the rhythm's colour lightened twice), solid, full colour once a quarter into their life, heads made of two circles. **Lyrical** moves them exactly as the Windows app does (a steady rise, a wide floating sway, a weak pull to a ring at 1.3 R; v11.0.19), at the Windows pace for the wheel's size (its forces are in pixels on a wheel of about 650 px radius); v11.0.15–v11.0.18 tried other paths and were taken back.
- **The breath cue** (☰): the wheel brightens over 4 s as you breathe in and dims over 6 s out; on in massage by default.

## Albums and Plans

- **Albums** holds whole 5Rhythms waves in album order, each a built-in plan (rhythms from the track titles, Spotify's lengths and links from John's Exportify export): Initiation; Endless Wave Vol. 1 (voice-over, no voice-over) and Vol. 2 (High Energy, Serene), each counted as two albums for their two waves; Vol. 3; Tribe: Tsunami; and Avital Califa's Transitions. Left out: Bones, Trance, Waves, Tongues, Totem and Luna, whose tracks don't name their rhythms. Album files are `Album <name>.wave.txt`, with `spotify_album_url` and, for a wave that starts mid-album, `spotify_album_start` (the track number).
- **Plans** holds John's plans, built in, grouped by kind (dance, massage, lovemaking), and loads a `.wave.txt` from the device. Plans use the Windows app's plan file ("Plan file" in `ref/5Rhythms-ref-app.md`), so one plan serves both apps.
- **Open in Spotify:** ↗ on each album opens its Spotify album (at `spotify_album_start`); on each plan its playlist (`spotify_playlist_url`) or else its first song; on each song in the song list that song. The help line at the top of Albums, Plans and the song list holds a green label (↗ opens …) inside its sentence that opens the first one listed, and the song list has a big **Open in Spotify ↗** button.
- **Playlist links:** the build adds `spotify_playlist_url` to John's plans that have a Spotify playlist (nine on 5 Dec 2026: Manly Fecundity 36, Ancestors 30 and 56, Our Quaker Wave, Finding a Way, Sea to Stillness, Eclectic 1, Encounter 30 (a lovemaking plan) and 69 Love Songs 1). In the repository the links are already in the plan files.

## Marks

Marks are never kept (v11.0, as web 1.3.13): 1–5 in the dance, on a plan or the free wave, and in the sessions last only while the app is open. Nothing is saved or exported; marks saved by earlier versions are deleted on start.

## ☰ (settings)

Settings, its Reset panel and the welcome open from the top of the screen (v11.0.2); Albums, Plans and the song list rise from the bottom. The breath cue for the mode; the free wave's length (the dance) or the session length without a plan; Full screen; how it works; the trademark note ("5Rhythms® is a registered trademark of 5Rhythms Global; this is an independent personal tool, not their teaching"), the version (`Version 11.0.32 (build …)`) with a link to the code and spec on GitHub (`https://github.com/M0JPI/5rhythms-wave`; v11.0.31; the sources of the wheels are not repeated here, they are at the foot of every panel with the trademark note); **Show the welcome 🌈** and **Reset the app ↻**. Reset opens a panel in the app that asks first ("Reset it ↻", "Keep everything"), then clears what the app keeps on the device (settings, clock, the welcome), empties its cache and service worker and loads the newest version.

The **welcome** ("Welcome, Faerie 🌈🧚‍♂️") shows on first opening.

## What it keeps on the device

`localStorage` under the `5rw:` prefix: `state` (mode, plan per mode, clocks, wheel size, free-wave length, breath cue; never marks), `welcomed`, `songsUsed`, `plans` (plans loaded from the device). Nothing is sent anywhere.

## Installing and updating

- **Service worker** (`sw.js`), from v11.0.25: a plain open shows the saved copy at once and refreshes it in the background (stale while revalidate), so coming back after Android has closed the app in the background waits for no network (Android closing it, and the launch splash with Chrome's logo, are the system's and can't be changed); an address with `?b=` (Update, Reset) asks the network first; offline, the saved copy. A new build reaches the saved copy in the background and the Update bar offers it. Before v11.0.25 it was network first. A new build gets a new cache name. GitHub Pages' servers keep a page up to 10 minutes after a new version is published, whatever the browser asks, so the page is always fetched under a new address (`index.html?b=<time>`, v11.0.18), and Update and Reset reload to `./?b=<time>` (the address is tidied back after loading); before v11.0.18, Update could reload the old version and the bar came straight back.
- **Version check:** every build is stamped with `APP_BUILD` (a hash of the page) and writes `version.json`; the installed app compares them at start, on coming back to the app and every 30 minutes, and shows an **Update** bar when they differ. Dismissed with ✕, the bar stays away for that build only and comes back when a newer build is out (v11.0.6). Update reloads into the newest version, keeping the settings; Reset also clears them.
- **The version number** is the spec's (`APP_VERSION` in `src/app.js`): raise it with every change to the spec or the app ("Editing this doc": numbers in the core).

## The repository and the build

`M0JPI/5rhythms-wave` holds:

| Path | What |
|---|---|
| `src/app.js`, `src/page.html` | the app: all its code, and the page with its styles; the build puts the plans and the code into the page |
| `plans/` | the built-in plans and albums (`.wave.txt`, playlist links already added), in build order in `plans/order.txt` |
| `static/` | the icons (192, 512, maskable 512, Apple touch) |
| `docs/` | the public copy of the spec: the core and the reference docs (see below) |
| `build/build.py` | makes `_site/`: `index.html` (one file: page, code and plans), `sw.js`, `version.json`, `manifest.webmanifest`, the icons |
| `build/test.py` | headless Chrome, portrait and landscape: Welcome, Albums, the song list, Plans, ☰, the Reset panel and ▶; fails on any script error |
| `build/public_docs.py` | makes `docs/` from the spec's master copies |
| `.github/workflows/deploy.yml` | on each push to main: build, test, then deploy to GitHub Pages (Source: GitHub Actions); a failing build never reaches the phone |

**To change the app:** clone the repository, edit `src/` (or `plans/`), run `python3 build/build.py` and `python3 build/test.py`, raise `APP_VERSION` with the spec, and push. Watch the run under the repository's Actions tab: a green tick means it is live. Check a visual change in headless screenshots at phone sizes (412×891 portrait, 891×412 landscape) before pushing.

**Plans:** a new plan file goes in `plans/` and its name in `plans/order.txt`; a lovemaking plan needs `shape: lovemaking` in its header, a massage plan `shape: massage`; an album file's name starts `Album `.

**Older copies** (5 Dec 2026, not kept current): a private artifact page (https://claude.ai/artifact/7A2ehSNhSsPZHwj4eyJzcs) and the offline file `5Rhythms Wave phone.html`. The GitHub site is the one to use.
