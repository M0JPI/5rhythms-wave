# 5Rhythms app spec — 5Rhythms Wave

> **Public copy.** The master copy of this spec is kept in John's Claude project; this copy is made by `build/public_docs.py` and leaves out John's to-do, the Windows app's detector procedures and `ref/5Rhythms-ref-detector.md` and `ref/5Rhythms-ref-code.md`.

Version 11.0.51 · 6 December 2026. The core of the spec and its master copy, kept in the 5Rhythms project's library (a copy ships in the app ZIP); the detail is in four reference docs (Part 4). A public copy is in the phone app's repository, `docs/` ("Editing this doc": saving). What changed when: "Version history", at the end.

| Part | Who reads it | What it holds |
|---|---|---|
| **1 For John** | John | what the app does; your to-do; what to ask for and upload; the keys; the screen; Test runs; the loop; the library |
| **2 Every thread** | every Claude thread | the working rules: model check, reading, answering, privacy and sealing, token use, wrap-ups, editing this doc |
| **3 Procedures** | the thread doing that job | one procedure per kind of job |
| **4 Reference** | threads, where a procedure points | an index of the four reference docs: app behaviour and files; Test logs and the detector; old logs, splitting and the code; the phone app |
| **5 Backlog and history** | both | agreed app changes, built and to build; notes; version history |

Each fact lives in one place; elsewhere its section is named in quotes ("Keys"). "This doc" means the spec: this core and its four reference docs; Part 4's index says which doc holds a section.

# Part 1 — For John

## Start here

**Working with Claude here.** The project is one long conversation: ask for what you need in your own words, and Claude picks the procedure and does the job in a thread. Results come in the conversation (Claude asks first before anything over about 15,000 characters), and this doc's `.md` file is sent to you whenever it changes.
- **Model first.** Claude's first line says whether the model selected is the best one for the job ("Every thread": model check). If it isn't, Claude stops there: switch in the model menu and reply **continue**.
- **Cost.** Where a job can be done cheaply or dearly, Claude says so first and suggests the cheaper way; after big work it says in a line what it cost ("Token use").
- **Long chats.** Finish one job before starting the next. When replies slow down or start to forget, say **wrap up**: Claude saves everything, writes a short wrap-up note to the library (`claude/wrap-up-<date>.md`) and gives you a one-line prompt. Paste it into a new chat in this project, for example `Continue from the wrap-up. Read claude/wrap-up-2026-12-01.md and the spec.` After a compaction, check that the first reply says what is done, what is not and what is waiting on you, and say so if it doesn't match what you remember ("Wrap-ups, long chats and compaction").
- **Songs Claude can't find on Spotify.** If a song it wants is restricted, missing or won't play, Claude stops and asks you to search for it, with every missing song in one list so you are asked once. Send back the track links (or say "none"). Claude uses what you send for that wave only: it doesn't take your finds as a taste for those tracks, artists or styles unless you say so ("Every thread": songs Spotify can't find).
- **Upload only what is new:** the library already holds this doc, the app, the training sets, the analysis tools and your latest safe data (`upload_<date>.zip`) ("In the library"). Data goes through P1 Prepare uploads first ("What to ask for, and what to upload").

**What the apps do.** One spec covers two apps: the **Windows app**, which listens, and the **phone app** ("On the phone", below), which runs on plan and clock. Where a section says "the app" without saying which, it means the Windows app. The Windows app listens to what Spotify plays and shows the 5Rhythms wave on Gabrielle Roth's inner Medicine Wheel, with the outer Emotions & Value Wheel's felt-sense and shadow elements around it. Credits, from the centre out: the medicine wheel from Gabrielle Roth, *Maps to Ecstasy* (New World Library, 1989); the felt-sense sensations ring inspired by Kelsey Blackwell, *Decolonizing the Body* (New Harbinger, 2023); the shadow ring from Gabrielle Roth, "Body and Soul", New Dimensions interview with Michael Toms (program 2704, 1998). It chooses each moment's rhythm in the trust order below, and the footer under the rhythm says which one it is using:

| Trust | Footer shows | Comes from |
|---|---|---|
| 1. Yours | From your mark: … | 1–5, or Enter on a guess or the end-of-track prompt |
| 2. Named | From track title: … | a title naming exactly one rhythm |
| 3. Planned | From wave plan: … | the active wave plan |
| 4. Listening | Listening (heard in library): … | the detector, steered by earlier plays of the track (and by a Raven or Roth album's place) |
| | Listening (best guess): … | the detector alone, on a track not heard before |
| | Listening… | no guess yet |

"…" is the sound measured: energy · pulse · bpm. Listening goes by these, and they're shown with the other sources too.

Your marks are the only thing it treats as certain. Listening is a guess that gets better with more plays and more marks.

**When dancing, the few things that matter**
- Press **1–5** when the rhythm changes or the screen is wrong, and **Enter** when the guess is right. Marks are what improve everything else. When you're sure, 1–5 is better than Enter even on a right guess: it is a clean label for training (Enter is kept apart; see "Keys").
- **0** clears the playing track's marks and confirmations; **Backspace** removes the one that applies now.
- **W** chooses a plan, **C** shows its plan check, **H** shows every key, **A** the Analysis page, **U** the next display.
- Without a plan, the bottom map is a 50-minute free wave. It is saved in `data\waves` and can become a plan.

## What to ask for, and what to upload

Ask in your own words; Claude picks the procedure. **Data goes through P1 Prepare uploads first** (`Prepare uploads.bat`; "Prepare uploads"): add what it writes in `data\uploads\<date>_<time>\` to the library (the safe `upload_<date>.zip` of the whole `data` folder, replacing the older one, and any new training set), so a thread reads it there; below, "upload `upload_<date>.zip`" means a newer one than the library holds. Never the raw `data` folder, never the raw `data` folder, Test logs or `_all_summary.txt` reports. The sealed set it writes to `data\sealed` stays on your computer. `data\library.txt` is the track library itself; `library summary.txt` beside it is its readable overview.

| You want | Say, for example | Upload |
|---|---|---|
| An app change or fix | "Build D4 Detector v4", or what you did and what you saw | screenshots; data only as P1 Prepare uploads makes it (`upload_<date>.zip`, or one safe file) |
| A wave plan from the whole library | "The best 50-minute wave from my library" (Claude asks: adventurous or trustworthy, length, where from, fresh or favourites) | `upload_<date>.zip` (it holds `library.txt`) |
| A wave plan for an album | "A 45-minute plan from Tribe" (anything about the dance) | play it once in Test, run Prepare uploads, add the new training set to the library, and upload `upload_<date>.zip` (it holds `library.txt` and `library summary.txt`) |
| A wave plan from a playlist | "A plan from my Sunday playlist" | as for an album: play it once in Test, run Prepare uploads, add the new training set, upload `upload_<date>.zip`. Danced it already as a free wave? Use the free wave instead. In the Exportify export already? Nothing more is needed for a first plan (v8.3; weaker, from Spotify's figures) |
| A better plan after dancing it | "Revise the Tribe plan" | the `.feedback.txt`, the `.wave.txt`, `library.txt` |
| A plan from a free wave | "Make this free wave a plan" | the free wave file from `data\waves`, `library.txt` |
| Names for unnamed tracks | nothing: Claude does it unasked when an upload has them | |
| New Test logs made into a training set and a sealed set | P1 Prepare uploads does this; ask a thread only for what its report leaves to settle: "Settle this prepare report" (and any truth fixes, e.g. "River Town is Flowing throughout") | `prepare_report.txt` and what it names. Afterwards, add the new **training** ZIP to the library (never the sealed ZIP) |
| How good the detector is, and what would improve it | "How good is v3 on this music?" | nothing (the training sets and tools are in the library). Never raw logs, `_all_summary.txt`, `library.txt` or a sealed ZIP |
| A check that a long Test run went well | "Check this Test run" | the `run_check_<date>_<time>.txt` P1 Prepare uploads writes. For a summary already made, `Prepare uploads.bat --file <its _all_summary.txt>` writes the run check |
| What to collect or mark next | "What should I collect next?" | `library summary.txt` |
| Rhythm tags (and vocals guesses) for the library | "Tag the library" (which albums, if not all) | `library.txt` (and `marks.txt`); save the `rhythm_tags_<date>.txt` you get in `data\imports`, then restart the app (it moves to `data\imports\old` once merged) |
| Cultural tags for the tracks still without one | "Tag the rest more deeply" (dearer: a few searches per track) | `library.txt` (or the last `rhythm_tags_<date>.txt`, which lists them); save the new tags file in `data\imports` and restart |
| To carry on in a new chat | "wrap up" in the old chat, then the prompt it gives in the new one | nothing |

## Keys

- **1–5:** mark the rhythm from here on (your marks win over everything). A press replaces every later mark on that track; a press at the same place as a confirmed mark replaces it as a mark you chose (no longer `confirmed`).
- **Enter:** yes, that's right: the rhythm listening shows becomes your mark from where it began on screen (as if you had pressed its number). While the end-of-track prompt is showing, Enter saves that track's whole shown order as your marks; Esc dismisses the prompt. Such marks are written `2:10 chaos confirmed` in `marks.txt`. They work like any mark on screen, in plans and in the library, but for training and scoring they are kept apart, because confirming only the guesses that were right flatters the detector ("Detector": how confirmations are used). Only marks chosen with 1–5 are clean labels.
- **Backspace:** remove the mark that applies now (in the plan session too).
- **0:** reset the playing track: every mark on it, confirmations included, goes from `marks.txt`, the library entry (re-chosen from the next-best source at once, so the album map follows), this play's marks in the plan session (so the plan map follows), and any end-of-track prompt for it. Tested by T7.
- **Shift+0:** forget what listening has heard in the playing track (its heard votes). Marks are kept.
- **Shift+1–5:** rate the playing track 1–5. **T:** tag it (comma-separated). **V:** its vocals, most likely first (v7.4; this order from v8.5): the track's own guess (a chat's, a title's, or yours), then the others by how many library tracks have each, then unknown; a guess not yet yours becomes yours on the first press, and the order holds for the track while you press. With no guess and an empty library: sung, no words, voice-over, unknown. The pop-up says only the new value ("no (English) words" for none, v9.1; the footer keeps "no words"), and the library is saved 2 s after the last press, so it answers at once ("Track library": vocals). **J:** one journal line.
- **W:** choose a plan (W only chooses: C shows the plan check).
  - While a track is playing that is in 1 or 2 plans: the next plan that has it, then off; in 3 or more, a list of just those plans (the next track closes it).
  - While nothing plays (paused or stopped): a list of every plan, those with the track on screen first (when its title is known), then the rest A–Z (Up/Down or W to move, Enter or click to follow, Esc closes; playing closes it).
  - On a track no plan holds, it says what is building ("Building the free wave (no plan has this track). Pause to see every plan.").
  - Turning a plan off writes its feedback and pauses picking by track until W is pressed again.
- **The W button** (top right) shows the plan ("W  Plan: …", without a "(31 min)" from the plan file), or what the bottom map follows: "W  Album wave: <album>" or "W  Free wave" ("W  Free wave 2" from the second wave); "W  Plan: off" only when there is neither.
- **Picking by track** (settings.txt `auto_plan`, default on): when a playing track (not a paused one) is in a plan, the app follows that plan without W, switching from the active plan if that one doesn't have the track.
  - With several plans holding the track: the one the earlier tracks fit best, then the one where it is song 1, then the most recently changed file.
  - Plans that share their first songs are told apart later: when a later song is in only one plan, or follows the songs played in only one, the app switches and carries the songs already played into that plan (no feedback for the wrong one).
  - A plan chosen with W or the list stays while it has the track. The check isn't shown automatically.
- **C:** the plan check for the active plan. While it is showing, any key but W, or a click, only closes it; the plan runs underneath.
- **D:** detection: Auto Detect / Manual / Off / Test. In **Off**, 1–5 only change the screen for this session: nothing goes to `marks.txt`, the library, the plan session or the feedback, the footer reads "Your choice (D Off: not saved as a mark)", and 0 and Backspace clear only those choices, never stored marks. One encounter (page 3), massage and lovemaking switch to Manual when they start and back to Auto Detect when they end (v8.9; "How the app chooses the rhythm"), except in D Test, which stays D Test whatever E chooses (v10.4).
- **Shift+D:** the listening detector, in turn: v3 (trained on training sets v1.2, 2 and 3; the default from v7.2), v2 (trained on set v1), v1 (the old hand-set prototypes); kept in settings.txt `detector`. Every one that loads runs blind either way (the Test log's `blind_v1`, `blind_v2`, `blind_v3`). The first start of v7.2 moves an existing `detector: v2` to v3 once, with a pop-up saying so (settings.txt `detector_default` records it); a Shift+D choice after that sticks.
- **E:** mode, in turn: automatic (encounter on the sites in settings.txt), encounter with music, one encounter (page 3), **Rhythm Massage**, **the Rhythms of Lovemaking**, the dance (the two sessions from v10.0; "Display and the A page"). **Shift+E:** in massage or lovemaking, start the session again from the beginning. **Right / Left** (v10.3): there, the next massage step or lovemaking rhythm, or back to the start of this one (within 5 s of its start, the one before); on the clock the session jumps there, and on a plan it runs that far ahead of or behind the music until the song changes, then follows the music again. **B:** the breath cue (v10.0): the wheel brightens over 4 s as you breathe in and dims over 6 s as you breathe out, six breaths a minute; on in massage, off in every other mode, and B turns it on or off for the mode you are in (for this run of the app).
- **U:** next display, U0 → U1 → U2 → U3 → U4 → U0 ("Display and the A page"). **A:** the Analysis page (also the "A  Analysis" button, top right; A, Esc or a click elsewhere closes it). **H:** every key (the "H  Help" button).
- **F11 / F:** full screen on the screen the window is on (Esc leaves it). The window's place, size and full screen are saved in settings.txt (`window_position`, `window_size`, `window_full_screen`) when the app closes, and it opens there next time. While an edge is dragged the picture stretches to fit, and the screen is laid out again once the size has held for 0.15 s ("Code map": layout).
- **Scrolling:** the help (H), the plan check (C) and the plan list (W while paused) are full-screen overlays that scroll when they don't fit: mouse wheel, Up / Down, Page Up / Down, Home / End, with a scroll bar. In the plan list these keys move the selection and the list follows it; in the plan check they scroll and any other key closes it.
- **Pop-up messages** (toasts in the code): short notes above the rhythm buttons for a few seconds, e.g. "Display U1: colours", or the list of things to change when D Test starts.

## Display and the A page

**Approved by John, 29 Nov (v5.4):** all five display modes outside Test (U0–U4), D Test's boxes, and the halo.

**The icon** (v8.5): Chaos's circled spiral from the wheel, in Chaos's colour on the plum disc, in the title bar and the taskbar (and on the EXE). The app runs in Python's `pythonw.exe`, so on Windows it gives its window the icon file itself and its own taskbar identity (the app's ID, its icon, and a relaunch command pointing at the desktop launcher when that started it), so the taskbar button shows the spiral, not Python's; the smallest sizes draw the spiral with fewer turns so it still reads. **A desktop icon without the shortcut arrow:** run `Make desktop launcher.bat` once; it builds `5Rhythms Wave.exe` on your desktop with Windows' own C# compiler (nothing downloaded), a real program rather than a shortcut, so Windows draws no arrow. It starts the app from the program folder without a console window, or runs `Run 5Rhythms Wave.bat` when Python needs setting up or updating; run the .bat again if you move the folder.

**At start** (v8.3): the wheel shows at once, in the place it keeps, with "Loading the track library…" under it in faint grey; the rest of the screen joins it when the library has loaded. Nothing on the wheel moves when it does.

**In the encounter modes** (v8.6; E: encounter with music, and one encounter; from v10.0 lovemaking too): each particle is drawn as a sperm, a small oval head and a thin tail that waves behind it (`dancer.sperm_shape`), in the particles' colour and brightness, swimming the way the rhythm moves it, with no trails (trails would smear the tails into ghosts). The head turns smoothly (about 0.2 s, `Particles._swim`), so a Staccato stroke straight back doesn't flip it, and a near-still one keeps its heading; only the tail moves, at 2–4.5 waves a second, faster when it swims faster. In the encounter modes the sperm are the focus: Stillness doesn't thin or dim them as it does the dots, and they turn to face the wheel. **Stillness makes the whole wheel the egg** (`Visual._egg`, `egg_grains`): a rough, granular sphere's surface round the wheel's rim, lit from the top left and in shadow at the bottom right, muted so it stays a backdrop, with one larger sperm's head against it at the top right and its tail waving out (the form of a micrograph of a sperm at an egg, in the app's own colours). The surface is a fixed pattern from its own seeded generator, drawn once per size and only faded in and out over the usual 2 s, so nothing in it moves; the spectrum halo fades under it. Every other mode keeps the glowing dots and trails.

**Encounter text layout** (v8.6). Page 3 (one encounter) and the combined text (encounter with music) put their lower sections side by side where that gives clearly larger text (two text steps or more): page 3 pairs "The shadow in the bed" with "Rules of the wave", and "Watching" with "A query to hold"; the combined text keeps the cue and the encounter's body full width, then pairs "Five doors of one body" with "The shadow · the way back", and "Where the feelings move" with "A query to hold". Text in a column wraps by measured width (`wrap_px`). The panel's fitting chooses one or two columns and one text size per panel, for every rhythm (`cols_by_fit`). **With U4's box** in either encounter mode, the box has its proper U4 form (no checks outside Test, the measures beside Pitch), and the text is fitted to the space above it (`encounter_box<rows>`, `both_box<rows>`); the footer's two lines sit just above the box, in one size that fits the width; with music, the dance quote gives its room to the text and the consent line moves to the foot, under the box. The combined text still scrolls if it can't fit at its smallest size.

**Massage and lovemaking** (v10.0; E). Two sessions after Gabrielle Roth, *Maps to Ecstasy* (1989), in the words of John's companion posters (`posters\` in the ZIP, CC0; nothing from the book itself beyond one short quote).
- **Each runs on its own clock**, not on a track: it starts when you enter the mode (Shift+E starts it again), runs while music plays or while nothing reports a track, and stops while the player is paused. Lengths: settings.txt `massage_minutes` and `lovemaking_minutes` (30 each, from v10.0.1).
- **The map is the session's own:** Rhythm Massage shows the route of the hands (hold the feet; one leg, then the other; the back and the hands; the neck, then turn; the front, the face last; a hand on the belly), about 54% Flowing, 6% Staccato, 9% Lyrical, 31% Stillness, with no Chaos. Lovemaking shows Roth's wave: Flowing 35%, Staccato 20%, Chaos 15%, Lyrical 12%, Stillness 18%, with the posters' gold starburst on the crest of Chaos, the moment of surrender. The right label gives the minutes ("23 of 30 min").
- **The wheel follows the map** in D Auto and D Manual (entering a session switches to Manual, leaving it back to Auto, as one encounter does); in D Test it listens. 1–5 mark the session: in massage a mark holds until the next step of the route, then the route carries on; in lovemaking a mark holds until the next, and after your last one the wave still completes within the session, as in one encounter. Backspace removes the mark now, 0 clears them. The marks are never kept, and nothing records that a track played or when (no `marks.txt`, plays, dates, heard votes, plan feedback or free wave). **V, T and Shift+1–5 are kept** (v10.2): the track's vocals, tags and rating go to the library as in the dance, so later massage and lovemaking plans can use them. A track has one rating for every mode, so to say a song is wrong for massage, tag it (`not for massage`) rather than rating it low, which would drop it from dance plans too. In one encounter all three are still refused.
- **Plan first, the clock as the fallback** (v10.1): while the playing track is in a plan for this session (`shape: massage` or `shape: lovemaking`), or in the plan chosen with W, the session follows that plan. Its time is the plan's (where the song starts in it plus the position in the song), so pausing, skipping and seeking keep the route with the music; the map is the plan's rhythms across its real length, labelled "plan · <name> · song 2 of 8"; a massage plan's `steps:` set the step on the panel; and a mark holds until the plan's next change. A plan the dance picked by track isn't followed unless its shape matches. On a track no such plan has, or with no music, the clock runs the route from the same point, with a pop-up each way. W shows the plan followed, or "Plan: off (the clock)". Still read-only: nothing is written to the plan's feedback.
- **The panel**, laid out as page 3: massage shows the step of the route (its six steps across the top, the step now lit), what the hands do in the rhythm now, one of Roth's essentials (atmosphere, attitude, awareness, saying yes to every part), a query, a line for the step (Roth's from "Rhythm Massage" for feet, legs, neck, front and belly; Whitman's "If anything is sacred, the human body is sacred." for the back), and at the foot the consent line from the poster. Lovemaking shows the rhythm (SLOW · BUILD · SURRENDER · CHERISH · REST), its phase, the wave rhythm by rhythm, one of "Making room for the wave", a query, a line of Roth's for the rhythm now (from "The Rhythms of Lovemaking"; Staccato has "The rhythms are the language of lovemaking."), and its consent line; in Chaos the starburst and "The sun on the crest of the map marks the moment of surrender." The footer says where the rhythm comes from ("From the massage route.", "From Roth's wave.", "From your mark.", "From the wave after your mark.") and the keys.
- **The particles:** massage keeps the dance's glowing dots; lovemaking draws the sperm, and Stillness makes the wheel the egg, as in the encounter modes.

**On the phone** (the phone app; detail in `ref/5Rhythms-ref-phone.md`). A web app at https://m0jpi.github.io/5rhythms-wave/, installable from Chrome, built from John's public repository `M0JPI/5rhythms-wave`. A browser can't hear Spotify, so it runs on **plan and clock, taps**: start a plan's first song in Spotify and tap ▶ together, and ♪⏭ or the song list puts the wave back with the music. It has the same wheel, map, panels and modes as the Windows app (the dance, Rhythm Massage, and the Rhythms of Lovemaking as a switch on the dance), Albums (Roth's whole waves), Plans (the same `.wave.txt` files), Open in Spotify links, and a free wave of 30 minutes by default. Marks are never kept. Nothing is measured or listened to, so the detector, the library, Test runs and feedback files are the Windows app's alone.

**What takes the rhythm's colour:** the particles, the halo lines round the wheel, and the glow round the centre. The wheel's sectors and the bottom map keep their fixed colours. The particles move the same way in every mode; only their colour and brightness differ.

**Display modes** (U, or the A page; settings.txt `display_mode`). The app always starts in U1 with D Auto; D Test starts in U4, and leaving it goes back to the display before.
- **U0 Steady:** those three parts in the rhythm's own colour, unchanging. The cues are off.
- **U1 Colours** (under U2–U4 too): lighter when the music is loud and deeper when quiet (energy), more saturated when the pulse is steady and washed when it is free (`steady_30`, else `pulse`). Each is taken as its rank among this session's last 5 minutes (`dancer.Norm`; 0.5 = typical), so typical music is exactly U0's colour; above typical the colour goes beyond U0's saturation (past full saturation it is purified toward mid-lightness), and lightness never goes to white. The particles' brightness rises and falls once per folded beat (`bpm_folded`), as deep as the pulse is clear; no pulse, no breath.
- **U2 Cues:** U1 plus at most two of `dancer_cues`: `onsets` (onset rate as how many particles show), `brightness` (by its rank: the halo lines and the centre's glow turn up to 35% toward a cool white-blue for a bright sound, cymbals or high voices, and toward amber for a dark one, low drums or drones), `bass` (a glow at the top of the wheel, the halo's bass side), `melody` (melody height as particle altitude in Lyrical). Choosing U2 turns back on the last two cues used in U2 (`dancer_cues_last`); U0 turns the cues off. In U2 a third cue goes to U4 instead (U4 shows every measure). On the A page cues can also be turned on in U0, U1, U3 and U4, for their labels only (a third replaces the oldest).
- **U3 Guess:** U1 plus the guess waterfall alone, slightly transparent (alpha 150 of 255, `SUBTLE_ALPHA`), in the place and size it has in D Test's U3 box, with "Guess" above and "flowing" / "still." under it. Nothing else of the box shows, so the panel text keeps its size and place; it is drawn before the panel, so text stays on top.
- **U4 Measures:** U1 plus the analysis box at the bottom right in any detection mode, D Off included: in Test with the checks, otherwise without them (Level, Spectrum, Pitch, the measures and the guess). Outside Test, `analysispage.Feed` keeps the last 2 minutes for U3 and U4 (nothing is logged).
- **Cue labels** (`cue_labels`, in any of U0–U4) switch the footer's measures on and off together: energy, pulse and bpm (`bpm_folded`), then the values of the cues that are on, always in the order onsets, brightness, bass, melody (e.g. "· onsets 3.1/s · bass 0.41"); turning cue labels on with no cue on says so in a pop-up. The order follows the 29 Nov analysis: onset rate marks Stillness best, the upper bands (brightness) tell Chaos from Flowing, bass against the album's baseline tells Lyrical from Chaos, and melody added little.

**In D Test** the boxes move up one: U0 shows nothing (switching to Test still lists anything to change in its pop-up); U1 the subtle guess alone (as U3 outside Test; no checks on screen); U2 the checks, Level, Spectrum and Guess; U3 adds Pitch; U4 the measures too. What the box holds: "On screen in Test".

**Halo (U4):** the lines round the wheel are the spectrum, bass at the top and treble at the bottom, mirrored left and right; they show its shape (each band against that second's mean band), on a scale that follows its own 5th–95th percentile over about 4 s, so playback level doesn't lengthen them.

**Rhythm tags on screen** (v6.1; "Track library": rhythm tags). Each tag shows the rhythm it gives **for the part of the track playing now**, in that rhythm's colour, saturated as far as its confidence (grey at 0, the rhythm's full colour at 1; `Visual.tag_colour`), at one lightness that reads on black. Where the tag changes later in the track, `+` and the confidence again follow, coloured by the **next** section's rhythm: "cultural Flowing 0.95 · cowork Flowing 0.80 + 0.80" (the last 0.80 in Staccato's orange). The same pieces (`tag_pieces`) are used in both places:
- **Not in the box** (from v7.8): the box's one label line holds the baseline, the vocals and the guess labels ("On screen in Test": measures and guess); the rhythm tags show in the footer only.
- **In the footer, while listening, in U2, U3 and U4**: after energy, pulse and bpm (and any cue labels), in the footer's own font and size. In U2 and U3 not with any other source (a mark, a title or a plan already says the rhythm). **In U4 always** (v8.5), whatever the source, and kept readable: where they don't fit beside the footer's text, the cultural and cowork tags go without the vocals, and then they take the place of the second line's help text ("Press 1–5…"), before any tiny form.
- **Vocals** (v7.5; "Track library": vocals): after the tags, in gold saturated by its confidence: "vocals sung 0.60" for a chat's guess, "vocals voice-over" for yours or a title's (no number). In the footer they show in U2, U3 and U4 **whatever the rhythm's source** (a mark, title or plan included, when the rhythm tags themselves don't show), and on the box's label line; **in D Test** (v9.0) the footer shows them in every display, U0 and U1 too, while Cue labels are on, and not at all while Cue labels are off (the box's label line is unchanged); a track with vocals unknown shows nothing. Short form "voc v-over" ("voc no words", "voc sung"), tiny "vo" ("nw", "sg").
- **Narrow space:** the footer (v7.6) tries the full and short forms on its first line, then on its second (after "Right? Enter keeps it…"), then the rhythm tags on the first line and the vocals on the second, and only then the tiny form; where nothing fits, the tags aren't drawn. In U3 the footer's tags stop 16 px short of the faint guess at the bottom right, so they never run into it.

**The A page** holds, in this order: the toggle buttons on the title's line (the display mode, one button that cycles, naming the box in D Test, e.g. "U1  Guess"; the four cues; "Cue labels"); "Display" (Colour, Halo, U the key, then U0 Steady, U1 Colours, U2 Cues, Cue labels, U3 Guess, U4 Measures, In D Test); "The analysis box" (Level, Spectrum, Pitch, Measures and their letters, guess, shown, blind, baseline, rel); "The checks" (what each checks, with its result now beside it: good, to change, a hint, not known yet); "Options in settings.txt". One label column runs through the whole page; where the window is wide enough, the checks' results sit in a column on the right, level with their notes, otherwise under them. It scrolls like the help. The text is in `analysispage.py` (`SECTIONS`, `CHECK_NOTES`, `OPTIONS`): change it there when what it describes changes.

## Before a Test run (D → Test)

- **Spotify:** quality Very High or Lossless, Auto adjust off, volume 100%, Crossfade songs off, Automix off; Gapless can stay on, and Normalise volume stays on at its current level (every loud capture so far has it on, so switching it would make a new kind of capture). **Windows:** mains power, battery saver off, lid set to do nothing. The Test box (bottom right) checks these: fine is grey-green, anything to change is white on red, and switching to Test lists it.
- **Spotify's own volume slider at 100%.** The app can't read the slider, so it judges it by the level heard: after a minute of Spotify on the Realtek, the volume check goes red more than 15 dB below the Realtek's usual level ("Spotify sounds quiet: check its own volume slider"), shows a quiet amber hint past 10 dB, and clears within about 15 s of turning it back up. Any music below −30 dB is flagged as too quiet for a training log. Details: "On screen in Test".
- Play on the Realtek (settings.txt `test_output`), one album start to finish.
- **A** opens the Analysis page: what every label means, and each check's status now.
- The report `data\tests\test_<date>_<time>_all_summary.txt` can be opened at any time while Test runs (it shows sealed results, so it never goes to a thread).

## The loop (how plans and the detector get better)

1. **Collect (app):** play the album once in Test mode (D → Test). The `.jsonl` log holds per-second sound features; marks and records travel with it. Every play also updates the track library (`library.txt`) and its overview `library summary.txt`: in Test, its sound features and scores; a heard vote only from plays outside Test (v6.2).
2. **Plan (thread):** upload the album's log (or its part files) and `library.txt`. Claude writes a `wave_plan` text file (`.wave.txt`), borrows from the library only where the album can't fill a rhythm, and lists gaps honestly. Each song carries its `spotify_uri`, found with the Spotify connector's search.
3. **Playlist:** the Spotify connector can search but can't create playlists, so John makes it. Either open the `.wave.txt` in **Notepad++** (it makes `spotify:track:` URIs clickable), or copy the URI list Claude gives at the end of the plan and paste it into a new playlist in the Spotify desktop app (Ctrl+V into the playlist pastes the tracks, in order).
4. **Dance (app):** put the plan in `data\plans` and play its first song (or pick it with W); C shows the plan check. The app shows each song's planned rhythm and the whole wave on the bottom map. Press 1–5 wherever it feels wrong (Enter where a guess is right); Shift+1–5 rates the song; T tags it; J writes a journal line.
5. **Feedback (app → thread):** the app writes `<name>.feedback.txt` and updates the library; upload it with `library.txt` and ask for a revision. A wave danced without a plan is saved as `data\waves\free wave <date>_<time>.txt` in the same form, and can be turned into a plan.

John's marks (and confirmations) from these waves become his own labelled group ("G" for non-Mirrors music) for training the detector, with sealed tracks filtered out first.

**For the detector:** new Test logs go first to a split thread, which cleans them and makes the next numbered training set and sealed set ("Splitting Test logs"). John adds each new training ZIP to the project's library, so every thread can read the training sets without an upload; detector threads work only from them. The sealed sets stay out of the project, on John's computer, unopened until the one sealed evaluation.

## In the library (the project's files)

- **This doc**, `5Rhythms-app-spec.md`: the core of the spec, the master copy (a copy also ships in the app ZIP); and its four reference docs, `ref/5Rhythms-ref-app.md`, `ref/5Rhythms-ref-detector.md`, `ref/5Rhythms-ref-code.md` and `ref/5Rhythms-ref-phone.md` (Part 4).
- **The wrap-up note**, `claude/wrap-up-<date>.md`: where the last chat stopped, and the prompt to carry on. Only the newest is kept.
- **The app:** the latest `5Rhythms_Wave_Windows_v<version>.zip` (now v9.1).
- **Training sets:** `5Rhythms_training_set_v1.2_2026-11-29.zip`, `5Rhythms_training_set_2_2026-11-29.zip`, `5Rhythms_training_set_3_2026-11-30.zip`, `5Rhythms_training_set_4_2026-12-01.zip`, `5Rhythms_training_set_5_2026-12-01.zip`, `5Rhythms_training_set_6_2026-12-02.zip` and `5Rhythms_training_set_7_2026-12-02.zip` ("Sets so far"). Add each new one; remove an edition it replaces.
- **Analysis tools:** the latest `5Rhythms_analysis_tools_<date>.zip` (now 2026-12-04: M3's `python -m analysis.spotify`; 2026-12-01b, v8.0, added L3's `peak_db`, `floor_db` and `play_end` as columns; v7.3 the cross-level comparison and the logged rhythm tags).
- **The 29 Nov detector analysis:** `detector analysis-2026-11-29.md`, with its figures `heat_raw.png`, `heat_album_rel.png` and `separation_strips.png` (and as a page: https://claude.ai/artifact/7ZMDSprtc7NpPtbWFwLZtW).
- **The 1 Dec detector analysis:** `claude/detector-analysis-2026-12-01.md` (the `_lf` measures on C1 The level pair; text only).
- **Your Spotify playlists:** `spotify_playlists.zip`, an Exportify export (2 Dec 2026: 68 playlists, 7,339 tracks with Spotify's figures; "Spotify playlist exports"). Replace it with a fresh export when your playlists change.
- **Background:** `5Rhythms-handover-from-Gay-Eldership.md`, the handover into this project; where it and this doc differ, this doc holds.
- **Your data:** the newest `upload_<date>.zip` from P1 Prepare uploads (safe: no sealed results, encounter sites or private tracks). Add each new one and remove the one it replaces. Threads use it instead of asking for an upload, and ask for a newer one only when the job needs plays, marks or feedback since its date, saying which. Detector threads use a training set's `library_training.txt`, never its `library.txt`.
- **Never:** the sealed ZIPs (keep them on your computer), raw Test logs or `_all_summary.txt` reports. Every thread starts with the library and the project's memory, so anything there reaches detector work.

# Part 2 — Every thread

## Every thread

- **Model check first.** Before any tool use beyond reading this doc and the wrap-up note, say in one line whether the model selected is the best Pro model for the job:

  | Job | Best Pro model | Effort |
  |---|---|---|
  | App change or fix, backlog item; splitting Test logs; detector analysis; re-organising this doc; anything that decides what is sealed or private | Opus | Medium (High for a detector analysis or training a new detector) |
  | Wave plan (album, playlist, revision, free wave to plan); tag the library; check a Test run; what to collect next | Sonnet | Medium |
  | Track names for unnamed tracks; a short factual answer about the app or this doc; a doc-only wording change | Sonnet (Haiku is enough for a one-line answer) | Low |

  - **The best one is selected:** say so in that line and go on.
  - **It isn't** (a dearer model than the job needs counts too, because it spends John's usage): **stop** after that line, naming the model and effort to choose and why. No reading of code or data, no tool calls, no partial work. John switches and replies **continue**; the thread then starts the job as first asked, without checking or asking again.
  - **He replies continue without switching:** do the job on the model selected, and say once what that may cost (more usage on a dearer model, more risk of a missed rule on a cheaper one).
  - Effort can't always be seen from inside the thread: name the effort to choose, and don't claim to know the one selected. A request covering two jobs takes the more demanding one's model. A wrap-up is done on whatever is selected, without a check.
- **Read what the work needs.** This core, all of it, then only the reference docs the job's procedure names on its **Reads** line (Part 4); a Windows app change reads `ref/5Rhythms-ref-app.md`, `ref/5Rhythms-ref-detector.md` and `ref/5Rhythms-ref-code.md`, a phone app change `ref/5Rhythms-ref-phone.md`. `project_read` returns a whole doc, so read each once per chat, and not again after your own edits or after a compaction unless the next step needs something the summary lacks. Follow the procedure the request calls for; where this doc and John's request disagree, say so and follow the request.
- **Answer first, reasons after.** Give the file or the finding first. Say what you are sure of and what you are guessing. Ask at most one question before starting, and only if something needed is missing; a plan request is the exception ("Plan questions").
- **Language and length.** British English; John's times are UK time (Europe/London). Results go in the conversation; before an answer over about 15,000 characters, ask whether he wants it in the conversation or as a library doc with a short summary.
- **Removing library files.** Before telling John to remove or replace a file in the library, check that no job in "Your to-do", the wrap-up note or the backlog still needs it, and name what replaces it. Never ask him to remove the newest of a kind ("In the library") unless a newer one replaces it.
- **Files.** Unzip each ZIP into its own new folder. Keep your own scripts in another folder, and run Python on uploaded data with `python -I` (an interpreter loads code from its own folder).
- **Reports with pictures.** Library docs are text only, so a report with charts or heat maps also goes out as a **private artifact page**: one HTML page with each figure in place and a caption saying what it shows, published from files with the images beside `index.html`, so the figures open full size. It starts visible to John only; he shares it from claude.ai if he wants to. Put its link at the top of the library doc and beside each figure's section, so later threads can find it; the page is a copy, so republish it when the doc changes. Example: the 29 Nov analysis, https://claude.ai/artifact/7ZMDSprtc7NpPtbWFwLZtW.
- **Privacy and sealing.** Never quote encounter sites. Never open a sealed set, never put one in the library, and never use sealed-track data for the detector ("Sealed test set"). Every thread starts with the library and the project's memory, so what one thread writes there, all later threads see: never write blind results on sealed tracks (from a Test summary, plan feedback or heard votes) into memory, the library, this doc or a wrap-up note. A run check reports only what is usable, and leaves sealed tracks' agreement out.
- **Unnamed tracks, unasked.** If anything uploaded has unnamed tracks (Bandcamp and other pages tell Windows only the page title), look up the tracklists and give John a `track_names.txt` alongside whatever else was asked for ("Bandcamp and other unnamed tracks"). It goes in the app's `data` folder and is read again when it changes, so no restart is needed.
- **Corrections.** Own them plainly. When John corrects a fact (as with "the overnight runs were on the Realtek"), recheck the finding it touches before going on.
- **Visuals:** nothing on screen shakes, and no text is doubled or ghosted (John's eyes). Check new drawing against this, and against overlaps, by looking at short headless screenshots of the app in the display and detection modes it appears in, before handing over ("Token use": screenshots); new text goes in black space, never by growing a box or shrinking a waterfall.
- **Songs Spotify can't find (v8.5.1).** When a song a plan, a wave or a tag job needs is restricted, empty, not playable or not found by one search per song, **stop and ask John to search for it**: don't swap in another track, don't guess a URI, and don't leave a gap unsaid. **Bunch the asks into one stop:** finish every search the job needs first, then give John one list of what is missing (title and artist, one line each, with what the slot needs: its rhythm, length and place in the wave), and ask him to send the Spotify track links, or to say "none" or name a substitute. Don't stop at the first missing song; do the work that doesn't depend on them, and use his answer to finish. A link he sends gives its title and artist (the oembed page `open.spotify.com/oembed?url=<link>` often does when the connector can't); its artist, length and tempo may be missing: say which figures are assumed and ask him to check them. **John's finds aren't his preferences:** a track he links or names is for that job only. Don't take it as liking that track, artist or style, don't weight later plans toward it, and don't save it to memory as a preference, unless he says so ("I like these", "use more like this"). The same goes for his accepting or rejecting a list: it settles that list only.
- **Keep this doc current.** When a thread learns something every later thread needs (a new fault in logs, a new rule, a finding about the detector), it says so and offers the change ("Editing this doc").

## Token use

John wants his plan's usage spent well: advice **before** work when a choice changes the cost, and a short **review** after big work. Measured on the 29–30 Nov app chat (v5.3 to v6.2, 179 requests): about half the cost was context re-read at every request, a fifth was shell commands (each a request, long outputs staying in the context), and most of the rest was reading this doc whole and one full retype of it.
- **Fewer, bigger steps.** Every tool call re-reads the context: do several things in one command or script, never poll or wait in a loop, and don't re-read what is already in view.
- **Keep outputs small.** Filter and summarise (counts, the lines that matter); never print a whole log, file or test run into the conversation.
- **Never retype a long file:** edit it in place (output costs about five times input). To restructure one, move its sections with a script and rewrite only what changes.
- **Tests:** while iterating, the tests that touch the change; the whole suite once, before handing over; none for doc-only changes.
- **Screenshots and images** only where the look is the question. After a visual change, take the short screen checks (a few shots at one or two sizes, in the modes the change shows in); long runs across many sizes only when John asks (4 Dec 2026).
- **One thread per job.** Parallel threads each load the whole context: don't split an app change into threads for code, tests, screenshots and the doc.
- **Routine jobs at lower effort:** run checks, track names and summaries don't need the effort an app change or a detector analysis does.
- **Before work:** when a request has a cheap and a dear way, say so in one line before starting, with a rough size (small: a few requests; medium: tens; large: a hundred or more) and the cheaper option, e.g. "screenshots to check (medium) or trust the tests (small)?". Ask only when the answer changes what gets done; otherwise take the cheaper way and say so.
- **After big work:** one or two lines on what it cost and what would have made it cheaper; where the session can show its usage (an "explain usage" skill or a usage page), use it.

## Wrap-ups, long chats and compaction

The project is one long conversation, so Claude.ai will compact it: earlier turns are replaced by a written summary. What the summary leaves out, or gets slightly wrong, is gone, so anything that matters is kept where it survives.
- **Survives:** the library (this doc, the wrap-up note, the app, training sets, tools), the project's memory, and every file already sent to John.
- **Doesn't:** files in a working folder never sent or saved, a plan for the next step, the exact wording of earlier decisions, and what a script printed.

**When John says "wrap up"**, or when the chat is long or about to compact (say so in one line, with what it costs: more usage per reply, more risk of a dropped detail):
1. Finish the current job, or stop it at a clean point; don't start a large new one.
2. Save the work: any changed doc to the library and sent to John as `.md`; any file he needs, sent; nothing left only in the working folder. A fact every later thread needs goes into this doc (offer the change, or the backlog), not only into the note.
3. Write the **wrap-up note** to the library with `project_write` as `claude/wrap-up-<yyyy-mm-dd>.md` (a second one the same day: `…-<date>b.md`), then delete the previous wrap-up note, so the library holds only the newest. Keep it under about 3,000 characters, and in this form:

   ```
   # Wrap-up, <d Month yyyy>

   Continue from the wrap-up. Job: <the next job> (<model>, <effort>). Read `5Rhythms-app-spec.md` first, all of it, and the reference docs the job's procedure names; it is the master copy.

   ## Where things stand
   - versions of the spec, the app and the tools; files made, by name
   - results and decisions the next job needs that this doc doesn't hold yet

   ## The job
   1. numbered steps for the next job, precise enough to start without asking

   ## Rules to keep
   - the rules this job could most easily slip (the sealed-set rule always)

   ## Then
   - the jobs after it, each with its model and effort

   ## John's to-do (check before starting)
   - what John still has to do, especially what the next job depends on
   ```
4. Tell John in a few lines what is done and what is pending, and give the prompt to paste into a new chat in this project, as a code block: `Continue from the wrap-up. Read claude/wrap-up-<date>.md and the spec.` (plus, after it, anything he has asked to do instead).

**Starting from a wrap-up note** (a new chat, or after a compaction):
- Read the note the prompt names, then this core and the reference docs the job needs. The note's job and model decide the model check; where John's prompt asks for something else, his prompt wins.
- Check "John's to-do" first, and ask in one question about anything the job depends on.
- Don't trust a summary or a note for what exists: check the library (and the working folder) before redoing work or saying it was done. Resend a file if unsure it reached John.
- After a compaction, don't repeat the model check or re-ask what John already answered; carry on from the last pending step, saying which it is.
- The sealed-set rules hold as before: never write blind results on sealed tracks anywhere because a summary or note mentioned them.
- Where a summary or note and John's latest message disagree, follow John's message.

## Editing this doc

- **Who:** the app thread updates it with every app change; other threads offer a change and wait for John's yes (a change he asks for outright needs no offer).
- **Where:** each fact lives once, in the section that describes what the app does now; elsewhere, name that section. What John reads or acts on goes in Part 1; rules for every thread in Part 2; a job's steps in Part 3; detail in the reference docs (a new section goes in the doc whose jobs need it, and into Part 4's index); agreed changes in the Backlog.
- **Test logs:** a change to the log goes in "Test logs", and in "Old Test logs" when it changes how older logs are read. That table is the only history kept in detail.
- **Version history:** one short line per version, on the app's progression; group old versions.
- **Numbers:** the spec, the phone app and the Windows app share one numbering (from v11.0, 5 Dec 2026): the phone app always carries the spec's number (`APP_VERSION` in `app.js`, shown in ☰), and the Windows app takes the spec's number only when it changes (now v10.4), so a Windows ZIP's number says the spec version it was built with; raise the one at the top on every change (a doc-only change takes a point number, e.g. 7.2.1); a reference doc's version line says the version it last changed in, and its change gets a line in this core's history too.
- **Privacy:** no encounter sites, sealed-set results or private tracks.
- **Saving:** the master copies are `5Rhythms-app-spec.md` and the three `ref/` docs in the library; copies ship in the app ZIP's `docs` folder, all four side by side (from v8.5; before, the core was at the ZIP's top and the reference docs in `ref`). Start from a local copy and check it against the library's copy (the version line, and any change another thread made since), keeping those changes. The app ZIP's copy (unzip just the doc concerned) is current only until a doc-only change: `project_read` gives the library's copy as text, not a file, and a long file is never retyped, so when the ZIP's version line is older, ask John to attach the `.md` he was last sent, in one line, before starting. Edit it in place (small edits, never retyping the doc), put it back in the library as that file (`project_write` with `local_path`, to the same path), and in the app thread put the same file in the new ZIP.
- **The public copy:** after saving, make the repository's `docs/` with `python3 build/public_docs.py <folder holding the core and ref/>` in a clone of `M0JPI/5rhythms-wave`, and push. The public copy leaves out "Your to-do" and the Windows-only procedures (split Test logs, detector analysis, check a Test run, what to collect next, tag the library) and `ref/5Rhythms-ref-detector.md` and `ref/5Rhythms-ref-code.md` (Windows-only; the code doc lists the sealed recordings); never put encounter sites, sealed-set results or private tracks in any copy.
- **Every save** also sends John each changed `.md` file itself, so he can read it rendered, then says in the conversation what changed.

# Part 3 — Procedures

One per kind of job. Each starts after the model check and the reading in "Every thread".


## Plan questions (every plan request)

Before planning, ask John in one pop-up of multiple-choice questions (the question tool, at most four questions; in plain text where it isn't available), skipping any his request already answers. Every question puts one option first, marked **(Recommended)**, chosen from what he asked and the library (the reason in a few words in its description), so he can just accept:
1. **Style:** Adventurous (the character and arc of the wave first, Claude's own knowledge of the music used freely, bold bridges, rhythms that rest on judgement allowed and flagged); Balanced; Trustworthy (rhythms from his marks, titles and agreed heard votes first, smooth joins). Recommend Balanced by default; Adventurous for "surprise me", a free mix or "live adventurously"; Trustworthy for a first plan from an album or a class he'll lead.
2. **Length:** e.g. 30, 50 (the free wave's length, `free_wave_minutes`), 75 minutes. Recommend what he asked, else 50.
3. **Where from:** the home album or playlist only; it plus the library (the borrowing rules); the library plus tracks found with the Spotify search (marked `borrowed: yes`, unheard). Recommend the second for an album or playlist, the first two for a library plan, the third only for Adventurous.
4. **Fresh or favourites:** fresh (low `danced`, not in the last week, never-played tracks allowed); favourites (rating 4–5); a mix. Recommend fresh.

Also ask about `voice_over_in_quiet_rhythms` only if he hasn't uploaded `settings.txt`. Then plan without further questions, and say which answers were taken.

**What the styles change** (on top of the procedure below):
- **Trustworthy:** as written below; confidence rules as stated.
- **Balanced:** as written, but a never-played track with a cultural tag of 0.6 or more may fill a slot, and a contrast bridge is allowed where its `why` says what carries over.
- **Adventurous:** in this order: the wave's feel (Chaos that lets go, Stillness with real space, each rhythm's character strong), judged from the music itself and what is known of it; bridges with a reason you can feel (a pulse, key or texture carried over, or a contrast that makes the next rhythm land); one thread through the wave (a place, element, voice or journey); breadth (many albums and kinds of music, rarely or never danced tracks). His limits still hold: no rating 1–2, his tags respected, Flowing and Stillness leaning away from sung tracks (an exception argued in `why`). Each bet's `why` says what it rests on, and confidence stays below 0.6 where it rests on judgement, so the plan check flags it and his marks settle it.

## Procedure: plan from the library

**Reads:** `ref/5Rhythms-ref-app.md`.

As "plan from a playlist", with the whole library (`library.txt`) as the pool and no two-thirds rule; the style decides how far beyond marks, titles and agreed heard votes it reaches. **A massage or lovemaking wave** (v10.0): write `shape: massage` or `shape: lovemaking` in the plan's header. The plan check then measures it against that session's shares ("Display and the A page": massage and lovemaking) instead of `plan_target_shape`, and a massage plan follows the route of the hands (the holds come back to Stillness), so its order isn't checked against the wave. Give every song `steps:` (v10.1): the massage step (1–6) from each point, like `steps: 0:00 2, 3:30 3` (a lone `steps: 4` for the whole song); with `segments:` changing rhythm mid-song where the route does, a session following the plan changes step and rhythm at those exact points, inside a track as well as between them (the plan check wants the steps 1 to 6 in order). Put the songs in the route's order: Stillness for holding the feet, long Flowing for the legs and back, Stillness for the hands, a short Staccato for the thumbs up the spine, Flowing for the front, Lyrical for the face, and a long Stillness for the hand on the belly. In Flowing and Stillness lean away from sung tracks as everywhere, and respect tags John gave in a session (v10.2: `not for massage`, or a feeling). A lovemaking wave follows Roth's order, slow to build, with real time after the peak, and puts its mid-song `segments:` changes on Roth's points: Staccato from 35% of the plan's length, Chaos 55%, Lyrical 70%, Stillness 82% (the plan check gives "Roth's points" and flags any more than 3 points off). Place a point where the music turns if the library's features show it; otherwise at the time, and say so in `why`. From v10.1 a session follows its plan while it plays, and the clock only off it.

With "Where from" including Spotify, tracks from outside the library are found with the Spotify connector's search, judged from what is known of them, and marked `borrowed: yes` with a `why`. Use `library summary.txt` for the scarcest rhythm, and say if a rhythm can only be filled with guesses.

## Procedure: plan from an album

**Reads:** `ref/5Rhythms-ref-app.md`; for a training set's per-second fields, "Test logs" (ticks) in `ref/5Rhythms-ref-detector.md`.

**Sources:** the album's plays in the newest training set in the library (cleaned per-second features; never raw logs), and `library.txt` from John's `upload_<date>.zip`. Sealed tracks aren't in any training set and their safe library entry holds no features or heard votes, so plan them without features: from John's marks, the titles, a wave album's order and the cultural tag, with confidence to match.

1. Rhythms, in this order: John's marks; titles; heard votes with several plays; the log's sound features and your own knowledge of the songs. Give each song a confidence saying which of these it rests on, and keep it below 0.6 where it rests on the detector alone.
2. Shape: about Flowing 20%, Staccato 20%, Chaos 20%, Lyrical 15%, Stillness 25% (`plan_target_shape`), in wave order, with no big BPM or energy jumps between neighbours. Chaos needs real drive, and Stillness real space. In Flowing and Stillness, lean away from tracks with `vocals: sung`, and weigh `voice-over` by John's `voice_over_in_quiet_rhythms` (prefer, neutral or avoid; from his `settings.txt` if he uploads it, otherwise neutral); a track with no `vocals` is unknown, so judge it by what you know of it. A lean, not a rule: a sung track that fits best may stay, with a line in `why` ("Track library": vocals).
3. Use Spotify's exact titles, artists, albums and durations, and give every song its `spotify_uri`. **Take them from the Exportify export first** (v8.3; `spotify_playlists.zip` in the library, matched by first artist and title as "Spotify playlist exports" says): no search, no widget. Search with the Spotify connector only for songs not in it, and say which you couldn't find. **Search sparingly (v8.1.2):** each Spotify search shows a widget in John's chat that can't be switched off, so search once per song with its title and artist (a query naming several songs returns playlists, not tracks, so don't combine them), and never repeat a search for a song. Leave out, before searching, music that isn't on Spotify: Bandcamp-only tracks (Reveal, and any `named: false` or `[368 s]` track) weren't found there on 2 Dec, so keep them out of plans that become a Spotify playlist, or name them under `gaps`. A search that comes back restricted, empty or not playable (Emerald Hill Zone, 2 Dec) counts as not found: don't search again and don't swap in another track unasked: collect it for one ask to John ("Every thread": songs Spotify can't find). Write each `artist` as Spotify's first artist only: Windows' media controls report just that one ("Plan file"). Write `spotify_playlist` as the playlist's own name, with no "5R · " in front (John, 5 Dec 2026; older plans keep theirs, and the example in "Plan file" predates this).
4. Where the album can't fill a rhythm, borrow from the library by the "Borrowing rules" and explain each bridge in `why`.
5. Run the plan check ("How the app uses a plan") yourself; fix what it flags where you can, and list what you couldn't under `gaps`.
6. Give: the `.wave.txt` with the album as `home_album`; a short table (song, rhythm, confidence, why); every `spotify_uri` in order, one per line, ready to paste into a new Spotify playlist; and a reminder to open the `.wave.txt` in Notepad++, where the URIs are clickable.

## Procedure: plan from a playlist

**Reads:** `ref/5Rhythms-ref-app.md`.

As "plan from an album", with these differences:
- There is no `home_album`: the playlist is the pool, and anything from outside it is `borrowed`.
- Put the songs in wave order, not playlist order. Leave out songs that fit no slot, and list them under `gaps`.
- Aim for at least two-thirds of the time from the playlist, and borrow only to fill a gap.
- The URI list is in wave order, for a new playlist.

## Procedure: revise a plan

**Reads:** `ref/5Rhythms-ref-app.md`.

- John's marks are the truth: where he marked something other than the plan, the plan was wrong there.
- A skipped song (under 80% played) or a low rating means the song didn't work in that place; a high rating means keep it.
- `heard` is what listening guessed blind: weak evidence, and never on its own a reason to change a song he didn't mark.
- Look at the `plan_check` lines and the unmatched tracks (fix names that didn't match Spotify).
- Re-check every borrowed track against the borrowing rules.
- Keep what worked: change as little as fixes the problems. Every new song gets its `spotify_uri` (searching as step 3 of "Procedure: plan from an album" says).
- Give: the new `.wave.txt` with `version` raised; the URIs of any songs to add to the playlist (and which to remove); what you changed and why; and anything you'd like him to mark or rate next time.

## Procedure: free wave to plan

**Reads:** `ref/5Rhythms-ref-app.md`.

Keep the songs and their order where they worked (played through, not marked against). Use his marks, then `shown`, as the segments. Compare the minutes per rhythm with the targets, fix the weak spots by the borrowing rules, and run the plan check. Give every song its `spotify_uri` (searching as step 3 of "Procedure: plan from an album" says). Give the `.wave.txt`, then what you changed, then the URIs in order.

## Procedure: app change (Windows)

**Reads:** `ref/5Rhythms-ref-app.md`, `ref/5Rhythms-ref-detector.md` and `ref/5Rhythms-ref-code.md`.

1. Read this core and the reference docs, then the Code map, then the code involved.
2. Build what was asked: a backlog stage, a backlog item, or a described change or bug.
3. **Refactor, don't only lint** ("Refactoring and tests").
4. **Test before handing over:** run the `tests` folder, and add tests of the behaviour changed, not only that it runs. Only when code changed: a change to this doc, the README or the version string alone needs no test run.
5. Update this doc where behaviour changed (the section concerned, the Code map, "Old Test logs" for any change to the Test log, the backlog item's status, "Your to-do" if John's list changes, and a "Version history" line) and the README, by editing the ZIP's copy as "Editing this doc" says.
6. Give: the ZIP and the `.md` file; then what changed, what was refactored and why, what was tested, and anything John must do (settings, a Test run, files to add to the project).

## Procedure: phone app change (the UX, or a plan in the phone app)

**Reads:** `ref/5Rhythms-ref-phone.md`; "Plan file" in `ref/5Rhythms-ref-app.md` for a plan.

1. Clone `M0JPI/5rhythms-wave` (add it to the session if needed) and read the code involved in `src/`.
2. Make the change. Keep the look of the Windows app; nothing shakes, no text doubled or ghosted ("Every thread": visuals).
3. Run `python3 build/build.py` and `python3 build/test.py`; add to `build/test.py` when the change adds a sheet, a button or a flow worth guarding. Check a visual change in short headless screenshots at 412×891 and 891×412 (Chrome is at `/usr/bin/google-chrome`).
4. Raise the spec's version and `APP_VERSION` in `src/app.js` together, update `ref/5Rhythms-ref-phone.md` (and this core where both apps change), add a "Version history" line, and make `docs/` with `build/public_docs.py`.
5. Commit and push to main; the Actions run builds, tests and deploys. Check it went green (the public API's `actions/runs` for the repository).
6. Give: what changed, what was tested, and that a reload (or Reset) on the phone picks it up; send the changed `.md` files.

A plan or a wave planned for both apps follows the plan procedures above; for the phone app, add its file to `plans/` and `plans/order.txt` as `ref/5Rhythms-ref-phone.md` says.

# Part 4 — Reference (four docs)

The detail threads need is in four reference docs in the library, beside this core. Each procedure's **Reads** line names the ones its job needs; read only those (a Windows app change reads the first three, a phone app change the fourth). Each section there describes what the app does now; what changed when is in "Version history", and faults in logs from earlier versions are in "Old Test logs".

| Doc | For | Its sections |
|---|---|---|
| `ref/5Rhythms-ref-app.md`: app behaviour and files | planning, tagging, what to collect | "How the app chooses the rhythm"; "How the app uses a plan"; "The map without a plan"; "Text file format"; "Plan file"; "Feedback file"; "Free wave file"; "Track library"; "Bandcamp and other unnamed tracks"; "Spotify playlist exports"; "Borrowing rules" |
| `ref/5Rhythms-ref-detector.md`: Test logs and the detector | detector analysis, run checks | "Test logs" (Files, Header, Track lines, Ticks, Events, "Level and volume", "On screen in Test"); "Detector" (Training data, "Baselines and the wave model", "Detector v3", "Detector v2", what the 29 November and 1 December analyses found, the Claude-built library); "Sealed test set"; "Sets so far" |
| `ref/5Rhythms-ref-code.md`: old logs, splitting and the code | split threads, raw logs, Windows app changes | "Old Test logs"; "Splitting Test logs"; "Prepare uploads"; "Code map"; "Refactoring and tests" |
| `ref/5Rhythms-ref-phone.md`: the phone app | phone app changes, plans for the phone | "What it is"; "The screen"; "Modes"; "Albums and Plans"; "Marks"; "☰ (settings)"; "What it keeps on the device"; "Installing and updating"; "The repository and the build" |

# Part 5 — Backlog and history

## Backlog

Agreed app changes, built and to build. When John asks for a stage or an item, the app thread builds it, marks it done here with the version, and moves its description into the section it changes. What John collects is in "Your to-do".

**Codes** (from v6.2.3): a letter for the area and a number in build order within it, never reused; every mention carries the item's name too ("P1 Prepare uploads"), so a code is never on its own. **C** data John collects ("Your to-do"); **P** privacy and safe uploads; **D** the detector; **M** measures (what the app hears); **L** logs and data files; **S** the screen and keys; **W** wave plans and what they draw on in the library. Codes used before v6.2.3 (A1–A5, B1–B7, B6b, L1–L6, U0–U5, R1, T9, H1 for what is built; P2, B4b, D10–D13, L7, S1 for what was planned) appear only in older version-history lines and code comments.

**Done:**
- **Stage 1, the first detectors** (v1–v5.1): detector v1 (hand-set), then v2 (trained 27 Nov on groups A–F), with the plans, library, free and album waves, Test logs and the sealed set around them.
- **Stage 2, fixes, logging, baselines and new measures** (v5.2–v6.2, approved with v6.1), each now in its section: Spotify's volume judged by level ("On screen in Test"); keys 0 and Backspace ("Keys"); `blind_agreed`; Bandcamp pause flicker; rebuilt baselines ("Baselines and the wave model"); `_lf` measures, folded tempo and `sustain_share` ("Test logs"); energy's range ("Level and volume"); the display, the A page and quick resizing ("Display and the A page"); rhythm tags ("Track library"); Test plays add no heard votes ("Track library": heard); the refactor into `features.py`, `baseline.py`, `wavemodel.py` and `analysis\` ("Code map").
- **Stage 3, done items:** P1 Prepare uploads (v7.1; "Prepare uploads") and D1 Detector v3 (v7.2; "Detector v3": trained on sets v1.2, 2 and 3, missed its targets, the default at John's choice).
- **Build plan v8, chat 1** (v8.0, 1 Dec 2026): L3 Level logging ("Test logs": ticks, events), M2 Level labels ("Test logs": header), M1 Steady folded bpm ("Test logs": ticks; the measure was at fault: the same recording varied between plays, and v7.9 misread steady synthetic beats), K2 Refactor the whole project ("Code map"; "Text file format": the old folders; "Refactoring and tests").
- **K1 Split the spec** (v8.0.1, 1 Dec 2026): this core and three reference docs (Part 4; "Editing this doc"); a quick job reads 61% less than the whole spec did, a planning thread 41% less, a detector thread 38% less.
- **M3 Tempo check against Spotify** (4 Dec 2026; `python -m analysis.spotify` in the analysis tools 2026-12-04): the app's folded tempo agrees with Spotify's within 4% on 29% of 725 matched tracks (90% range 26–32%, against 11% by chance on the octave circle; checked with Wolfram), 50% on `heard` tracks and 18% on `cultural` ones; the 3:2 and 4:3 share (19%) is no more than chance (23%), so the rest is disagreement, not beat-level confusion. The app pulls tempo toward about 110: fast tracks read low, slow ones high ("M5 Tempo on live drumming"). Planning: judge joins between fast tracks on Spotify's tempo over the library's, and slow or ambient ones by ear. With `--marks`, on John's clean marks (26 tracks with figures, sealed left out): Spotify's Energy sets Stillness apart (Mann–Whitney p = 0.00006) but doesn't separate the four moving rhythms (Kruskal–Wallis p = 0.21; Acousticness and Danceability p ≈ 0.08), so in D5 Combiner it should help mainly with Stillness.
- **Stage 4, done items:** L1 Tags in the Test log (v7.3; "Test logs": track lines) and L2 Rebuild from loud plays (v7.3; "Track library": quiet plays), after the 1 Dec analysis of C1 The level pair. W1 Vocals (v7.4; "Track library": vocals): none, voice-over or sung per track, V to set it, a vocals file to import, and Flowing and Stillness leaning away from sung words in the plan check and the planning procedures; from v7.5 the tagging chat guesses vocals with a confidence, and the screen shows them in U2–U4.

**Stage 3, still open:**

| Item | What to build | Done when |
|---|---|---|
| D2 Lyrical second stage | Only if Lyrical is still under 35% (v3: 34% quiet, 44% loud, so on the edge; weigh it against D4 first): a binary Lyrical-vs-(Flowing, Chaos) model on album-relative `bass`, `energy`, `swing_pairs`, `act_high` and spectral shape, used when the top two are Lyrical and one of those | Leave-one-group-out Lyrical recall up, with Chaos and Flowing recall not down |

**Doc and data, to build** (agreed 1 Dec 2026):

| Item | What to build | Done when |
|---|---|---|
| M5 Tempo on live drumming (agreed 2 Dec) | M1's fix holds on the one humanised drumming pattern its test uses (seed 135), but a second pattern (seed 7) holds the right pulse only 13–41% of seconds at 100–160 bpm, and fast drumming (140–160) often reads two-thirds of its tempo (about 100–105). M3 (4 Dec) shows it is wider than drumming: on 725 library tracks against Spotify's tempo, the app reads lower on 203 of the 210 that disagree where Spotify says 125–160 (Firestarter 100 for 141, London Calling 94 for 134), and higher on 166 of 172 where Spotify says 80–100; it agrees within 4% mostly at 100–125 (114 of 249). Rebuild `steady_tempo` and test it on several seeds and on real recordings (Tsunami, *Reveal*, group G), scoring the right pulse on the octave circle (`audio.tempo_change`). Adding the quarter beat to the comb (tried 2 Dec) helped a little, not enough | humanised drumming at 100–160 bpm, five seeds: the right pulse in 80% or more of seconds, clean beats unchanged |
| K3 Split the spec by app (agreed 5 Dec 2026) | Make every copy of the spec only what is common to both apps: the core (`5Rhythms-app-spec.md`) keeps the working rules, the plan file and plan procedures, the rhythms, working with Claude and the version history, and names neither app's internals. Then a **web app spec** in a `web-app/` doc folder (`5Rhythms-web-app-spec.md`, with today's `ref/5Rhythms-ref-phone.md` as its reference doc, calling the PWA "the web app" throughout, not "the phone app") and a **Windows spec** in a `windows/` doc folder (`5Rhythms-windows-spec.md`, with the three Windows reference docs: keys, the detector, Test runs, the track library, the code map and the Windows procedures). Update every **Reads** line, Part 4's index, `build/public_docs.py` and the project instructions' reading rule; the public copy on GitHub gets the core and `web-app/` only, with no mention of the Windows app. Moves about 100,000 characters, so it is saved in stages | the core names no app's internals; each app's spec and reference docs stand on their own; the public `docs/` has no Windows mention; every procedure's Reads line points at the right docs |
| L4 Rename the data folders (agreed 5 Dec 2026) | In the Windows app's `data` folder, rename `waves` to `free-waves` and `plans` to `wave-plans`. On first start the app moves an existing `data\waves` and `data\plans` to the new names, keeping every file (the plan files, `.feedback.txt` and `.unmatched.log` beside them, and the free and album wave files), and does nothing if the new folders already exist. Everything that names the old folders follows: the app's reading and writing, Prepare uploads, `Make desktop launcher.bat` and the other `.bat` files if they name them, the tests, and every mention in this doc and the reference docs (the plan file, the feedback file, the free wave file, the old folders, "Upload" and "Dance" in the procedures). The version rises with the Windows app (v10.5 at its next build); the web app's own folders and the repo's `plans/` folder are untouched | after the update a plan in `data\wave-plans` loads and its feedback lands beside it; a free wave saves in `data\free-waves`; an old install's files are found in the new folders; no doc names `data\waves` or `data\plans` |
| S2 Web app: Chrome's PWA guidelines (agreed 5 Dec 2026) | Follow as much of Chrome's checklist for installable web apps (web.dev "PWA checklist") as is reasonable, in this order. **1 Measure:** run Lighthouse (the PWA, performance, accessibility, best-practice and SEO checks) in `build/test.py` or the workflow, on the built page in headless Chrome, and record the scores and what it flags. **2 Manifest:** add `screenshots` (portrait and wide, for Chrome's richer install prompt), `categories`, `lang` and `dir`, a maskable 192 icon, `shortcuts` (Dance, Massage, Albums, opening straight to each) and `launch_handler` `navigate-existing` so opening the app again uses the window already open; keep `id`, `scope`, `display: standalone` and the theme colours. **3 Accessibility** (the one that matters most for a canvas app): a text alternative for the wheel (its rhythm and part, as the panel says it) and the map; every control named for a screen reader and reachable by keyboard with a visible focus; the sheets (Albums, Plans, ☰) trap focus, close on Esc and give it back; pop-ups (toasts) announced politely; touch targets at least 48 px; text contrast checked; and `prefers-reduced-motion` honoured (particles and breath cue still, in keeping with "nothing shakes"). **4 Offline and storage:** a small page of its own if the saved copy is ever missing offline (the saved copy opens it already, v11.0.25), and `navigator.storage.persist()` asked once, quietly, so Android doesn't clear the saved settings and plans. **5 Discoverable and safe:** a page title and meta description, Open Graph tags (so a shared link shows the icon and name), a content-security policy that keeps the one inline script, and no deprecated APIs. Left out as not needed: push messages, background sync, file and share handlers, window-controls overlay, and a Play Store listing | Lighthouse's PWA, accessibility and best-practice checks pass with no failures, and its performance score is recorded with what was changed for it; a screen reader announces the wheel, the controls and the sheets; the app installs with screenshots and its shortcuts; `build/test.py` still passes; nothing on screen changes, shakes or is doubled |
| S3 Windows app: massage gets the web app's newer content (agreed 6 Dec 2026) | Bring the web app's newer massage content to the Windows session ("Massage and lovemaking"; E since v10.0): the line for each step of the route (v11.0.45), and the stillness, flowing, stillness progression. | John agrees the content; built in the Windows app and tested. |
| S4 Windows app: lovemaking gets the web app's newer content, encounter kept (agreed 6 Dec 2026) | Bring the web app's newer lovemaking content to the Windows session as a more Roth version beside the encounter, which **stays as it is**: Roth's line for each rhythm (v11.0.44), and the stillness, flowing, stillness progression. | John agrees the content; the encounter is unchanged; built in the Windows app and tested. |
| S5 Windows app: how the sperm are drawn (agreed 6 Dec 2026) | Consider, before changing anything, how the Windows app draws the sperm (`Particles._swim`, the large one at the egg in Stillness; "Display") and whether it should change, with John's say on what he would like to see. | A short note of options and what John chooses; any change keeps the rule that nothing shakes and no text is doubled. |
| W2 Windows app: Spotify links (agreed 6 Dec 2026) | Add Spotify links to the Windows app, as the web app has them: its Spotify ↗ button opens the plan or album chosen in Spotify, or Roth's Initiation when none is (v11.0.36), from each plan's `spotify_playlist_url`. **To settle first:** where in the Windows app the link goes (a key, the plan chooser, the footer). | John says where; the link opens the right playlist or album; built and tested. |
| S6 Windows app: S opens Spotify (agreed 6 Dec 2026) | As in the web app (v11.0.51), **S** opens the plan or album chosen in Spotify, or Roth's Initiation when none is. **To settle first:** whether **S** is free on the Windows keys ("Display and the A page"); it goes with W2 Windows app: Spotify links. | **S** opens the right Spotify page; built and tested; the keys list (**H**) names it. |
| S7 Windows app: the Chaos button as in the web app (agreed 6 Dec 2026) | Make the Chaos button look like the web app's: dark gold with a lime outline when it is not selected, and the gold and teal stripes with a black outline when it is selected (web app v11.0.24). | The Chaos button matches the web app's in both states; built and tested. |
| P2 Planning extract (only if needed) | If plans for sealed albums prove too weak without features: a Prepare uploads option that writes a sealed album's per-second features for planning, with every blind result, heard vote and score removed, kept out of training sets and the library, and checked like the rest of P1 | a sealed-album plan with features, and `test_prepare.py` showing no blind result leaves |

**Codes added 1 Dec 2026:** **K** this doc and the library.

**Stage 4: detector v4** (agreed 30 Nov 2026). Two aims, kept apart: the **listening model aims at canon** (what the music was made to be: titles and teachers' labels, plus John's clean marks), and a **combiner aims at John** (what the shown rhythm should be when he dances). Two rules hold throughout: nothing made from the detector's own guesses (heard votes, the cowork tag) ever trains it; and sealed tracks are left out of everything that feeds it, with the sealed evaluation reporting the detector alone and with the combiner.

| Item | What to build | Done when |
|---|---|---|
| D3 Tag agreement, then steering | First a report (the analysis tools): how often each tag (cultural, cowork) agrees with John's 1–5 marks on tracks he marked, by album kind (5Rhythms or not), with John's marks split into those that disagreed with the screen (the most independent) and those that matched it. Then, only where agreement earns it, let the cowork tag steer the **shown** wave model as heard votes do, weight from its confidence, never ruling a rhythm out; never the blind detector | the report; with steering on, the shown rhythm closer to John's marks than without on marked tracks, the blind guess unchanged |
| D4 Detector v4 listening model (canon) | Trained like v3 on training sets v1.2 to 4, with the inputs the 1 Dec analysis set ("Detector": what the 1 December analysis found): v3's 41 measures and `bpm_fold` plus `x_sustain_share` and `x_onset_density`, **each relative to the baseline only, with no raw values**; the nine `_lf` measures left out (they don't hold across level; still logged); **loud captures only** in training (a log or play judged quiet by the L2 rule kept for a level check, not training); album baselines per set, album and capture. First confirm on all sets with the app's own pipeline (album and live baselines) against v3-like inputs, and try v3-like inputs plus only the two new measures. Then the cultural tag as weak labels: only tags of confidence 0.7 or more, never on sealed tracks, at a training weight of about a quarter of their confidence (against 1.0 for titles and John's 1–5 marks). Confirmations by the rule in "Detector". Kept only if leave-one-group-out, scored on titles and John's marks, improves; else the weak labels are dropped. Ships as `wave5\detector_v4.json`, Shift+D, `blind_v4` | `--logo` on each capture: canon scores up on v3, no rhythm's recall down; the report says what the weak labels added |
| D5 Combiner (John) | A small model for the **shown** rhythm, trained on John's 1–5 marks: inputs the blind detector's probabilities, heard votes (plays, agreement), the album's place, both tags with their confidences, the album kind, and (agreed 2 Dec) Spotify's track figures from the Exportify export where a track has them (energy, danceability, valence, tempo, acousticness, instrumentalness, speechiness, with a flag where it has none; "Spotify playlist exports"); it learns how far to trust each, replacing the hand-set heard-vote and album weights. The blind detector and each play's heard vote stay blind; Spotify's figures are inputs, never labels, and sealed tracks are left out of its training (the sealed evaluation may feed it their figures). Needs C2 Group G marks (about 30 marked tracks over 6+ albums) | leave-one-album-out on John's marks: the shown rhythm closer to them than with the hand-set weights |
| D7 Steering strength (agreed 2 Dec) | The vote and a wave album's place multiply into the shown wave model hard enough to all but rule a rhythm out: with 3+ agreeing plays an unvoted rhythm is held back about 31 times (`heard.prior_at`: floor 0.02, weight 0.9), a wave album's place about 7 times (`wave_prior` floor 0.12, `ALBUM_WEIGHT` 0.9), together about 211 times, while v3's probabilities rarely differ 30-fold. Cap their combined effect (e.g. about 5 times, by a higher floor or a lower weight) until D5 Combiner learns the weights; the shown model only, never the blind guess | on John's marked tracks, the shown rhythm at least as close to his marks as now, and moving where he marked a change the vote didn't hold |
| D8 Wave order outside wave albums (agreed 2 Dec) | The wave-order prior (same 1.0, next 0.9, two on 0.4, three on 0.25, previous 0.3, with the 1.15 margin) means a move needs the new rhythm's 30 s mean 1.28 times the current one's to the next rhythm, 2.9 two on, 4.6 three on, 3.8 back; with v3's usual probabilities a move two on never shows. Right on a wave album; in a free mix, a shuffled playlist or a plan out of order the wheel sticks or steps through rhythm by rhythm. Ease it there (a flatter prior when no wave album or plan is guiding); the shown model only. **Offline replay done (3 Dec): wait for D4, then try again with about 65 marked tracks.** On 40.1 h of non-wave music (644 plays; training sets 2 and 3) a flatter order cut the time the wheel sat 60 s or more behind the detector's own leading rhythm from 11.2% to 3.2% (eased) or 0.2% (flat), but changes rose from 29.5 to 35.2 or 43.7 an hour and agreement with the cultural tags did not move (21.5, 21.7, 22.2% against 19.9% by chance; recording-by-recording sign tests p = 0.34, 0.43, 0.92); v3 itself agrees with them only 21.9%, so the detector, not the order, is the limit, and John's marks cover only 5 of those recordings. Build only if the replay on D4's output and the marks show a gain | on group G and free waves, the shown rhythm closer to John's marks; on wave albums, no change |
| D9 Exact album spread (with D4) | Album baselines' IQR comes out 2–4% narrow (`baseline.pooled_quartiles` against the exact quartiles of the split-normal mixture, checked with Wolfram 2 Dec: one track 0.195 for 0.200, two alike 0.193 for 0.200), so album-relative values read 2–4% large. The app and training share the code, so it is consistent: fix it only when D4 Detector v4 is retrained, with T3 checked against exact values | `pooled_quartiles` within 0.5% of the exact quartiles in T3; D4 trained on the fixed baselines |
| D6 Two scores, then the freeze | Every v4 report gives canon (titles and teachers' labels) and John (his marks) apart. Then freeze both models, version them, and run the sealed evaluation once: the listening model alone and with the combiner, with the capture level | the sealed result recorded in "Detector" |

## Notes

- Spotify's audio-analysis API is closed to new apps, so song features come from the app listening once (loopback; no audio saved).
- Windows' media controls report the track, not what it plays from (album, playlist, radio); the album map infers "in order" from track numbers or the learned order.
- Indie and pop albums (e.g. *69 Love Songs*) are far from the detector's training data, so trust John's marks over the detector there. In the 27 November library, the analysis chat's offline model called 40 of the 69 songs Flowing and 16 Chaos; the Chaos calls in particular are unlikely to hold, so a 69 Love Songs wave will probably need borrowed Chaos.
- Every track in a plan must be on Spotify for the playlist to work, and its names must match what the app sees; check `<name>.unmatched.log` after the first dance.
- `wave5\sealed.py` marks sealed albums and compilations (`yes` / `check`) in Test logs, and from v7.1 holds the recording rule as well (`decide`, `recording`, `SEALED_RECORDINGS`), so P1 Prepare uploads settles `check` plays itself. Add any new sealed recording to both the table in "Splitting Test logs" and `SEALED_RECORDINGS`.
- Spotify's prefs on John's install hold `audio.*` bitrate keys, migration flags (`…_migrated_to_ps`) and `app.player.volume` (0–65535), which Spotify writes only now and then, so it lags the slider; crossfade now lives in Spotify's own storage.
- **What threads learned using this doc** (29 Nov 2026):
  - Long prompts that repeat this doc drift from it: keep the steps here and the prompts short.
  - A finding about the detector needs the same recording heard twice; compare plays before blaming the rhythms.
  - Scores on the detector's own training recordings look like accuracy but aren't: label them every time.
  - Check a training set's README claims against its files (v1.1 still held truth the spec had excluded).
  - A device or setting John names (the Realtek, Spotify's sliders) can change a finding's cause: ask what the capture was before naming one.
  - Analysis code written inline in a thread is lost; it now lives in `analysis\`.
  - App and doc share version numbers: the app's next version is the doc's next.
  - A value read from a file another program writes (Spotify's prefs) can be stale: check it against what the app hears before trusting it.
  - In one project every thread shares memory and the library: what keeps the sealed test fair is what is never written there.
  - Slowness that comes from events arriving in bursts (a window drag) is cured by waiting for the burst to end, not only by making each step faster.
  - (1 Dec) A measure that holds on synthetic clips can still move on real captures: test a level fix on a level pair, with a second play at the same level as control, before relying on it.
  - (1 Dec) Check every visual change in screenshots of every display mode it shows in, before handing over: tests of widths missed U3's faint guess.
  - (1 Dec, v8.0) A refactor is only safe when the screen and the logs are compared before and after: pixel screenshots caught two helpers handed a value set on only some paths, and comparing every logged field caught a reused variable name that had changed `tempo_octave_conf`; the tests had passed.
  - (1 Dec, v8.0) A measure that wanders on real music may be steady on a clean synthetic beat (v7.9's `bpm_folded` was): test a tempo fix on humanised drumming too.
  - (1 Dec, v8.1) Windows reports only a track's first artist, so a plan's `artist` must be Spotify's first artist alone; a plan with "A, B" showed "this track isn't in the plan" until the app learned to match the first artist.
  - (2 Dec, v8.1.1) Every Spotify search puts a widget in John's chat, so a plan searches once per song; Reveal and other Bandcamp-only music isn't on Spotify, and a restricted result (Emerald Hill Zone) means not found: ask John to search (v8.5.1; "Every thread": songs Spotify can't find).
  - (2 Dec, v8.3) An Exportify export keeps tracks Spotify has since removed (Jon Watts's "Clothe Yourself in Righteousness"), so a URI from it can be dead: when John says one is gone, leave it out without searching again.
  - (2 Dec, v8.4) A fix tested on one random pattern can pass by luck: M1 passed on its one humanised drumming pattern and fails on a second. Test synthetic material with several seeds. And check what a fault really is before fixing it: the fold edge (M4) wasn't why fast drumming failed.
  - (2 Dec, v8.3.1) The "±10 points" given for 33–52 tracks was too generous (±11–14): check a range with a calculation before writing it into this doc.
- (5 Dec, web 1.2.8) Chrome on Android drops a page's canvases while it is in the background (switching to Spotify), and they come back blank: anything drawn once and kept (the wheel, the map, the button symbols) must be drawn again on return and when a canvas reports itself lost; and the wheel's area can change size after drawing, so it is refitted whenever it does. (5 Dec, v11.0.23) Redraw the way Chrome's guidance says rather than on every return: listen for `contextlost`/`contextrestored` on every kept canvas, check once on return, use a ResizeObserver, and do the work once in the next frame; redrawing everything on each return was the stall other apps don't have.
- (1 Dec) A doc-only change doesn't reach the app ZIP's copy of this doc, so that copy can be stale: check its version line first ("Editing this doc": saving).

## Version history

Detail lives in the section that describes what the app does now; "Old Test logs" is the only history kept in detail. Doc-only changes are marked "Doc only".

| Version | What changed |
|---|---|
| v1–v3.x | Wave plans, plan feedback and the plan-and-dance loop; the track library and borrowing rules; Bandcamp's unnamed tracks; the sealed test set; detector v2 (trained); the plan check; everything kept as plain text |
| v4.0–v4.11 | One trust order (yours > named > planned > listening); heard votes steer listening; Enter confirms; the free wave; Test logs for long runs; album waves; the `tests` folder |
| v4.12–v5.1 | Doc only: split threads with numbered training and sealed sets; the 29 Nov detector analysis and the backlog |
| v5.2–v5.5.1 | Spotify's volume judged by level; `FEATURES_VERSION` 2 then 3 (level-free `_lf` measures, folded tempo, energy fixed); many new Test log fields; dancer colours, cues, the halo, the measures strip; the A page and display modes U0–U4; D Off choices aren't marks; measures as waterfalls; this doc ships in the app ZIP and is edited in place |
| v6.0–v6.2.3 | Rhythm tags (cultural, cowork) from a `rhythm_tags` import, shown in the box and footer; the 5Rhythms project (one conversation, threads, a shared library and memory); D Test plays add no heard votes; backlog stages 3–4 |
| v7.0–v7.1.3 | Doc only: the model check; cultural tags from web descriptions. v7.1: P1 Prepare uploads (the upload ZIP, the next training set, the sealed set kept at home, run checks) |
| v7.2 | D1 Detector v3, the default; Shift+D cycles v3, v2, v1, all blind in the Test log; guess labels; `in_v3_training`; the analysis tools score every detector side by side |
| v7.2.1–v7.2.2 | Doc only: the five-part layout; wrap-ups kept in the library; wave plans come from the newest training set and the safe library, never raw logs |
| v7.3 | The 1 Dec analysis of C1 The level pair (the `_lf` measures don't hold); L1 Tags in the Test log; L2 quiet plays never mix into the library; a doc-only change starts from John's last `.md` |
| v7.4–v7.5 | W1 Vocals (none / voice-over / sung per track; V, a vocals file or a "No Voice-over" title); tagging the library guesses vocals; plan check and planning lean Flowing and Stillness away from sung tracks; vocals shown after the tags in U2–U4 |
| v7.6–v7.9.1 | The Test box's label line tidied (one line under the waterfalls; rhythm tags leave the box, footer only); the box's "+" comes from the detector each second and is not logged; plan questions in a pop-up with a recommended option. v7.9.1 doc only: a tags file writes no words as `vocals: instrumental` |
| v8.0 | L3 Level logging (`peak_db`, `floor_db`, `play_end`); M2 level labels; M1 a steady `bpm_folded`; K2 refactor (`main()` into `App` and three modules, `visual.py` into mixins, every function under 60 lines); dead code and files removed |
| v8.0.1–v8.0.2 | Doc only: K1 Split the spec into this core and three reference docs with a **Reads** line per procedure; the newest safe `upload_<date>.zip` stays in the library |
| v8.1–v8.1.2 | Plans match on the first artist (either side; two candidates stay unmatched); the box's label line spells the baseline out where it fits. Doc only: planning threads search Spotify once per song, never several songs in one query |
| v8.2 | Every merged tags or vocals file moves to `data\imports\old` at start; the ZIP ships the three `ref` docs |
| v8.3–v8.3.1 | The wheel is drawn at once while the library loads; `data\start_times.txt`; the Exportify export used for plan URIs, vocals guesses, capped cultural tags, D5 Combiner inputs and M3. v8.3.1 doc only: track counts and 90% ranges for a detector verdict, checked with Wolfram |
| v8.4–v8.4.1 | M4 Tempo across the fold's edge (the plan check and the library median take the short way round the octave circle); the wheel's wave model no longer leans to Lyrical while showing Chaos; backlog D7–D9. v8.4.1 doc only: the D8 offline replay recorded; training sets 4–7 listed |
| v8.5–v8.5.2 | `Demo wave.bat` and `Rebuild from loud plays.bat` removed; the four docs ship in the ZIP's `docs` folder; V gives the most likely vocals first and its pop-up shows at once; U4's footer always shows the cultural and cowork tags; the app's icon (Chaos's spiral) and `Make desktop launcher.bat`. v8.5.1 doc only: when Spotify can't find a song the thread stops and asks John, with every missing song in one list; his finds are for that job only. v8.5.2: analysis tools 2026-12-04, M3 Tempo check against Spotify built and run (findings in "Backlog") |
| v8.6 | Both encounter modes: the particles are sperm, the focus even in Stillness; Stillness makes the whole wheel the egg; text in two columns where that reads larger, and in U4 fitted above the box (it had overlapped the text); the screenshots shoot both modes; the app ZIP carries the analysis tools |
| v8.7–v8.8 | One encounter's map is redrawn from your marks (the default map when unmarked); encounter with music keeps the dance's map; the wave is assumed to complete within the film, after your last mark and on the map and wheel |
| v8.9 | One encounter runs in D Manual (the film's own wave until your first mark, then your marks and the wave after them); leaving it returns to D Auto, each with a pop-up |
| v9.0–v9.1.1 | In D Test the footer's vocals show in every display U0–U4 while Cue labels are on; V's pop-up says "Vocals: no (English) words" for none (the footer, summary and files still say "no words"). v9.1.1 doc only: this history condensed into one line per version or group |
| v10.0 | E adds Rhythm Massage and the Rhythms of Lovemaking, after *Maps to Ecstasy*, in the words of John's companion posters (shipped as `posters\`, CC0): each a private session on its own clock with its own map (the route of the hands; Roth's wave with a starburst on the crest of Chaos) and panel; Shift+E starts it again; B the breath cue (on in massage); plans may say `shape: massage` or `shape: lovemaking`; the Test log's `mode` may be `massage` or `lovemaking`; short screen checks only, long ones when asked; all three reference docs go to 10.0 |
| v10.0.1 | Massage and lovemaking sessions default to 30 minutes (`massage_minutes`, `lovemaking_minutes`; were 60) |
| v10.1 | Massage and lovemaking follow their plan when one has the playing track (its time, rhythms and, for massage, its new `steps:`), the clock as the fallback; the plan check gives a massage plan's steps and a lovemaking plan's Roth's points; the two 30-minute waves revised; ref app and code docs to 10.1 |
| v10.2 | In massage and lovemaking, V, T and Shift+1–5 save to the library as in the dance (marks, plays and dates still aren't kept); ref app and code docs to 10.2 |
| v10.3 | Right and Left move a massage or lovemaking session to the next or previous step or rhythm (on a plan, until the song changes); ref app and code docs to 10.3 |
| v10.4 | In D Test, changing the E mode no longer changes detection; ref app doc to 10.4 |
| v10.5–v10.6.8 | The phone web app 1.0, then 1.1: the free-wave map, wheel sizes, landscape and wide screens, full screen hides the top buttons ("Display and the A page": on the phone); the Windows app unchanged; web 1.2: an Albums button (Roth's whole waves and Transitions) replaces the Lovemaking tab, and a Lovemaking mode checkbox at the foot of Albums and Plans; web 1.2.1–1.2.3: the Albums and Plans buttons show when active; massage and lovemaking begin at the start when entered; ☰ sets the free wave's length; web 1.2.4: an installable copy (manifest, offline, the desktop icon); web 1.2.5: the welcome, and the app on GitHub Pages; web 1.2.6–1.2.8: "Welcome, Faerie"; the wheel always fits; redrawn after Android drops the canvases; web 1.3 (v10.6): Open in Spotify on albums, plans and the song list; v10.6.5: web 1.3.5–1.3.10, Reset the app replaces Reload, the ♪≡ gold border, the lime Chaos icon on the buttons, the Spotify labels inside the help, GitHub Actions builds, tests and deploys the phone app, Ancestors wave 30's playlist; Encounter 30 on the public site; v10.6.6: web 1.3.11, the free wave defaults to 30 minutes; v10.6.7: web 1.3.12, the smallest wheel side by side taller and thinner; v10.6.8: web 1.3.13, marks are never saved (export removed); doc only: no "5R · " in a new plan's `spotify_playlist` |
| v11.0 | One numbering: the phone app takes the spec's version (11.0; it was web 1.3.13) and shows it in ☰; the Windows app stays v10.4 until it next changes. Doc: "Editing this doc": numbers |
| v11.0.1 | Doc: one spec for both apps: the core says what each does, the phone app's detail moves to a new `ref/5Rhythms-ref-phone.md`, a phone app change procedure; a public copy in the repository's `docs/` (`build/public_docs.py`); the three Windows ref docs go back in the library |
| v11.0.2 | Phone: Settings (☰), its Reset panel and the welcome open from the top of the screen; the other sheets stay at the bottom |
| v11.0.3–v11.0.4 | Phone: the smallest wheel side by side is a strip whose edges sit just outside "Childhood" and "Death" (v11.0.3 had "Seeing" and "poet"), at any screen size |
| v11.0.5 | Phone: ☰ no longer mentions the Windows app; its credits show only the version and build |
| v11.0.6 | Phone: the update bar, once dismissed, comes back when a newer build is out |
| v11.0.7–v11.0.9 | Doc only: backlog K3 Split the spec by app (common core, a web app spec and a Windows spec); Ancestors wave 30 and 56 revised to version 2 from the first dance of the 30 (Ancestors Dance is Flowing); the web app takes the number with the spec |
| v11.0.10 | Web app: the wheel draws the five role icons (footprints, notes, nib, masks, hands) beside each practice word, from the Windows wheel's drawings |
| v11.0.11 | Web app: the rhythm buttons' glyphs are drawn as SVG, so Android can't blank them while the app is in the background |
| v11.0.12 | Web app: a tap on a sector's sensations or shadow band zooms in to that sector; the inner wheel still steps the size; life stages and roles don't respond |
| v11.0.13 | Web app: zoomed in, the hub (Breathe) stays in its place at the centre of the zoomed wheel |
| v11.0.14 | Web app: in lovemaking's Stillness the sperm point inward, at the egg |
| v11.0.15–v11.0.17 | Web app: lovemaking's Lyrical tried other paths for the sperm (start at the bottom, round the outside to the top); taken back in v11.0.19 |
| v11.0.18 | Web app: Update and Reset load the newest page past GitHub's 10-minute server copy (a fresh address each time), so Update no longer reloads the old version |
| v11.0.19 | Web app: Lyrical's particles, the sperm included, move exactly as in the Windows app |
| v11.0.20 | Web app: the sperm drawn as on Windows (600, pale, solid, two-circle heads), and Lyrical at the Windows pace for the wheel's size |
| v11.0.21 | Web app: the wheel is drawn in front of the particles and sperm in every mode |
| v11.0.19 | Web app: lovemaking's Lyrical is calmer; the two streams come back together over the top and cross gently before fading; none stay at the bottom |
| v11.0.22 | Doc only: Ancestors wave 30 and 56 revised to version 3 (songs tied to John's Quaker, Congregationalist, Irish and Roman Catholic lines); backlog L4 Rename the data folders (`data\waves` to `data\free-waves`, `data\plans` to `data\wave-plans`) |
| v11.0.23 | Web app: redrawing follows Chrome's guidance for installed web apps: no redraw on returning to the app; a redraw only on canvas context loss (Chrome's events), an emptied layer, a size or pixel-ratio change (ResizeObserver, matchMedia) or the fonts loading, done once in the next frame; nothing polls; saving on hide, `pagehide` and `freeze` |
| v11.0.24 | Web app: the selected Chaos button's icon is black again (the rule that darkened it still named the old canvas, not the SVG used since v11.0.11) |
| v11.0.25 | Web app: a quicker return: a plain open of the app shows the saved copy at once and refreshes it in the background (after Android closes the app in the background, nothing waits for the network); Update and Reset still ask the network first |
| v11.0.26 | Doc only: the public `docs/` no longer holds `ref/5Rhythms-ref-code.md` (Windows-only, and it lists the sealed recordings); web app 11.0.26 |
| v11.0.27 | Web app: the Lovemaking mode checkbox's note is two lines: "The Rhythms of Lovemaking over the plan playing: tick it after choosing one." |
| v11.0.28 | Web app: the Lovemaking mode note no longer says to tick it after choosing: "The Rhythms of Lovemaking over the plan playing. A lovemaking plan has it on already." |
| v11.0.29 | Web app: the Lovemaking mode note reads "The Rhythms of Lovemaking over the plan playing: toggle on and off here." |
| v11.0.30 | Doc only: backlog S2 Web app: Chrome's PWA guidelines (Lighthouse, manifest, accessibility, offline and storage, discoverable and safe); web app 11.0.30 |
| v11.0.31 | Web app: ☰ no longer repeats the sources and trademark note the panels carry; it shows the version and a link to the code and spec on GitHub |
| v11.0.32 | Web app: ☰ keeps the trademark note (also at the foot of every panel), with the version and the GitHub link |
| v11.0.33 | Web app: zoomed in on the sensations of the rhythm showing, ◀, ▶▏, ♪⏭ and ⟲ move the zoom to the new rhythm's sensations |
| v11.0.34 | Web app: the zoom also follows the rhythm when a song is chosen in the song list and when a rhythm is marked 1–5 |
| v11.0.35 | Web app: the back button is ▏◀, matching ▶▏ (the bar on next was there to tell it from play) |
| v11.0.36 | Web app: the 0 button becomes Spotify ↗ (the plan or album chosen, else Roth's Initiation); ⌫ held clears the marks (0 twice on a keyboard still does); ▏◀ and ▶▏ always do something (with no plan they step the rhythm; at the first or last step a pop-up says so) |
| v11.0.37 | Web app: the Spotify button is solid Spotify green |
| v11.0.38 | Web app: the Spotify button looks like the ↗ buttons on albums (green tint, pale green arrow), with the word Spotify under the arrow |
| v11.0.51 | Web app: no white smears at the screen's edge (dots fade out and are let go before it); the breath cue is one 14 s cycle for the wheel's brightness and the centre circle (in 4, hold 2, out 6, hold 2); S opens Spotify |
| v11.0.50 | Web app: on returning from another app the whole app (not just the wheel) is held blank until its size settles, so the controls are not seen moving into place |
| v11.0.49 | Web app: returning from another app for more than a second blanks the wheel for three frames and fades it in, to hide flicker from Android's repaint |
| v11.0.48 | Web app: zooming into a sector's sensations also takes in the body ring, so its word (BODY for Flowing) shows; on Flowing it is the bottom edge of the screen |
| v11.0.47 | Web app: the Lovemaking panel's privacy line reads "Nothing you do here is sent or shared; it stays on this device." (it said "leaves your phone") |
| v11.0.46 | Web app: the Dance panel shows Roth's New Dimensions line for the rhythm, as the Windows app does |
| v11.0.45 | Web app: the Massage panel shows a line for each step of the route (Roth for feet, legs, neck, front and belly; Whitman for the back) |
| v11.0.44 | Web app: the Lovemaking panel shows a line of Roth's for each rhythm, not one line for all five |
| v11.0.43 | Web app: Reset it closes its panel at once and no slow step can hold it up; CI now presses Reset it for real |
| v11.0.42 | Web app: the middle wheel size is the starting default; full screen uses the large wheel and returns to the chosen size on leaving |
| v11.0.41 | Web app: the biggest wheel size fills the screen, limited only by its width or height |
| v11.0.40 | Web app: when a plan or album finishes, its last rhythm stays and the dance moves on to the free wave |
| v11.0.39 | Web app: the map's white dot moves smoothly in every mode: drawn between pixels, and gliding (about a third of a second) when the place jumps instead of leaping between bands |

Logs from every earlier version stay usable: their faults and fixes are in "Old Test logs", which is the only history a thread needs in detail.
