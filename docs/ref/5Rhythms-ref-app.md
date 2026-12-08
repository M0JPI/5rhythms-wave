# 5Rhythms app spec — reference: app behaviour and files

> **Public copy.** The master copy of this spec is kept in John's Claude project; this copy is made by `build/public_docs.py` and leaves out John's to-do, the Windows app's detector procedures and `ref/5Rhythms-ref-detector.md` and `ref/5Rhythms-ref-code.md`.

Version 11.2 · 8 December 2026 (the version this doc last changed in). One of four reference docs of the spec, this one for the Windows app (its plan file serves the phone app too); its core, `5Rhythms-app-spec.md`, is read first, and its Part 4 index says which doc holds each section named in quotes. Here, as in the core, "this doc" means the spec. This one: how the app chooses the rhythm and draws the map, and the files it keeps (plans, feedback, free waves, the track library, track names), John's Spotify playlist exports, with the borrowing rules: for planning, tagging and what to collect next.

## How the app chooses the rhythm

**The trust order** is the same on screen, in the library and in the summary:
1. **yours** (John's marks; in the library also imported marks);
2. **named** (a title naming exactly one whole rhythm word: Flowing, Staccato, Chaos, Lyrical or Stillness);
3. **planned** (the active plan live; plan feedback in the library);
4. **listening** (live: the detector, steered by heard votes; in the library: the `heard` vote).

The footer labels are in "Start here". This holds in Auto Detect and Test. **Massage and lovemaking** (v10.0) put the session's route first, in every detection mode but Test: the wheel follows the session's plan while one has the playing track (v10.1: its rhythms at the plan's time, "From the plan <name>."), otherwise the route of the hands or Roth's wave by the minutes into the session, and your 1–5 on the session (never kept) take over as that map shows ("From the massage route.", "From Roth's wave.", "From your mark.", "From the wave after your mark."; `detector.route`, `session.Session.now`). **One encounter** (v8.8) assumes the wave completes within the film: up to your last mark on it, a mark holds until the next as everywhere; after your last mark the rest of the wave carries on over what is left of the film, as its map shows ("The map without a plan"; `wavemodel.film_mark_key`), and the footer says "From the wave after your mark." once it has moved on. A new mark always takes over. **One encounter runs in D Manual** (v8.9): entering it (E, or the automatic site match) switches detection to Manual (but D Test stays D Test, v10.4, as for massage and lovemaking), with a pop-up; leaving it, to the dance or to encounter with music, switches back to Auto Detect; entering again, Manual again (`App.set_detect`, from `_now_playing`). D still changes it while there. In Manual nothing listens: before your first mark the wheel follows the film's own wave by how far through it is ("From the film's wave."), then your marks, then the wave carrying on after your last mark. In Manual, John's marks then the plan; Off ignores everything but the keys. Plans never write to `marks.txt`.

**Heard votes steer listening but are never taken as certain.** Every play of 30 s or more outside D Test adds a vote (the library's `heard`). From v6.2 a Test play (half or more of its playing time in D Test) adds none: Test runs are listening runs for the logs, often of the same albums again and again, and their votes would make a guess look settled. Its features, scores and profile still count. Votes earlier Test plays added can be removed with the app's `--forget-test-heard` switch (below).
- Live, a track heard before starts in the rhythm earlier plays began with, once 2 plays agree at 60% or more.
- Each moment, the vote is multiplied into the detector's probabilities with a weight that grows with plays and agreement: 1 play 0.3; 3+ agreeing plays about 0.9. No rhythm is ruled out outright (each keeps a floor of 0.02), but the hold is strong (checked 2 Dec): against a rhythm the vote doesn't hold, about 3 times with 1 play, 10 with 2 and 31 with 3+, and about 211 times with a wave album's place as well, while the detector's own probabilities rarely differ 30-fold. So after 3 agreeing plays listening seldom moves off the vote: your marks are what change it (backlog D7 Steering strength).
- The footer then reads "Listening (heard in library)".

**A wave album's place steers listening too.** While a wave album plays in order (a Raven Recording release, as the Bandcamp page title's label says, or a Gabrielle Roth album), how far through the album it is (`album_frac`, 0–1) is multiplied into the detector's probabilities with weight 0.9 (`ALBUM_WEIGHT`).
- The shape comes from `plan_target_shape` laid end to end: Flowing the first 20%, Staccato to 40%, Chaos to 60%, Lyrical to 75%, then Stillness. It eases over 5% at each edge and never rules a rhythm out.
- With heard votes as well, both are multiplied in.
- The album's track lengths come from `track_names.txt` (Bandcamp), else the library's order, else (Spotify, first time) the track count as if every track were this one's length.
- A track of 30 minutes or more (a continuous mix) is a wave by itself (its own position).
- Evidence so far: on the 29 November Reveal run, John's four marks all fell where the album's place put them, against two of four for listening alone. Replaying that log with the weight brought Cik Cik from Chaos to Staccato, but not Re-reveal from Lyrical to Stillness. One album is little evidence: check it on other Raven albums.
- Compilations (Roth's *Selected Works*) aren't laid out as one wave, so the steer misleads there.

**The blind detector** is listening that is never told the plan, title, marks, heard vote or album's place. It runs on every play outside Off, and because it is never steered, plays don't just repeat the last answer. Its rhythm is each play's heard vote, the feedback's `heard`, and the Test log's `blind`. From v5.2 both detectors run blind side by side (`blind_v1`, `blind_v2`); `blind` is the active one's.

**End-of-track prompt** (settings.txt `confirm_prompt`, default yes):
- When: after a track of a minute or more with no marks, on which the rhythm came from listening for at least 80% of the time.
- What: a quiet box to the right of the 5 Stillness button shows, for 20 s, what listening showed (one rhythm for a track under `whole_track_max_s`, else the changes): "Enter = yes, that's right · Esc = no". Enter saves it as John's marks (and, in Test, writes a `mark` event to the log).
- Long tracks (over `whole_track_max_s`, which keep their changes): each shown change is first moved to where the detector's per-second scores cross over (from 60 s before to 20 s after it, less 5 s for the sound measures' lag; `crossover.py`), so Enter saves well-placed changes.

## How the app uses a plan

**Top of the screen:** the active plan's name, and "song 3 of 12" or "this track isn't in the plan".

**Bottom map:** with a plan active, the wave map is shaped to the whole plan (sum of durations).
- Each song's stretch is coloured by its planned rhythm(s), with thin lines and its number between songs. Low-confidence stretches are fainter; borrowed songs get a small gold diamond.
- A marker shows position through the whole playlist (earlier durations + current position).
- If John marks a different rhythm, that song is recoloured from his mark onwards; a title that names a rhythm is drawn in it. So the band under the marker is always the wheel's rhythm (the same trust order).
- A track that isn't in the plan leaves the marker where it was ("this track isn't in the plan: the dot waits"), while the wheel follows listening.
- Nothing in it glides or shakes.

**Plan check** (on C; a short static list; also written into the feedback as `plan_check`, a list of lines):
- time per rhythm against the target shape, settings.txt `plan_target_shape` (default Flowing 0.20, Staccato 0.20, Chaos 0.20, Lyrical 0.15, Stillness 0.25); a rhythm more than 7 points off is flagged;
- rhythm order: every step between planned rhythms that isn't the next one in the wave (Stillness → Flowing counts as the next);
- BPM and energy jumps above 15% between neighbouring songs, from the library profiles; tempo the short way round the octave (v8.4, M4; `audio.tempo_change`), so half or double time is not a jump and 150 to 85 bpm reads +13% (85 is 170 an octave up), not −43%; pairs not in the library are counted as unchecked;
- borrowed share of the running time, flagged above a third;
- songs to check by ear: not in the library, library source `heard` (or `detector`, or `cultural`: "cultural tag only") only, plan confidence below 0.5, or library confidence below 0.5;
- words in Flowing and Stillness (v7.4): each song planned mostly in one of them with `vocals: sung` is flagged, and with `voice-over` too when settings.txt `voice_over_in_quiet_rhythms` is `avoid` (`prefer` and `neutral` flag no voice-over); songs there with vocals unknown are counted, unflagged.

Planning threads run the same checks before handing a plan over.

## The map without a plan

**Album played in order:** when an album the library knows (3+ tracks with segments) plays in order, the map is the album, drawn like a plan ("Album in order · <album>", "track 2 of 10").
- Each track is drawn in its library segments, faint where they are only heard, with the dot moving through the whole album.
- It starts on the album's first track, or when a track follows the track before it.
- The order comes from Spotify's track numbers (stored as `album_track` once 3+ of the album's tracks have one), else from the order John has played it in (each track's `next`).
- Windows' media controls don't say whether Spotify is playing an album or a playlist, so a playlist holding the album's tracks in album order looks the same, which is fine for the map.
- A track out of order (shuffle) goes back to the free wave. A plan comes first.

**An album played in order is the wave.**
- It starts once a track follows the one before it on the same album (track number one up, or next in the library's order; with neither known, any track of the same album), and the track before joins it when the free wave held only that album. A wave album (Raven, Roth) starts at its first track (track 1, or the first in the library's order). A lone track 1 of any other album doesn't (v5.3): Spotify gives every playlist song its album's track number, so before that a playlist song that happened to be a track 1 turned the free wave into an album wave.
- It ends when the album stops: a track from elsewhere, a track out of order, shuffle, or a private track.
- Inside it, the wave is never split mid-track: it ends at a change of track once complete (through all five to Stillness), or before a track of 30 minutes or more, which is a wave by itself (Reveal's Continuous Mix).
- The map is the album where the library knows it (above); otherwise the free wave map, headed "album wave · <album>".
- It is saved as `data\free-waves\album wave <date>_<time>.txt` ("Free wave file").
- For a Raven or Roth album, a pop-up message says its order steers listening.

**The free wave** (otherwise): the wave John means to dance, settings.txt `free_wave_minutes` (default 50), drawn as five equal bands. Each rhythm's time to aim for is that length times `plan_target_shape` (Flowing 10, Staccato 10, Chaos 10, Lyrical 7.5, Stillness 12.5 minutes by default).
- **The dot.** Its place in a band is the time spent in that rhythm in this wave, added up across tracks (a new track in the same rhythm carries on); only playing time counts. The danced part of each band is painted; a skipped band stays unpainted.
  - Past a band's time, the dot waits at its edge and "+3 min in Staccato" shows; the right label reads "23 of 50 min".
  - The next rhythm, or a skipped one, moves the dot on. Going back to an earlier rhythm mid-wave goes back to where he had got to in that band.
  - The dot is always in the band of the wheel's rhythm and moves the moment the wheel changes. (Listening already holds a change 12 s before showing it, so a second wait here would put the dot out of step.)
- **A complete wave.** A wave that has been through all five rhythms and reached Stillness (20 s or more) is complete: the next rhythm that isn't Stillness starts a new wave (the dot comes in again, "wave 2"), so the full wave stays intact with no stray tracks after it.
  - If a rhythm was skipped, Stillness or Lyrical back to Flowing (after 60 s of Lyrical + Stillness) starts the new wave instead.
  - A track playing when a wave ends is split there: its part so far goes in the finished wave, the rest in the new one (`from` / `to`).
- **Plan songs during a free wave:** once a free wave is under way (2 minutes), a track that is in a plan adds to the free wave instead of starting the plan (a pop-up message says which plan; W follows it), unless it is the plan's song 1, which starts the plan. Before 2 minutes, any plan song starts its plan.
- **Ending and saving.** A wave ends when the next one starts, when an album played in order starts or stops, after 10 minutes without music, when a plan starts, or when the app closes. A wave of 5 minutes or more is saved as `data\free-waves\free wave <date>_<time>.txt` (an album's as `album wave <date>_<time>.txt`).

**In massage and lovemaking** (v10.0): the map is the session's own, across its length (settings.txt `massage_minutes`, `lovemaking_minutes`): the route of the hands, or Roth's wave with a starburst on the crest of Chaos (shares in the core, "Display and the A page": massage and lovemaking). Your marks redraw it (`Session.spans`): in massage a mark holds until the next step of the route; in lovemaking, as one encounter's film (`film_spans` with `session.ROTH_BOUNDS`). The dot is at the minutes into the session; no plan, album or free wave is shown, built or saved. **On a plan** (v10.1; `App._session_plan`, `Session.follow`, `session.plan_spans`, `plan_steps`): while the playing track is in a plan with this session's `shape:` (the one already followed first, then as picking by track chooses), or in the plan chosen with W, the map is that plan's segments across its length and the dot at the plan's time (the song's start in the plan plus its position); marks hold until the plan's next change; a massage plan's `steps:` give the panel's step (without them, the route's step at that point of the plan). Off the plan the clock carries on at the same fraction of the route (`Session.unfollow`). Right and Left (v10.3; `Session.bounds`, `skip`) move to a step's or rhythm's start: the plan's `steps:` or its rhythm changes when it has them, else the route's steps or `ROTH_BOUNDS`; on a plan as an offset from the music's time, cleared when the song changes or the plan is left. Nothing goes to the plan's session or feedback. V, T and Shift+1–5 (v10.2) set the playing track's `vocals`, `tags` and `rating` in the library as in the dance; `danced` and `last_danced` don't change.

**In the encounter modes** (v8.7):
- **One encounter (page 3):** the map is the film's own wave ("two breaths, one wave", the film's shape: Flowing 16%, Staccato 51%, Chaos 26%, Lyrical 4.5%, Stillness 2.5% of its length), the dot at how far through the film you are ("63% through the film"). Once you mark the film (1–5, Enter or a click on the bar), the map is redrawn from your marks ("· with your marks"; `wavemodel.film_spans`), still assuming the wave completes within the film (v8.8): the film's shape up to your first mark, never past the rhythm marked (a late mark means the film is still in that rhythm); each mark's rhythm until the next; and after your last mark, the marked rhythm and then each later rhythm in the wave's order, sharing what is left of the film in the film's own proportions (the marked rhythm keeps what is left of its band, at least half of it). The wheel follows the same assumption ("How the app chooses the rhythm"). Unmarked, it stays the default map; 0 (which clears the film's marks) brings the default back. No free wave is built or saved (the film is private).
- **Encounter with music:** the map works as in the dance: a plan, an album in order, or the free wave, built and saved the same way (v8.7; before, it showed the plain five bands and kept no free wave).

## Text file format (everything the app keeps)

Everything the app keeps is plain text in the `data` folder beside the program, written to read and edit in Windows Notepad (UTF-8, Windows line ends): settings, marks, the track library, track names, plans, plan feedback, free waves and output levels. The exceptions are the Test logs (`.jsonl`, one reading per second; `_all_summary.txt` is the readable report) and the trained models (`wave5\detector_v2.json`, `wave5\detector_v3.json`). If `data` can't be written to, the app says so at start and stops.

Rules (a planning thread writing a plan must follow these):
- **Lines:** `name: value`. Names are the field names below, lower case with underscores. Lines starting with `#` are notes (dropped when the app next saves the file). Blank lines are ignored. Indent with spaces.
- **Blocks:** a line `[song 1]` (or `[track ...]`, `[album ...]`) starts a block, and its lines are indented two spaces. The file's own fields come first, before the first block (fields written after the blocks are accepted if they start at the left margin).
- **Lists:** one `- item` per line under `name:`, or `[a, b, c]` on one line. `[]` is an empty list.
- **Rhythm changes:** `segments: flowing` for a song on one rhythm from the start, or `segments: 0:00 flowing, 2:30 chaos` (a time, then the rhythm; times are m:ss, h:mm:ss, or plain seconds like 150.5). The same form is used for `planned`, `marks`, `heard`, `shown` and `changes`.
- **Times:** `duration: 5:24.7` or `duration: 324.7`.
- **Values:** `yes` / `no` for true / false (`true` / `false` also read), `none` for empty.
  - Titles, artists, albums and `why` are always taken as text exactly as written, so a song called `1979` or `Yes` needs no quotes.
  - Other text that looks like a number or yes/no goes in "quotes".
- **Small tables:** `scores: flowing 0.1, staccato 0.2, chaos 0.6, lyrical 0.05, stillness 0.05`.
- If a line can't be read, the app names it (the plan list under W shows the file and the line) and skips that file.

**The old folders** (v8.0; `oldfiles.py`): backups (`library.before_*`), earlier reports (`rebuild_loud_*`, `forget_test_heard_*`) and superseded feedback copies go to `data\old` (plans' copies to `data\playlists\old`); every rhythm tags or vocals file moves to `data\imports\old` once it is merged (v8.2: the newest too; before, the newest stayed), and one not merged stays. The newest report of each kind stays beside `library.txt`. Each start tidies what earlier versions left. Nothing reads the old folders (the imports, the plan list, P1 Prepare uploads), and they can be deleted.

**The renamed folders** (v11.1, L4 and W4; `paths.rename_folders`): the plan files live in `data\playlists` (was `data\plans`) and free and album waves in `data\free-waves` (was `data\waves`). On first start (and when Prepare uploads runs) an old install's `data\plans` and `data\waves` are renamed, every file kept (plans, `.feedback.txt`, `.unmatched.log`, the `old` folders); where the new folder already exists nothing is done. The upload ZIP holds `playlists\` and `free-waves\`.

Old stores are never read: the `.json` files (`settings.json`, `marks.json`, `library.json`, `*.wave.json`, `track_names.json`), the `%APPDATA%\5RhythmsWave` folder and `progressions.txt`. Old ones can be deleted. Planning threads must write `.wave.txt`.

**`data\start_times.txt`** (v8.3; `app.write_start_times`; safe to delete): one line per start under `starts:`, newest last, 20 kept: the date, the version, then seconds from launch to the window, the wheel (the start frame), the library loaded and the first full frame (`ready`), and the library's track count. P1 Prepare uploads sends it, so a thread can see what is slow on John's laptop.

**`data\output_levels.txt`** (v5.2; `levelcheck.py`; safe to delete): one `[output <name>]` block per output the app has heard Spotify on, with `usual_db` (the 75th percentile of the last 240 one-minute medians heard there, minutes judged quiet left out), `minutes`, `energy_range` (energy's loudness range a settled session reached there, `[lo, hi]` dBFS) and `recent` (the minute medians). An output with fewer than 10 minutes uses the default: Realtek −10 dB. From v5.5 an `energy_range` outside −80 to +3 dBFS or wider than 50 dB is dropped on reading, so no one needs to edit the file.

## Plan file: `data\playlists\<name>.wave.txt`

```
kind:             wave_plan
version:          1
name:             69 Love Songs wave 1
created_by:       Claude.ai
spotify_playlist: 69 Love Songs wave 1
home_album:       69 Love Songs
spotify_playlist_url: (optional, v11.0.1) the playlist's link: the phone app's ↗ opens it, and from v11.2 the Windows app's S and Spotify button (after `spotify_album_url`, before the first song's `spotify_uri`)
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
- **`artist`, `album`, `title`:** exactly as Spotify / Windows media controls report them. The app matches in three steps:
  1. artist, album and title, ignoring case, accents, punctuation and apostrophes (`&` reads as "and");
  2. failing that, artist and title alone, if only one plan song has them (catches "(Remastered)" or compilation albums);
  3. failing that, the same without a title's ending such as "(Remastered 2010)", "[Live]" or " - Radio Edit".


  Windows reports only a track's first artist, so write `artist` as Spotify's first artist only (v8.1). The app still takes a longer artist on either side: an artist matches the other's whole artist or its first artist (the text before a comma, semicolon, slash, "feat.", "ft." or "featuring"), in all three steps; where that leaves more than one plan song, the track stays unmatched.

  Unmatched tracks are listed in `data\playlists\<name>.unmatched.log` and in the feedback. For Bandcamp, where the page gives no track names, see "Bandcamp and other unnamed tracks".
- **`duration`:** from Spotify, as `3:02.5` or seconds (`182.5`). Required (> 0); a song without a duration or segments is ignored.
- **`segments`:** a lone rhythm (`flowing`) or `0:00 flowing, 2:30 chaos`: time then rhythm, sorted, the first at 0. Rhythms: `flowing`, `staccato`, `chaos`, `lyrical`, `stillness`. Same form as the app's `marks.txt`.
- **`steps`** (optional, v10.1; massage plans): the massage step, 1–6, from each point: `0:00 2, 3:30 3`, or a lone `4` for the whole song. Same times as `segments`, sorted, the first at 0; a song whose steps can't be read has none (the plan check names it). A session following the plan shows the step there; without steps, the route's step at that point of the plan.
- **`n`:** the song's place in the playlist; the app orders songs by `n`.
- **`spotify_uri`:** the track's `spotify:track:…` URI from the Spotify connector's search, so John can build the playlist (the app ignores it; it matches by names).
- **`why`:** a few words on what the song offers that rhythm. For a borrowed track, also why it was chosen to fit its neighbours.
- **`confidence`:** 0–1 (default 0.7 if missing). Below 0.8 is drawn fainter on the map, the more so the lower it is; these are where feedback matters most.
- **`home_album`:** the album the wave is built from (may be omitted for a free mix). A plan from a playlist has none:
  - the playlist is the pool, and the two-thirds rule of the borrowing rules counts time from the playlist;
  - songs from elsewhere are `borrowed`;
  - its songs are in wave order, not the playlist's, so John builds a new playlist from the URIs;
  - the app follows it like any plan (matched by names, picked by its first song), but the album map and album steering don't apply.
- **`borrowed`:** `yes` for any track from outside `home_album`.
- **`gaps`:** rhythms the source can't fill well, and what was done about it. Don't force a song into a slot.

## Feedback file: `data\playlists\<name>.feedback.txt`

**When it is written:** when the plan's last song ends, when the plan is turned off (W), or when the app is closed with a plan active, once its songs have played for 30 s in all. A plan loaded and turned straight off writes nothing, so it can't replace the last dance's file. An earlier feedback file for the same plan is kept in `data\playlists\old`, renamed `<name>.feedback.<date>_<time>.txt` (v8.0; before, beside the plan).

**Top level:** `kind: wave_feedback`, `plan`, `plan_file`, `plan_version`, `started`, `ended`, `completed` (true if the last song played to its end), `tracks`, `unmatched` (tracks played during the plan that matched no song), `plan_check` (the plan check's lines).

**Per song** (every song in the plan, played or not):
- `n`, `artist`, `album`, `title`, `borrowed`, `confidence` (the plan's)
- `planned`: the plan's segments
- `marks`: John's marks during this play (in segments form; 0 empties them, Backspace removes the one that applied)
- `heard`: the blind detector's segments (a change counts once it has held 20 s, dated from when it began to lead). For a track shorter than `whole_track_max_s` (settings.txt, default 600 s), one segment: the rhythm it heard longest.
- `skipped`: true if not played, or left before 80% of its length
- `seconds_played`
- `rating`: if John rated it during this play, else null
- `journal`: any J lines written during the song

## Free wave file: `data\free-waves\free wave <date>_<time>.txt`

Same form as plan feedback. An album played in order is saved as `album wave <date>_<time>.txt`: the same form, with `album` ("Artist — Album"), `label` where the page gave one, and `name` "Album wave: …".

**Top level:** `kind: free_wave`, `version`, `name`, `started`, `ended`, `wave` (1, 2, … in that session), `detection` (the mode it was danced in: `auto`, `manual` or `test`), `target_minutes`, `minutes` and `target` (per rhythm, minutes), `notes` (one line per rhythm, e.g. "stillness: 8.4 of 12.5 min").

**Per song** (`[song n]`, in the order played):
- `n`, `title`, `artist`, `album`, `duration`;
- `shown` (what the screen showed during the play, John's marks included) and `marks` (his marks for the track as they stood);
- `seconds_played` and `skipped` (left before 80%);
- for a track split by the end of a wave, `from` / `to`: the track positions in seconds where this wave's part begins and ends (`shown` keeps track positions).

Private tracks are never included. To make a plan from one, keep the songs and their order, use `shown` as the starting segments, and run the plan check.

## Track library: `data\library.txt` (upload it as it is; overview in `library summary.txt`)

One entry per track, keyed by `track_id` (`artist — album — title`, lower case). Summaries only: no per-second data, so it stays small enough to upload whole. Each track is a `[track artist — album — title]` block, and each album an `[album artist — album]` block, after the file's own fields.

```
kind:          track_library
version:       1
updated:       2026-11-28T16:00:00
backfilled:    2026-11-27T01:00:00
rescored_with: v2.0 (training set v1, 2026-11-27)
merged:
  - claude_training_set_v1.library.txt

[track gabrielle roth & the mirrors — trance — funkeridu]
  artist:         Gabrielle Roth & The Mirrors
  album:          Trance
  title:          Funkeridu
  duration:       11:29
  segments:       0:00 lyrical, 6:30 chaos, 8:10 lyrical
  source:         heard
  confidence:     0.45
  danced:         1
  last_danced:    2026-11-28
  rating:         none
  tags:           []
  vocals:         voice-over
  vocals_from:    you
  album_track:    3
  next:           gabrielle roth & the mirrors — trance — ...
  scores:         flowing 0.01, staccato 0.009, chaos 0.635, lyrical 0.322, stillness 0.023
  scores_version: v2.0 (training set v1, 2026-11-27)
  scores_exact:   yes
  profile:
    bpm:                      134
    energy:                   0.5
    …
  heard:
    plays:    1
    agree:    1.0
    segments: 0:00 lyrical, 6:30 chaos, 8:10 lyrical
    timelines:
      - 2026-11-28 | 0:00-11:29 | 0:00 lyrical, 6:27.9 chaos, 8:10.4 lyrical
  alt:
    teacher_title: …
  features:
    version: 2
    n: 410.0
    q:
      energy:      [0.71, 0.82, 0.9]
      x_attack_ms: [12, 18, 25]
  _n:
    scores:  410.0
    profile: 410.0

[album gabrielle roth & the mirrors — bones]
  artist:           Gabrielle Roth & The Mirrors
  album:            Bones
  tracks:           9
  seconds:          3400
  features_version: 2
  median:
    energy:      0.55
    x_attack_ms: 21
  iqr:
    energy:      0.3
    x_attack_ms: 14
```

**When it updates:** when each track ends (or the next one starts, or the app closes), after at least 30 s played, in every detection mode except Off; and at once when 0 or Backspace changes the track's marks. Ratings and tags are saved at once. Private (encounter-mode) tracks and the demo wave are never in the library. On first start the app builds it once from `marks.txt` and the Test logs in `data\tests` (`backfilled` records when; from v6.2 the logs give features, scores and profiles, not heard votes).

**Imports:** at start, every library (`.library.txt`, or an older `.json`) in the program's `imports` folder and in `data\imports` is merged in once (`merged` lists them; the same name as `.txt` or `.json` counts as one). The merge never overwrites John's marks, ratings or tags:
- a rating is taken only where he has none, and tags are added to his;
- `alt.teacher_title` and `alt.title_match_ignored` are kept, and other `alt` sources are added where he has none;
- heard timelines are added (newest 8 kept), and an imported one-play `alt.detector` guess becomes a heard timeline;
- detector scores, which are not his, are taken when they come from a different detector;
- an imported entry whose segments came from marks keeps them as `alt.imported` (source shown as `imported marks`) until John's own `marks.txt` has the track;
- private tracks are never taken.

A fresh install starts with an empty library (v8.0): the Claude-built seed library (`imports\claude_training_set_v1.library.txt`, "Detector": the Claude-built library) no longer ships, as it is already merged into John's and wasn't kept up to date. The program's own `imports` folder is still read if one is there.

**Rescoring:** when the v2 model's version differs from `rescored_with`, every track with stored `features` is rescored from its quartiles (`scores`, marked `scores_exact: no`). A track never played here (no `heard`) also gets a one-rhythm `alt.detector` guess from those features (source `detector`, the last resort); a track with heard votes doesn't. Tracks scored from every second heard by the same model (`scores_exact`) are left alone. (Rescoring still reads features of any version: it is a planning guess, not a baseline.)

Field rules:
- **`segments`:** from the best source available, in the one trust order: John's marks > imported marks > title naming the rhythm (a whole rhythm word, unless `alt.title_match_ignored`) > plan feedback > heard (the vote) > the cultural tag (v6.0, a track never played here) > `alt.detector` (never played here). The cowork tag never decides. John's marks take over from his first mark; before it, the next-best source stands. For a heard track shorter than `whole_track_max_s`, one segment: the rhythm the vote gives longest.
- **`source`:** `marks`, `imported marks`, `title`, `feedback`, `heard`, `cultural` or `detector`.
- **`confidence`:**
  - 1.0 for John's marks;
  - 0.9 for a title naming the rhythm, or for imported marks;
  - plan feedback takes the plan's confidence, +0.1 if John danced it through without correcting it, −0.2 if he skipped it (kept within 0.1–0.95);
  - heard: agreement × (1 − 0.5^plays) × 0.9, capped at 0.75 (1 agreeing play 0.45, 2 up to 0.68, 3+ up to 0.75);
  - `cultural`: the tag's confidence, at most 0.75 (`CULTURAL_MAX_CONF`), so it never counts as sure;
  - `detector`: at most 0.6.

  Treat anything below 0.5 as a guess, and everything `heard` as unconfirmed.
- **`heard`:** what listening heard, voted across plays.
  - `timelines`: one line per play, `day | from-to | rhythms`: the part of the track heard and the blind detector's rhythms (never told the title, marks, plan or the vote), newest 8 kept. `day` is `earlier` for votes merged from an imported library without a date.
  - `segments`: the track is cut into 5 s slots, and this is the slot-by-slot majority, with stretches under 20 s folded in.
  - `agree`: the mean share of plays agreeing with the majority, over the slots heard.
  - `plays`: how many plays voted (a play needs 30 s heard, outside D Test from v6.2).
  - **Forgetting Test votes** (v6.2; `forgettest.py`; the app's `--forget-test-heard` switch, its `.bat` removed in v8.0; John runs it once after installing v6.2, with the app closed and the training-set ZIPs in `data\training`): reads Test logs (`.jsonl`, folders, training-set ZIPs; by default `data\tests` and `data\training`), and for each play removes the one timeline of that track whose part heard it covers by 70% or more, preferring the play's own day, then a day either side, then a vote dated `earlier` (votes from the imported library, which was built from the 26–27 Nov Test logs). It backs up `library.txt` first (`data\old\library.before_forget_<date>.txt`), counts each changed track's vote again, re-chooses its rhythm, and writes `forget_test_heard_<date>.txt`. On training set 2's `library_training.txt` (29 Nov), training sets 2 and v1.2 together found 380 of its 408 heard timelines; the 28 left would be plays outside Test, or sealed tracks, which only the raw logs in `data\tests` hold.
- **`album_track`:** Spotify's track number on the album, when Windows reported one.
- **`next`:** the track that followed this one, played to its end, on the same album (learns the album's order where there are no track numbers).
- **`scores`:** mean detector probability per rhythm over the track (0–1, summing to about 1), averaged over plays by seconds heard.
  - `scores_version` says which detector made them (`v1` or the v2 version string); a new detector starts the average afresh.
  - `scores_exact` is true when they come from every second heard, false when rescored from stored quartiles.
- **`profile`:** median BPM (from v5.2 folded into 80–160, `bpm_folded`; from v8.4 the median taken on the octave circle, so a track at about 160 whose seconds read 159 and 80 isn't split; older entries may still hold an unfolded value, so compare half and double time); mean energy, brightness and percussive share (0 = all tonal, 1 = all percussive); pulse steadiness over 30 s (0–1); plus, from the stored features, the median density, onset rate, bass, harmonic/percussive balance (dB), pitch clarity, attack (ms), swing ratio, metre lean (triple minus duple) and gap share. Use these for bridges.
- **`features`:** `version` (the `FEATURES_VERSION` the measures follow; `features.py`), quartiles `[q25, median, q75]` of every v2 measure (names as in `wave5\detector_v2.json`; `x_` = an extra measure), and `n`, the seconds they rest on, blended across plays of the same version. A play's quartiles replace, never blend with, features of another version (or none: imported).
- **Quiet plays** (L2, v7.3; `loudplays.py`): a play whose median level is more than 15 dB under its output's usual level (`output_levels.txt`; the volume check's red line), or under −30 dB where that isn't known, is a different capture ("Level and volume": what C1 found), so it never blends into `features`, `profile` or `scores`, nor into the album's baseline; `quiet_plays` counts them. Its heard vote, marks and danced count still apply.
  - **Rebuilding from loud plays** (the app's `--rebuild-loud` switch, from the program folder: `.venv\Scripts\python.exe five_rhythms_wave.py --rebuild-loud`, with the app closed; its .bat went in v8.5, after John ran it on 3 Dec): reads Test logs (`.jsonl`, folders, training-set ZIPs; by default `data\tests` and `data\training`, a play read twice counted once), finds every track a quiet play of the current `FEATURES_VERSION` mixed into, forgets its `features`, `profile` and `scores`, hears them again from its loud plays in the logs, and rebuilds every album baseline. It backs up `library.txt` first (`data\old\library.before_rebuild_<date>.txt`) and writes `rebuild_loud_<date>.txt` (earlier ones move to `data\old`); marks, ratings, tags and heard votes are untouched. A track heard only quietly has no features until it is played again.
- **`albums`:** per album (key `artist — album`, lower case), the median and IQR per measure, built (`baseline.album_baseline`) only from tracks whose `features.version` is the current one, with the IQR from the pooled distribution of its tracks (each track's quartiles as a split normal, mixed by seconds), never the mean of per-track IQRs. `features_version` says which version. This is the album baseline the detector uses once an album has 900 s heard over 2+ tracks and its `features_version` is current; until then the live baseline serves. Album blocks from before v5.2 have no `features_version`, and those from v5.2–v5.4 have `features_version` 2 (energy pinned in many sessions); both are ignored until the album is heard again on v5.5 (`FEATURES_VERSION` 3), and a track's features of version 2 are replaced on its next play.
- **`danced`, `last_danced`:** how often and when John has danced it: played at least half way in Auto Detect or during a plan.
- **`rating`:** John's 1–5 (Shift+1–5 while it plays; a rating in plan feedback is applied too), or null.
- **`tags`:** John's own words (T while it plays). Respect them ("too twee", "voice-heavy", "not for Stillness").
- **Vocals** (W1 Vocals, v7.4; `vocals.py`): `vocals` is `none` (no words), `voice-over` (spoken guidance, such as Gabrielle's voice on a Mirrors track) or `sung` (lyrics); missing means unknown. `vocals_from` says who: `you` (V while it plays, or typed into this file; a `vocals` with no `vocals_from` counts as yours), `chat` (a vocals or rhythm tags file, with `vocals_confidence` 0–1: the tagging chat's guess, v7.5; 0.5 if it gave none) or `title` (a title saying "No Voice-over", case and punctuation ignored: `none`). Trust: you > chat > title; a chat never replaces yours, a newer chat guess replaces an older one, and a merged library never replaces yours. Confidence: yours 1.0, a title 0.9, a chat's its own. On screen: "Display and the A page" (rhythm tags on screen, vocals).
  - **The lean:** Flowing and Stillness lean away from `sung`. settings.txt `voice_over_in_quiet_rhythms` says how `voice-over` counts there: `prefer`, `neutral` (the default) or `avoid`. `none` leans towards them. Staccato, Chaos and Lyrical have no lean. It is soft: the plan check names the songs, and a planning thread weighs them ("Procedure: plan from an album", step 2); nothing is ruled out.
  - **Listening never reads it**, and it isn't in Test logs; a detector thread may join it to the logs by track id. Sealed tracks keep it in a safe library (it is John's knowledge, not the detector's).
  - **Vocals file:** `data\imports\vocals_<date>.txt`, merged once at start like the rhythm tags file (`merged` lists it): `kind: vocals`, then `[track <track_id>]` blocks with `vocals:` (and `artist`, `album`, `title`, `duration` so a track not yet in the library can be added; without a `title` it is skipped). Words such as `instrumental`, `voiceover` and `lyrics` are read as the three values. A `rhythm_tags` file may carry `vocals:` in its blocks too.
- **`alt`:** the other sources, kept so the best can be re-chosen later: `feedback` (segments, confidence, plan), `imported`, `teacher_title` (a teacher's own label for the track, e.g. Juriansz's transitions), `title_match_ignored`, and `detector` only for a track never played here. Planning threads can ignore it, except `teacher_title`.
- **`_n`:** internal weights for the running averages. Ignore it.
- **Rhythm tags** (v6.0; `rhythmtags.py`): `cultural_rhythm`, `cultural_rhythm_confidence`, `cultural_rhythm_date`, `cowork_rhythm`, `cowork_rhythm_confidence`, `cowork_rhythm_date`. `cultural_rhythm` is a Claude thread's tag from what is known about the track without the app's data; `cowork_rhythm` its tag from everything available ("Procedure: tag the library"). Rhythms in segments form, confidence 0–1. They are never truth for the detector (training, tuning or scoring). Steering listening with the cowork tag is backlog item D3 Tag agreement, then steering.

**Rhythm tags file:** `data\imports\rhythm_tags_<date>.txt`, merged once at start like an imported library (`merged` lists it). For each `[track <track_id>]` block it takes the tags; a track not in the library is added if the block has its `title` (so never-played tracks can be planned with); private ids are skipped; a tag older than the one the library holds (by `_date`, else the file's `date`) is ignored; confidence is kept within 0–1; nothing else changes, John's marks least of all. Once merged, the file moves to `data\imports\old` (v8.2), so a tags file still in `data\imports` after a restart wasn't merged (a line it couldn't read, or a name already in `merged`, which is never read again: give each file a new name).

```
kind:    rhythm_tags
version: 1
date:    2026-11-30
by:      Claude (5Rhythms project)

[track gabrielle roth & the mirrors — tribe — tsunami -- flowing]
  artist:                     Gabrielle Roth & The Mirrors
  album:                      Tribe
  title:                      Tsunami -- Flowing
  duration:                   5:00
  cultural_rhythm:            flowing
  cultural_rhythm_confidence: 0.95
  cowork_rhythm:              flowing
  cowork_rhythm_confidence:   0.9
  vocals:                     instrumental
  vocals_confidence:          0.8
```

**`library summary.txt`** (rewritten at start and after every save; read-only):
- overall balance per rhythm, with "sure" (marks, imported marks, titles, feedback ≥ 0.6) apart from "guess" (heard, `detector`, feedback < 0.6), against `plan_target_shape`, with how many 50-minute waves each rhythm's sure time could fill and its count of strong tracks (≥ 80% one rhythm, confidence ≥ 0.6, not rated 1–2);
- **worth confirming next:** guessed tracks in the two scarcest rhythms, most-agreeing first;
- strong tracks per rhythm;
- every album, with minutes per rhythm and a bar;
- **rhythm tags that disagree** (v6.0): tracks where the cultural tag differs from John's marks or the title, or from the cowork tag (by the rhythm each holds longest), worth a second look;
- every track by album, with `heard 3x 85%` for votes, and its tags (`cultural Flowi 0.95 · cowork Chaos+ 0.40`);
- in its key, one line counting the tracks by vocals (v7.4): no words, voice-over, sung, unknown.

A planning thread can read it for a quick picture, but should plan from `library.txt`.

## Bandcamp and other unnamed tracks

Bandcamp in a browser (and some other sites) tells Windows only the page's title, such as `Reveal | David Juriansz and Terrafunka | Raven Recording` (album | artist | label), with the length and position, but not the track's name. The app then:
- takes the album, artist and label from the page title (and drops the "▶︎" that Bandcamp puts in front while playing). A pause or play is not a new track: the sign toggling, a moment with no length while paused, or the page's media session going away while paused (held, paused, for up to 10 minutes) all keep the same play. A label's own Bandcamp site adds the label, so a Raven release is known as one even with no `track_names.txt`;
- names the track from `data\track_names.txt` if it has an entry with the same artist and album and a length within 3 s, and takes its track number (`n`) from there, so the album's order is known on a first play;
- otherwise shows it as "Reveal · track of 6:08 (name unknown)" and keys it by length: `track_id` = `artist — album — [368 s]`. In a Test log, its `track` line has `"named": false` and `page_title`.

Unnamed tracks still get their own marks, heard votes and library entries, but they won't match a plan or the same track heard on Spotify until they're named. A page that matches an encounter site stays private as usual.

**For every thread, unasked:** when a Test log, feedback, free wave or `library.txt` has unnamed tracks (`named: false`, or a `[368 s]` id), look up the album's tracklist (Bandcamp album page, Discogs, MusicBrainz) and match each track by artist, album and length (within about 3 s; the album order confirms it). Then:
1. give John a `track_names.txt` to save in the app's `data` folder, so these tracks are named from the next play;
2. if asked, correct the log itself: split plays where the position goes back to the start, give each its real name, length and `album_track`, and say what was changed in the header (`fixed`).

`data\track_names.txt`:

```
kind:    track_names
version: 1
source:  https://ravenrecording.bandcamp.com/album/reveal

[song 1]
  n:        1
  title:    River Town
  artist:   David Juriansz and Terrafunka
  album:    Reveal
  duration: 6:08.6

[song 2]
  n:        2
  title:    Angelfish
  artist:   David Juriansz and Terrafunka
  album:    Reveal
  duration: 5:08.7
```

- `artist` and `album` must be as the page title gives them; matching ignores case and punctuation.
- Give every song its `n` and `duration`, and list the whole album, so the app knows a wave album's order and lengths from the first play.
- `source` (a Bandcamp address) or a top-level `label:` gives the label when the page title doesn't.
- The file is reread when it changes, so no restart is needed. Several albums can share one file. Save it in the `data` folder.

## Spotify playlist exports (Exportify)

`spotify_playlists.zip` in the library (v8.3): John's playlists exported with Exportify (https://github.com/pavelkomarov/exportify), one CSV per playlist (UTF-8 with BOM; open with `utf-8-sig`). The 2 Dec 2026 export: 68 playlists, 7,803 rows, 7,339 different tracks; 620 of the library's 945 tracks matched one. Columns: Track URI, ISRC, Track Name, Album Name, Artist Name(s), Release Date, Duration (ms), Popularity, Explicit, Added By, Added At, Genres, Record Label, Danceability, Energy, Key, Loudness, Mode, Speechiness, Acousticness, Instrumentalness, Liveness, Valence, Tempo, Time Signature. A few rows have no figures (Energy empty): skip those for the figures. The app doesn't read it; threads do.

**Matching a track:** Spotify's first artist (before the first comma) and the title, each lower case, accents and punctuation dropped, and anything in brackets left out; one row per track (the first found). The library's `track_id` (`artist — album — title`) is not enough on its own: compilations and albums differ.

**What it is good for:**
- **Plans:** each matched song's `spotify_uri` (Track URI), `duration` (Duration (ms)) and Spotify's exact title, artist and album, without a search ("Procedure: plan from an album", step 3). An export keeps tracks Spotify has since removed, so a URI can be dead: when John says one is gone, leave it out. A plan from a playlist he exported can be planned from the export alone, without a Test play, judged on the figures and what is known of the songs (confidence below 0.6).
- **Tagging** ("Procedure: tag the library", step 7). Rules used on 2 Dec (`rhythm_tags_2026-12-02b.txt`), each only where the library has nothing already, and never over John's own:
  - vocals: Instrumentalness above 0.5 with Speechiness under 0.1 → `instrumental`, 0.4 (0.5 above 0.85); Instrumentalness under 0.05 with Speechiness under 0.15 → `sung`, 0.4; anything between, nothing;
  - cultural tag, only for a track with no cultural tag and no rating: Energy under 0.3 with Acousticness above 0.7 → Stillness, 0.3 (0.35 under 0.1 energy); Energy under 0.5, Acousticness above 0.7, Tempo under 100 → Flowing, 0.3; Energy 0.5 or more with Acousticness under 0.1 → Staccato at Tempo 105 or more, else Flowing, 0.3. At most 0.35 always (as a tag from tempo and genre alone), and never a cowork tag from the figures alone.
- **Joins:** a planning thread may use Energy and Tempo for a track the library has no profile for, as a weak guide to the BPM and energy jumps.

**Its limits:** the figures are Spotify's opinion of the recording, not truth, and not the app's measures: its Tempo can be an octave out (fold into 80–160 before comparing with `bpm_folded`), and its Energy and Loudness are on Spotify's own scales. They never train the listening model (no rhythm labels, no per-second data); they may be inputs to the D5 Combiner ("Backlog"); and the app's tempo is checked against them by M3 Tempo check against Spotify.

## Borrowing rules (for planning threads)

Use these when the home album can't fill a rhythm well, meaning it has no track for that rhythm with confidence of at least 0.6 and enough length to give the rhythm its share of the wave.

1. **Album first.** Borrow only to fill a named gap. Aim for at least two-thirds of the wave's time from the home album; if that isn't possible, say so and ask whether John wants a free mix instead.
2. **Strong in the missing rhythm.** Prefer library tracks whose segments give that rhythm for most of their length with confidence ≥ 0.8. Prefer `source: marks` above all, then `imported marks`, then `title`. A `heard` track with 3+ plays agreeing ≥ 80% is the next best. Don't borrow a one-play `heard` or a `detector` track unless nothing else exists, and flag it.
3. **Fit the neighbours.** Choose the track closest to the songs before and after it on the `profile`: BPM within about 15% (or a clean half/double), energy and percussive share close; density, attack and harmonic/percussive balance help break ties. The jump into a borrowed track is the weak point of the wave, so a nearer fit beats a stronger rhythm.
4. **Respect John's ratings, tags and vocals.** Prefer rating ≥ 4; never use rating 1–2, or a tag that rules it out. For Flowing and Stillness, prefer tracks without sung words, as "Procedure: plan from an album" step 2 says.
5. **Don't wear tracks out.** Prefer tracks with lower `danced` counts and not danced in the last week, unless John asks for favourites.
6. **Sealed tracks are fine to borrow.** Planning doesn't touch the detector, so sealed tracks (see "Sealed test set") can be used like any other. Don't draw any conclusion about the detector from their `heard` results in feedback.
7. **Be honest about bridges.** Mark every borrowed track `borrowed: yes`, explain the fit in `why`, and if no track fits well, offer the nearest and say what's wrong with it.
8. **Learn from feedback.** A borrowed track John corrected or skipped drops in confidence for that use (the app already lowers a skipped song's feedback confidence by 0.2); one he rated highly becomes a favourite for that rhythm.
