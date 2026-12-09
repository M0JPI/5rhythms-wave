# 5Rhythms app spec — 5Rhythms Wave

> **Public copy.** The master copy of this spec is kept in John's Claude project; this copy is made by `build/public_docs.py` from the common core and the web app's docs.

Version 11.3.1 · 9 December 2026. The core of the spec and its master copy, kept in the 5Rhythms project's library: what the apps share. Each app has its own spec beside it, with its reference docs: the web app's in `web-app/`, the other app's in its own folder (in the library only, never in the public copy). A public copy of the core and the web app's docs is in the web app's repository, `docs/` ("Editing this doc": the public copy). What changed when: "Version history", at the end.

| Part | Who reads it | What it holds |
|---|---|---|
| **1 For John** | John | working with Claude; what the apps do; the library |
| **2 Every thread** | every Claude thread | the working rules: model check, reading, answering, privacy, token use, wrap-ups, editing the spec |
| **3 Procedures** | the thread doing that job | plan questions and planning a wave playlist (each app's own procedures are in its spec) |
| **4 Reference** | threads, where a procedure points | an index of the docs; the plan file |
| **5 Backlog and history** | both | changes to the spec and to both apps; the version history of the spec and the web app |

Each fact lives in one place; elsewhere its section is named in quotes ("Plan file"). "This doc" means the spec: this core, the app specs and their reference docs; Part 4's index says which doc holds a section.

# Part 1 — For John

## Start here

**Working with Claude here.** The project is one long conversation: ask for what you need in your own words, and Claude picks the procedure and does the job in a thread. Results come in the conversation (Claude asks first before anything over about 15,000 characters), and every spec `.md` that changes is sent to you.
- **Model first.** Claude's first line says whether the model selected is the best one for the job ("Every thread": model check). If it isn't, Claude stops there: switch in the model menu and reply **continue**.
- **Cost.** Where a job can be done cheaply or dearly, Claude says so first and suggests the cheaper way; after big work it says in a line what it cost ("Token use").
- **Long chats.** Finish one job before starting the next. When replies slow down or start to forget, say **wrap up**: Claude saves everything, writes a short wrap-up note to the library (`claude/wrap-up-<date>.md`) and gives you a one-line prompt. Paste it into a new chat in this project, for example `Continue from the wrap-up. Read claude/wrap-up-2026-12-01.md and the spec.` After a compaction, check that the first reply says what is done, what is not and what is waiting on you, and say so if it doesn't match what you remember ("Wrap-ups, long chats and compaction").
- **Songs Claude can't find on Spotify.** If a song it wants is restricted, missing or won't play, Claude stops and asks you to search for it, with every missing song in one list so you are asked once. Send back the track links (or say "none"). Claude uses what you send for that wave only: it doesn't take your finds as a taste for those tracks, artists or styles unless you say so ("Every thread": songs Spotify can't find).

**What the apps do.** The 5Rhythms Wave apps show the 5Rhythms wave on Gabrielle Roth's inner Medicine Wheel, with the outer Emotions & Value Wheel's felt-sense and shadow elements around it. Credits, from the centre out: the medicine wheel from Gabrielle Roth, *Maps to Ecstasy* (New World Library, 1989); the felt-sense sensations ring inspired by Kelsey Blackwell, *Decolonizing the Body* (New Harbinger, 2023); the shadow ring from Gabrielle Roth, "Body and Soul", New Dimensions interview with Michael Toms (program 2704, 1998).
- **The web app** runs on plan and clock, with taps, in a browser or installed from Chrome: the dance, Rhythm Massage and the Rhythms of Lovemaking, Roth's albums and the wave playlists, with Open in Spotify links ("What the web app is", in `web-app/5Rhythms-web-app-spec.md`).
- **The other app** has its own spec and reference docs in the library; what it does is there, not here.
- The apps share the wave playlists ("Plan file"), the wheel, the map and the panels.

## In the library (the project's files)

- **The spec:** this core, `5Rhythms-app-spec.md`, the master copy; the web app's spec `web-app/5Rhythms-web-app-spec.md` and its reference doc `web-app/5Rhythms-ref-web-app.md` (Part 4).
- **The wrap-up note**, `claude/wrap-up-<date>.md`: where the last chat stopped, and the prompt to carry on. Only the newest is kept.
- **Your Spotify playlists:** `spotify_playlists.zip`, an Exportify export (2 Dec 2026: 68 playlists, 7,339 tracks with Spotify's figures). Replace it with a fresh export when your playlists change.
- **The other app's spec and files:** listed in its own spec.
- **Background:** `5Rhythms-handover-from-Gay-Eldership.md`, the handover into this project; where it and this doc differ, this doc holds.

# Part 2 — Every thread

## Every thread

- **Model check first.** Before any tool use beyond reading this doc and the wrap-up note, say in one line whether the model selected is the best Pro model for the job:

  | Job | Best Pro model | Effort |
  |---|---|---|
  | App change or fix (either app), backlog item; re-organising this doc | Opus | Medium |
  | Wave playlist (new, or a revision) | Sonnet | Medium |
  | A short factual answer about the apps or this doc; a doc-only wording change | Sonnet (Haiku is enough for a one-line answer) | Low |

  A job only the other app has (its own procedures) takes the model and effort in that app's spec.

  - **The best one is selected:** say so in that line and go on.
  - **It isn't** (a dearer model than the job needs counts too, because it spends John's usage): **stop** after that line, naming the model and effort to choose and why. No reading of code or data, no tool calls, no partial work. John switches and replies **continue**; the thread then starts the job as first asked, without checking or asking again.
  - **He replies continue without switching:** do the job on the model selected, and say once what that may cost (more usage on a dearer model, more risk of a missed rule on a cheaper one).
  - Effort can't always be seen from inside the thread: name the effort to choose, and don't claim to know the one selected. A request covering two jobs takes the more demanding one's model. A wrap-up is done on whatever is selected, without a check.
- **Read what the work needs.** This core, all of it; then the spec of the app the job concerns, all of it (`web-app/5Rhythms-web-app-spec.md`, or the other app's); then only the reference docs the job's procedure names on its **Reads** line (Part 4). A web app change reads `web-app/5Rhythms-ref-web-app.md`; the other app's changes, what its spec names. A wave playlist needs only this core, unless it draws on the other app's data (its spec's plan procedure). `project_read` returns a whole doc, so read each once per chat, and not again after your own edits or after a compaction unless the next step needs something the summary lacks. Follow the procedure the request calls for; where this doc and John's request disagree, say so and follow the request.
- **Answer first, reasons after.** Give the file or the finding first. Say what you are sure of and what you are guessing. Ask at most one question before starting, and only if something needed is missing; a plan request is the exception ("Plan questions").
- **Language and length.** British English; John's times are UK time (Europe/London). Results go in the conversation; before an answer over about 15,000 characters, ask whether he wants it in the conversation or as a library doc with a short summary.
- **Removing library files.** Before telling John to remove or replace a file in the library, check that no job in John's to-do (in each app's spec), the wrap-up note or a backlog still needs it, and name what replaces it. Never ask him to remove the newest of a kind ("In the library") unless a newer one replaces it.
- **Files.** Unzip each ZIP into its own new folder. Keep your own scripts in another folder, and run Python on uploaded data with `python -I` (an interpreter loads code from its own folder).
- **Reports with pictures.** Library docs are text only, so a report with charts or heat maps also goes out as a **private artifact page**: one HTML page with each figure in place and a caption saying what it shows, published from files with the images beside `index.html`, so the figures open full size. It starts visible to John only; he shares it from claude.ai if he wants to. Put its link at the top of the library doc and beside each figure's section, so later threads can find it; the page is a copy, so republish it when the doc changes.
- **Each app's own rules.** An app spec's rules for its threads hold on top of these (its privacy and sealing rules above all); on that app's work, read them before anything else.
- **Corrections.** Own them plainly. When John corrects a fact, recheck the finding it touches before going on.
- **Visuals:** nothing on screen shakes, and no text is doubled or ghosted (John's eyes). Check new drawing against this, and against overlaps, by looking at short headless screenshots of the app in the modes it appears in, before handing over ("Token use": screenshots); new text goes in black space, never by growing a box.
- **Songs Spotify can't find (v8.5.1).** When a song a plan, a wave or a tag job needs is restricted, empty, not playable or not found by one search per song, **stop and ask John to search for it**: don't swap in another track, don't guess a URI, and don't leave a gap unsaid. **Bunch the asks into one stop:** finish every search the job needs first, then give John one list of what is missing (title and artist, one line each, with what the slot needs: its rhythm, length and place in the wave), and ask him to send the Spotify track links, or to say "none" or name a substitute. Don't stop at the first missing song; do the work that doesn't depend on them, and use his answer to finish. A link he sends gives its title and artist (the oembed page `open.spotify.com/oembed?url=<link>` often does when the connector can't); its artist, length and tempo may be missing: say which figures are assumed and ask him to check them. **John's finds aren't his preferences:** a track he links or names is for that job only. Don't take it as liking that track, artist or style, don't weight later plans toward it, and don't save it to memory as a preference, unless he says so ("I like these", "use more like this"). The same goes for his accepting or rejecting a list: it settles that list only.
- **Keep this doc current.** When a thread learns something every later thread needs (a new rule), it says so and offers the change ("Editing this doc").

## Token use

John wants his plan's usage spent well: advice **before** work when a choice changes the cost, and a short **review** after big work. Measured on the 29–30 Nov app chat: about half the cost was context re-read at every request, a fifth was shell commands (each a request, long outputs staying in the context), and most of the rest was reading this doc whole and one full retype of it.
- **Fewer, bigger steps.** Every tool call re-reads the context: do several things in one command or script, never poll or wait in a loop, and don't re-read what is already in view.
- **Keep outputs small.** Filter and summarise (counts, the lines that matter); never print a whole log, file or test run into the conversation.
- **Never retype a long file:** edit it in place (output costs about five times input). To restructure one, move its sections with a script and rewrite only what changes.
- **Tests:** while iterating, the tests that touch the change; the whole suite once, before handing over; none for doc-only changes.
- **Screenshots and images** only where the look is the question. After a visual change, take the short screen checks (a few shots at one or two sizes, in the modes the change shows in); long runs across many sizes only when John asks (4 Dec 2026).
- **One thread per job.** Parallel threads each load the whole context: don't split an app change into threads for code, tests, screenshots and the doc.
- **Routine jobs at lower effort:** short answers and summaries don't need the effort an app change does.
- **Before work:** when a request has a cheap and a dear way, say so in one line before starting, with a rough size (small: a few requests; medium: tens; large: a hundred or more) and the cheaper option, e.g. "screenshots to check (medium) or trust the tests (small)?". Ask only when the answer changes what gets done; otherwise take the cheaper way and say so.
- **After big work:** one or two lines on what it cost and what would have made it cheaper; where the session can show its usage (an "explain usage" skill or a usage page), use it.

## Wrap-ups, long chats and compaction

The project is one long conversation, so Claude.ai will compact it: earlier turns are replaced by a written summary. What the summary leaves out, or gets slightly wrong, is gone, so anything that matters is kept where it survives.
- **Survives:** the library (the spec, the wrap-up note, the apps' files), the project's memory, and every file already sent to John.
- **Doesn't:** files in a working folder never sent or saved, a plan for the next step, the exact wording of earlier decisions, and what a script printed.

**When John says "wrap up"**, or when the chat is long or about to compact (say so in one line, with what it costs: more usage per reply, more risk of a dropped detail):
1. Finish the current job, or stop it at a clean point; don't start a large new one.
2. Save the work: any changed doc to the library and sent to John as `.md`; any file he needs, sent; nothing left only in the working folder. A fact every later thread needs goes into this doc (offer the change, or the backlog), not only into the note.
3. Write the **wrap-up note** to the library with `project_write` as `claude/wrap-up-<yyyy-mm-dd>.md` (a second one the same day: `…-<date>b.md`), then delete the previous wrap-up note, so the library holds only the newest. Keep it under about 3,000 characters, and in this form:

   ```
   # Wrap-up, <d Month yyyy>

   Continue from the wrap-up. Job: <the next job> (<model>, <effort>). Read `5Rhythms-app-spec.md` first, all of it, then the spec of the app the job concerns and the reference docs the job's procedure names; the core is the master copy.

   ## Where things stand
   - versions of the spec, the apps and the tools; files made, by name
   - results and decisions the next job needs that this doc doesn't hold yet

   ## The job
   1. numbered steps for the next job, precise enough to start without asking

   ## Rules to keep
   - the rules this job could most easily slip (and those its app's spec says always to keep)

   ## Then
   - the jobs after it, each with its model and effort

   ## John's to-do (check before starting)
   - what John still has to do, especially what the next job depends on
   ```
4. Tell John in a few lines what is done and what is pending, and give the prompt to paste into a new chat in this project, as a code block: `Continue from the wrap-up. Read claude/wrap-up-<date>.md and the spec.` (plus, after it, anything he has asked to do instead).

**Starting from a wrap-up note** (a new chat, or after a compaction):
- Read the note the prompt names, then this core, the app spec and the reference docs the job needs. The note's job and model decide the model check; where John's prompt asks for something else, his prompt wins.
- Check "John's to-do" first, and ask in one question about anything the job depends on.
- Don't trust a summary or a note for what exists: check the library (and the working folder) before redoing work or saying it was done. Resend a file if unsure it reached John.
- After a compaction, don't repeat the model check or re-ask what John already answered; carry on from the last pending step, saying which it is.
- Where a summary or note and John's latest message disagree, follow John's message.

## Editing this doc

- **Who:** the thread that changes an app updates the spec with it; other threads offer a change and wait for John's yes (a change he asks for outright needs no offer).
- **Where:** each fact lives once, in the section that describes what the apps do now; elsewhere, name that section. What both apps share goes in this core (Part 1 what John reads or acts on, Part 2 the rules for every thread, Part 3 the shared procedures, Part 4 the shared reference); what one app does, in that app's spec (its Part 1 for John, its procedures, its backlog), with detail in its reference docs (a new section goes in the doc whose jobs need it, and into its spec's index). Agreed changes go in the backlog of the spec concerned: this core's for the spec itself and anything common to both apps.
- **Version history:** one short line per version, in this core, for the spec and the web app; group old versions. The other app's history is in its own spec.
- **Numbers:** the spec and the apps share one numbering (from v11.0, 5 Dec 2026): the web app always carries the spec's number (`APP_VERSION` in `app.js`, shown in ☰); the other app takes it only when it changes (its spec says how). Raise the number at the top of this core on every change (a doc-only change takes a point number, e.g. 7.2.1), and an app spec's or reference doc's version line when it changes (it says the version it last changed in); every change gets a line in this core's history.
- **Saving:** the master copies are in the library: this core, `web-app/5Rhythms-web-app-spec.md` and `web-app/5Rhythms-ref-web-app.md`, and the other app's docs in its folder (its spec says where else they go). Start from a local copy and check it against the library's copy (the version line, and any change another thread made since), keeping those changes. Edit it in place (small edits, never retyping the doc), and put it back in the library as that file (`project_write` with `local_path`, to the same path).
- **The public copy:** after saving, make the repository's `docs/` with `python3 build/public_docs.py <folder holding the core and web-app/>` in a clone of `M0JPI/5rhythms-wave`, and push. The public copy is this core and the web app's two docs, copied as they are. Nothing about the other app goes in these three docs beyond a pointer to its spec (the build refuses a copy that names it): what it does belongs in its own spec, and its docs never go in the public copy.
- **Every save** also sends John each changed `.md` file itself, so he can read it rendered, then says in the conversation what changed.

# Part 3 — Procedures

Shared procedures; each app's own are in its spec (the web app's: web app changes). Each starts after the model check and the reading in "Every thread".

## Plan questions (every plan request)

Before planning, ask John in one pop-up of multiple-choice questions (the question tool, at most four questions; in plain text where it isn't available), skipping any his request already answers. Every question puts one option first, marked **(Recommended)**, chosen from what he asked and the library (the reason in a few words in its description), so he can just accept:
1. **Style:** Adventurous (the character and arc of the wave first, Claude's own knowledge of the music used freely, bold bridges, rhythms that rest on judgement allowed and flagged); Balanced; Trustworthy (rhythms from his marks, titles first, smooth joins). Recommend Balanced by default; Adventurous for "surprise me", a free mix or "live adventurously"; Trustworthy for a first plan from an album or a class he'll lead.
2. **Length:** e.g. 30, 50 (the free wave's length, `free_wave_minutes`), 75 minutes. Recommend what he asked, else 50.
3. **Where from:** the home album or playlist only; it plus the library; the library plus tracks found with the Spotify search (marked `borrowed: yes`). Recommend the second for an album or playlist, the third only for Adventurous.
4. **Fresh or favourites:** fresh (low `danced`, not in the last week, never-played tracks allowed); favourites (rating 4–5); a mix. Recommend fresh.

Then plan without further questions, and say which answers were taken.

**What the styles change** (on top of the procedure below):
- **Trustworthy:** as written below; confidence rules as stated.
- **Balanced:** as written, but a contrast bridge is allowed where its `why` says what carries over.
- **Adventurous:** in this order: the wave's feel (Chaos that lets go, Stillness with real space, each rhythm's character strong), judged from the music itself and what is known of it; bridges with a reason you can feel (a pulse, key or texture carried over, or a contrast that makes the next rhythm land); one thread through the wave (a place, element, voice or journey); breadth (many albums and kinds of music, rarely or never danced tracks). His limits still hold: no rating 1–2, his tags respected, Flowing and Stillness leaning away from sung tracks (an exception argued in `why`). Each bet's `why` says what it rests on, and confidence stays below 0.6 where it rests on judgement, so the plan check flags it and his marks settle it.

## Procedure: plan a wave playlist

**Reads:** nothing more ("Plan file" is in Part 4); for a plan from the other app's data, its spec's plan procedure and its Reads line too.

For every wave playlist, for either app, after "Plan questions": from an album, a playlist, or a free mix.

1. **Rhythms:** give each song its `segments` and a confidence saying what they rest on, in this order: John's marks; titles naming a rhythm; your own knowledge of the songs. Keep the confidence below 0.6 where a song rests on judgement or a guess.
2. Shape: about Flowing 20%, Staccato 20%, Chaos 20%, Lyrical 15%, Stillness 25% (`plan_target_shape`), in wave order, with no big BPM or energy jumps between neighbours. Chaos needs real drive, and Stillness real space. In Flowing and Stillness, lean away from tracks with `vocals: sung`; a track with no `vocals` is unknown, so judge it by what you know of it. A lean, not a rule: a sung track that fits best may stay, with a line in `why`.
3. Use Spotify's exact titles, artists, albums and durations, and give every song its `spotify_uri`. **Take them from the Exportify export first** (v8.3; `spotify_playlists.zip` in the library, matched by first artist and title): no search, no widget. Search with the Spotify connector only for songs not in it, and say which you couldn't find. **Search sparingly (v8.1.2):** each Spotify search shows a widget in John's chat that can't be switched off, so search once per song with its title and artist (a query naming several songs returns playlists, not tracks, so don't combine them), and never repeat a search for a song. Leave out, before searching, music that isn't on Spotify (Bandcamp-only music), or name it under `gaps`. A search that comes back restricted, empty or not playable (Emerald Hill Zone, 2 Dec) counts as not found: don't search again and don't swap in another track unasked: collect it for one ask to John ("Every thread": songs Spotify can't find). Write each `artist` as Spotify's first artist only ("Plan file"). Write `spotify_playlist` as the playlist's own name, with no "5R · " in front (John, 5 Dec 2026; older plans keep theirs, and the example in "Plan file" predates this).
4. Where the home album or playlist can't fill a rhythm, borrow with the Spotify connector's search (judged from what is known of the track), mark it `borrowed: yes`, and explain each bridge in `why`.
5. **Check the plan** as the plan check does: time per rhythm against the shape (a rhythm more than 7 points off), steps out of the wave's order, tempo and energy jumps over 15% between neighbours where they are known, a borrowed share over a third, songs to check by ear (low confidence), and sung words in Flowing and Stillness. Fix what it flags where you can, and list what you couldn't under `gaps`.
6. Give: the `.wave.txt` (an album plan with the album as `home_album`); a short table (song, rhythm, confidence, why); every `spotify_uri` in order, one per line, ready to paste into a new Spotify playlist; and a reminder to open the `.wave.txt` in Notepad++, where the URIs are clickable.

**From a playlist:**
- There is no `home_album`: the playlist is the pool, and anything from outside it is `borrowed`.
- Put the songs in wave order, not playlist order. Leave out songs that fit no slot, and list them under `gaps`.
- Aim for at least two-thirds of the time from the playlist, and borrow only to fill a gap.
- The URI list is in wave order, for a new playlist.

A playlist in the Exportify export can be planned from it alone, judged on Spotify's figures and what is known of the songs (confidence below 0.6).

**A massage or lovemaking wave** (v10.0): write `shape: massage` or `shape: lovemaking` in the plan's header. The plan check then measures it against that session's shares instead of `plan_target_shape`, and a massage plan follows the route of the hands (the holds come back to Stillness), so its order isn't checked against the wave. Give every song `steps:` (v10.1): the massage step (1–6) from each point, like `steps: 0:00 2, 3:30 3` (a lone `steps: 4` for the whole song); with `segments:` changing rhythm mid-song where the route does, a session following the plan changes step and rhythm at those exact points, inside a track as well as between them (the plan check wants the steps 1 to 6 in order). Put the songs in the route's order: Stillness for holding the feet, long Flowing for the legs and back, Stillness for the hands, a short Staccato for the thumbs up the spine, Flowing for the front, Lyrical for the face, and a long Stillness for the hand on the belly. In Flowing and Stillness lean away from sung tracks as everywhere, and respect tags John gave in a session (v10.2: `not for massage`, or a feeling). A lovemaking wave follows Roth's order, slow to build, with real time after the peak, and puts its mid-song `segments:` changes on Roth's points: Staccato from 35% of the plan's length, Chaos 55%, Lyrical 70%, Stillness 82% (the plan check gives "Roth's points" and flags any more than 3 points off). Place a point where the music turns; otherwise at the time, and say so in `why`. From v10.1 a session follows its plan while it plays, and the clock only off it.

**For the web app:** add the plan's file to the repository's `playlists/` and its name to `playlists/order.txt` ("The repository and the build" in `web-app/5Rhythms-ref-web-app.md`); one plan file serves both apps.

# Part 4 — Reference

The detail threads need is in the app specs' reference docs, beside this core; each procedure's **Reads** line names the ones its job needs. What changed when is in "Version history" below.

| Doc | For | Its sections |
|---|---|---|
| `web-app/5Rhythms-web-app-spec.md`: the web app's spec | web app jobs | "What the web app is"; "Procedure: web app change"; its backlog and notes |
| `web-app/5Rhythms-ref-web-app.md`: the web app | web app changes, plans for the web app | "What it is"; "The screen"; "Modes"; "Albums and Playlists"; "Marks"; "☰ (settings)"; "What it keeps on the device"; "Installing and updating"; "The repository and the build" |
| the other app's spec, in its own folder | that app's jobs | its own index of its reference docs; library only |

## Plan file: `<name>.wave.txt`

One wave playlist, one file, used by both apps; the web app's own are in its repository's `playlists/`. Plain text (UTF-8).

```
kind:             wave_plan
version:          1
name:             69 Love Songs wave 1
created_by:       Claude.ai
spotify_playlist: 69 Love Songs wave 1
home_album:       69 Love Songs
spotify_playlist_url: (optional, v11.0.1) the playlist's link: the apps' Spotify buttons open it (after `spotify_album_url`, before the first song's `spotify_uri`)
spotify_album_url:   (optional, album waves) the album's link; spotify_album_start: the track it starts at
shape:            (optional, v10.0) massage or lovemaking: the plan check uses that session's shares,
                  and from v10.1 that session follows the plan while it plays
gaps:
  - no strong Chaos on this album; track 7 borrowed from the library

[song 1]
  n:          1
  spotify_uri: spotify:track:…
  title:      Song title exactly as Spotify shows it
  artist:     The Magnetic Fields
  album:      69 Love Songs
  duration:   3:02
  segments:   flowing
  confidence: 0.7
  borrowed:   no
  why:        rounded, steady, grounded

[song 7]
  n:          7
  title:      …
  artist:     Avital Califa
  album:      Transitions
  duration:   4:00
  segments:   0:00 chaos, 2:30 lyrical
  confidence: 0.8
  borrowed:   yes
  why:        album has no Chaos; closest tempo and energy to tracks 6 and 8
```

Field rules:
- **`artist`, `album`, `title`:** exactly as Spotify reports them; write `artist` as Spotify's first artist only (v8.1).
- **`duration`:** from Spotify, as `3:02.5` or seconds (`182.5`). Required (> 0); a song without a duration or segments is ignored.
- **`segments`:** a lone rhythm (`flowing`) or `0:00 flowing, 2:30 chaos`: time then rhythm, sorted, the first at 0. Rhythms: `flowing`, `staccato`, `chaos`, `lyrical`, `stillness`. The same form as every rhythm change in the apps' files.
- **`steps`** (optional, v10.1; massage plans): the massage step, 1–6, from each point: `0:00 2, 3:30 3`, or a lone `4` for the whole song. Same times as `segments`, sorted, the first at 0; a song whose steps can't be read has none (the plan check names it). A session following the plan shows the step there; without steps, the route's step at that point of the plan.
- **`n`:** the song's place in the playlist; the app orders songs by `n`.
- **`spotify_uri`:** the track's `spotify:track:…` URI from the Spotify connector's search, so John can build the playlist.
- **`why`:** a few words on what the song offers that rhythm. For a borrowed track, also why it was chosen to fit its neighbours.
- **`confidence`:** 0–1 (default 0.7 if missing). Below 0.8 is drawn fainter on the map, the more so the lower it is; these are where John's marks matter most.
- **`home_album`:** the album the wave is built from (may be omitted for a free mix). A plan from a playlist has none:
  - the playlist is the pool, and the two-thirds rule ("Procedure: plan a wave playlist") counts time from the playlist;
  - songs from elsewhere are `borrowed`;
  - its songs are in wave order, not the playlist's, so John builds a new playlist from the URIs;
- **`borrowed`:** `yes` for any track from outside `home_album`.
- **`gaps`:** rhythms the source can't fill well, and what was done about it. Don't force a song into a slot.

**Writing the file** (both apps read these rules):
- **Lines:** `name: value`. Names are the field names above, lower case with underscores. Lines starting with `#` are notes (dropped when an app next saves the file). Blank lines are ignored. Indent with spaces.
- **Blocks:** a line `[song 1]` (or `[track ...]`, `[album ...]`) starts a block, and its lines are indented two spaces. The file's own fields come first, before the first block (fields written after the blocks are accepted if they start at the left margin).
- **Lists:** one `- item` per line under `name:`, or `[a, b, c]` on one line. `[]` is an empty list.
- **Rhythm changes:** `segments: flowing` for a song on one rhythm from the start, or `segments: 0:00 flowing, 2:30 chaos` (a time, then the rhythm; times are m:ss, h:mm:ss, or plain seconds like 150.5). The same form is used for every rhythm change in the apps' files.
- **Times:** `duration: 5:24.7` or `duration: 324.7`.
- **Values:** `yes` / `no` for true / false (`true` / `false` also read), `none` for empty.
  - Titles, artists, albums and `why` are always taken as text exactly as written, so a song called `1979` or `Yes` needs no quotes.
  - Other text that looks like a number or yes/no goes in "quotes".
- If a line can't be read, the app names it and skips that file.

# Part 5 — Backlog and history

## Backlog

Agreed changes to the spec itself and to both apps; each app's own are in its spec's backlog. When John asks for an item, the thread builds it, marks it done with the version, and moves its description into the section it changes.

**Codes** (from v6.2.3, for every backlog): a letter for the area and a number in build order within it, never reused; every mention carries the item's name too ("S2 Web app: Chrome's PWA guidelines"), so a code is never on its own. **S** the screen and keys; **W** wave playlists; **K** the spec and the library (from 1 Dec 2026). The other app's spec adds its own letters.

**Done:**
- **K1 Split the spec** (v8.0.1, 1 Dec 2026): this core and three reference docs ("Editing this doc"); a quick job reads 61% less than the whole spec did, a planning thread 41% less.
- **K3 Split the spec by app** (v11.3, 9 Dec 2026): the common core and the web app spec (`web-app/`), and the other app's spec in its own folder, each with its reference docs; the public copy is the core and `web-app/` only ("Editing this doc"). John's choices: the plan procedures split (the common steps in the core), two folders with the old `ref/` copies removed, and "web app" for "phone app" everywhere, history included.

Nothing common to both apps is waiting to be built.

## Version history

The spec and the web app; the other app's history is in its own spec. Detail lives in the section that describes what the apps do now. Doc-only changes are marked "Doc only".

| Version | What changed |
|---|---|
| v11.3.1 | Doc only: the other app's text moves out of this core and the web app's docs into its own spec, so these three docs carry no hidden markers and the public build copies them as they are; web app 11.3.1 (number only) |
| v11.3 | Doc only: K3 Split the spec by app: this common core, the web app's spec and reference doc in `web-app/` ("Editing this doc"); the plan procedures' common steps and the plan file in this core; "phone app" becomes "web app" throughout; the public copy is the core and `web-app/`; web app 11.3 (number only) |
| v10.5–v10.6.8 | The web app 1.0, then 1.1: the free-wave map, wheel sizes, landscape and wide screens, full screen hides the top buttons; web 1.2: an Albums button (Roth's whole waves and Transitions) replaces the Lovemaking tab, and a Lovemaking mode checkbox at the foot of Albums and Plans; web 1.2.1–1.2.3: the Albums and Plans buttons show when active; massage and lovemaking begin at the start when entered; ☰ sets the free wave's length; web 1.2.4: an installable copy (manifest, offline, the desktop icon); web 1.2.5: the welcome, and the app on GitHub Pages; web 1.2.6–1.2.8: "Welcome, Faerie"; the wheel always fits; redrawn after Android drops the canvases; web 1.3 (v10.6): Open in Spotify on albums, plans and the song list; v10.6.5: web 1.3.5–1.3.10, Reset the app replaces Reload, the ♪≡ gold border, the lime Chaos icon on the buttons, the Spotify labels inside the help, GitHub Actions builds, tests and deploys the web app, Ancestors wave 30's playlist; Encounter 30 on the public site; v10.6.6: web 1.3.11, the free wave defaults to 30 minutes; v10.6.7: web 1.3.12, the smallest wheel side by side taller and thinner; v10.6.8: web 1.3.13, marks are never saved (export removed); doc only: no "5R · " in a new plan's `spotify_playlist` |
| v11.0 | One numbering: the web app takes the spec's version (11.0; it was web 1.3.13) and shows it in ☰. Doc: "Editing this doc": numbers |
| v11.0.1 | Doc: one spec for both apps: the core says what each does, the web app's detail moves to a new `web-app/5Rhythms-ref-web-app.md`, a web app change procedure; a public copy in the repository's `docs/` (`build/public_docs.py`) |
| v11.0.2 | Web app: Settings (☰), its Reset panel and the welcome open from the top of the screen; the other sheets stay at the bottom |
| v11.0.3–v11.0.4 | Web app: the smallest wheel side by side is a strip whose edges sit just outside "Childhood" and "Death" (v11.0.3 had "Seeing" and "poet"), at any screen size |
| v11.0.5 | Web app: ☰'s credits show only the version and build |
| v11.0.6 | Web app: the update bar, once dismissed, comes back when a newer build is out |
| v11.0.7–v11.0.9 | Doc only: backlog K3 Split the spec by app (common core, a web app spec); Ancestors wave 30 and 56 revised to version 2 from the first dance of the 30 (Ancestors Dance is Flowing); the web app takes the number with the spec |
| v11.0.10 | Web app: the wheel draws the five role icons (footprints, notes, nib, masks, hands) beside each practice word |
| v11.0.11 | Web app: the rhythm buttons' glyphs are drawn as SVG, so Android can't blank them while the app is in the background |
| v11.0.12 | Web app: a tap on a sector's sensations or shadow band zooms in to that sector; the inner wheel still steps the size; life stages and roles don't respond |
| v11.0.13 | Web app: zoomed in, the hub (Breathe) stays in its place at the centre of the zoomed wheel |
| v11.0.14 | Web app: in lovemaking's Stillness the sperm point inward, at the egg |
| v11.0.15–v11.0.17 | Web app: lovemaking's Lyrical tried other paths for the sperm (start at the bottom, round the outside to the top); taken back in v11.0.19 |
| v11.0.18 | Web app: Update and Reset load the newest page past GitHub's 10-minute server copy (a fresh address each time), so Update no longer reloads the old version |
| v11.0.19 | Web app: Lyrical's particles, the sperm included, move as designed |
| v11.0.20 | Web app: the sperm drawn 600, pale and solid, with two-circle heads, and Lyrical at a pace set for the wheel's size |
| v11.0.21 | Web app: the wheel is drawn in front of the particles and sperm in every mode |
| v11.0.19 | Web app: lovemaking's Lyrical is calmer; the two streams come back together over the top and cross gently before fading; none stay at the bottom |
| v11.0.22 | Doc only: Ancestors wave 30 and 56 revised to version 3 (songs tied to John's Quaker, Congregationalist, Irish and Roman Catholic lines) |
| v11.0.23 | Web app: redrawing follows Chrome's guidance for installed web apps: no redraw on returning to the app; a redraw only on canvas context loss (Chrome's events), an emptied layer, a size or pixel-ratio change (ResizeObserver, matchMedia) or the fonts loading, done once in the next frame; nothing polls; saving on hide, `pagehide` and `freeze` |
| v11.0.24 | Web app: the selected Chaos button's icon is black again (the rule that darkened it still named the old canvas, not the SVG used since v11.0.11) |
| v11.0.25 | Web app: a quicker return: a plain open of the app shows the saved copy at once and refreshes it in the background (after Android closes the app in the background, nothing waits for the network); Update and Reset still ask the network first |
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
| v11.0.59 | Web app: zoomed in, the particles keep clear of the zoomed wheel's edge, not of where the unzoomed wheel was, so they fill the free space |
| v11.0.60 | Web app: the massage body parts (FEET, LEGS, BACK, NECK, FRONT, BELLY) above the panel are buttons: tap one to go to the start of that step, as ▏◀ and ▶▏ do, on the free route or a plan; a plan that never reaches a part leaves it dim |
| v11.0.61 | Web app: a keyboard tab order (S2's accessibility step, part): Tab goes through the buttons in screen order, the wheel and the panel included, with a gold focus ring; Enter or Space presses the focused control; a sheet takes the focus while open, keeps Tab inside it and gives the focus back on closing |
| v11.0.62 | Web app: S2 Chrome's PWA guidelines done: Lighthouse in the build (accessibility, best practice and SEO 100; performance about 90), Chrome's installability check in the tests; the manifest's screenshots, shortcuts (Dance, Massage, Albums), maskable 192 icon, language and `launch_handler`; spoken names for the wheel, the map and play, pop-ups announced; touch targets 48 px; text 12 px or more; the faint grey and the selected Flowing and Staccato buttons darkened or lightened just enough for 4.5:1; reduced motion stills the particles and the breath cue; an offline page; storage kept; a description, share-link tags and a content-security policy |
| v11.0.63 | Web app: the install dialog's wide screenshot is 16:9 (1280×720), so it fits Chrome's box on a computer without scrolling, and both screenshots are JPEGs about a quarter the size; the build also registers the service worker on `localhost`, for the tests |
| v11.0.64 | Web app: the install box, the page description and the share-link text no longer name the Rhythms of Lovemaking; they read "for dancing, for touch and for closeness" |
| v11.0.65 | Web app: the install box, page description and share-link text are back as they were before v11.0.64 (they name the Rhythms of Lovemaking again) |
| v11.0.66 | Web app: the install box, page description and share-link text lead with the dance and no longer end on lovemaking: "Dance the 5Rhythms wave on the wheels, timed to your music: plans, Roth's albums, the Rhythms of Lovemaking and Rhythm Massage." |
| v11.0.67 | Web app: plans are called playlists on screen (the Playlists ▾ button, its sheet, the map label, the footer, pop-ups, ☰, the welcome, the install text); the files stay wave plans |
| v11.0.68 | Doc only: "wave plan" becomes "wave playlist" throughout the spec; W4's open question settled; web app 11.0.68 |
| v11.0.69 | The repository's `plans/` folder is now `playlists/` (build, sync script and docs follow; the built site is unchanged); doc fix: "a wave planned" had become "a wave playlistned" in v11.0.68; web app 11.0.69 |
| v11.0.70 | Web app: the pop-ups for a mark ("Staccato on the free wave", "Chaos from 2:10 in <song>") no longer say "(not kept)"; marks are still never kept |
| v11.0.71 | Web app: the pop-ups are wide enough for a short message such as "Staccato on the free wave" or "Stillness on the free wave" to stay on one line, even beside a narrow wheel; they stay on screen |
| v11.0.72 | Web app: zoomed in on the rhythm showing, when the clock (or a plan) moves the wave to the next rhythm the zoom moves to that rhythm's sensations, still zoomed in |
| v11.0.73 | Web app: the scroll bars (the panel, the sheets) are purple, a light thumb (#a98bd0) on a dark track (#241731), 5.6:1 against the track, above the 3:1 WCAG asks of an interface part |
| v11.2.3 | Both apps: half as many sperm (the web app 300, was 600); ref web app docs to 11.2.3 |
| v11.2.1 | Web app: the sperm drawn as S5's option 2 (an oval head with a pale rim and a lighter cap, a long tapering tail); ref web app doc to 11.2.1 |
| v11.0.58 | Web app: the soft glow in the rhythm's colour behind the wheel is gone altogether; the particles do its job |
| v11.0.57 | Web app: in the sensations zoom the glow behind the wheel is smaller and fainter, so more particles show, and Flowing's view runs in to the top of the hub |
| v11.0.56 | Web app: the particles keep moving while the sensations are zoomed in, instead of resting |
| v11.0.55 | Web app: Lyrical's Roth quote is "not to get married to a form, but to just keep falling through them…" then "It takes a lot of discipline to be a free spirit.", credited New Dimensions 1981 & 1998 like Staccato's; the sources line pairs program 2704 (Body and Soul, Michael Toms, 1998) with program 1598 (Hearts Aglow, Justine Willis Toms, 1981) |
| v11.0.54 | Web app: Staccato's quote now begins "the levels of the 'nice normal neutral neurotic' …" and ends "… containing many or all levels of being…", before "It takes a lot of discipline to be a free spirit."; colours as before |
| v11.0.53 | Web app: in Staccato's quote the words nice normal neutral neurotic are in the shadow sensations' pink, the quote marks and the rest white |
| v11.0.52 | Web app: Staccato's Roth line in the Dance panel is now "the 'nice normal neutral neurotic' …" with "It takes a lot of discipline to be a free spirit.", credited New Dimensions 1981 & 1998; the sources line credits the interview with Justine Willis Toms (episode 1598) |
| v11.0.51 | Web app: no white smears at the screen's edge (dots fade out and are let go before it); the breath cue is one 14 s cycle for the wheel's brightness and the centre circle (in 4, hold 2, out 6, hold 2); S opens Spotify |
| v11.0.50 | Web app: on returning from another app the whole app (not just the wheel) is held blank until its size settles, so the controls are not seen moving into place |
| v11.0.49 | Web app: returning from another app for more than a second blanks the wheel for three frames and fades it in, to hide flicker from Android's repaint |
| v11.0.48 | Web app: zooming into a sector's sensations also takes in the body ring, so its word (BODY for Flowing) shows; on Flowing it is the bottom edge of the screen |
| v11.0.47 | Web app: the Lovemaking panel's privacy line reads "Nothing you do here is sent or shared; it stays on this device." (it said "leaves your phone") |
| v11.0.46 | Web app: the Dance panel shows Roth's New Dimensions line for the rhythm |
| v11.0.45 | Web app: the Massage panel shows a line for each step of the route (Roth for feet, legs, neck, front and belly; Whitman for the back) |
| v11.0.44 | Web app: the Lovemaking panel shows a line of Roth's for each rhythm, not one line for all five |
| v11.0.43 | Web app: Reset it closes its panel at once and no slow step can hold it up; CI now presses Reset it for real |
| v11.0.42 | Web app: the middle wheel size is the starting default; full screen uses the large wheel and returns to the chosen size on leaving |
| v11.0.41 | Web app: the biggest wheel size fills the screen, limited only by its width or height |
| v11.0.40 | Web app: when a plan or album finishes, its last rhythm stays and the dance moves on to the free wave |
| v11.0.39 | Web app: the map's white dot moves smoothly in every mode: drawn between pixels, and gliding (about a third of a second) when the place jumps instead of leaping between bands |

