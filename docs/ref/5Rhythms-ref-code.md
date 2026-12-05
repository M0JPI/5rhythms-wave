# 5Rhythms app spec — reference: old logs, splitting and the code

> **Public copy.** The master copy of this spec is kept in John's Claude project; this copy is made by `build/public_docs.py` and leaves out John's to-do, the Windows app's detector procedures and `ref/5Rhythms-ref-detector.md`.

Version 11.0.1 · 5 December 2026 (the version this doc last changed in). One of four reference docs of the spec, this one for the Windows app; its core, `5Rhythms-app-spec.md`, is read first, and its Part 4 index says which doc holds each section named in quotes. Here, as in the core, "this doc" means the spec. This one: faults in logs from earlier versions, splitting Test logs, P1 Prepare uploads, the code map and the tests: for split threads, raw logs and app changes. "Sets so far" is in the Test logs and detector doc.

## Old Test logs (made by earlier versions)

All three training sets are already cleaned, and P1 Prepare uploads applies these fixes itself; a thread needs this section only for raw logs it is given.

**Telling the version:** from v4.9 the header has `app_version`. Before that, go by the date (`started`) and which fields exist: `play`, `replay`, `sealed`, `bl`, `steer` from v4.2; `spec`, `audio.spotify.crossfade` v4.3; `melody` v4.4; `audio.power` v4.7; `capture_open`, free waves' `detection` v4.10; `album_frac`, the track line's `label` v4.11; `features_version`, `blind_v1` / `blind_v2`, the `_lf` measures, `bpm_folded`, `bl` `drift` / `default`, `blind_agreed`, `mark` events v5.2; `features_version: 3` v5.5; `blind_v3`, `shown_conf` v7.2; `rhythm_tags` on track lines v7.3; `peak_db`, `floor_db`, `play_end` and `analyser_version` 5.4 v8.0.

Every thread reading a log (planning, analysis, run checks) allows for the faults below, and says which it found and what it did:

| Fault | Logs | How to spot it | What to do |
|---|---|---|---|
| **False replay at a track change** (Windows gave the next track's length and position before its name) | before v4.9 | a `track` line with `replay: true` whose `duration` differs from the earlier line for that `id`, followed within about 2 s by another `track` line (28 Nov: also with the same duration, holding 1–2 s) | fold its ticks into the following track; not a play or replay; correct the "At a glance" replay count |
| **Next track's first second on the old track** (the 26–27 Nov form) | before v4.9 | a track's last tick has `pos` more than 5 s below the tick before | fold it, truth too, into the next track |
| **Skips logged** | before v4.11 | a track with under 4 s of playing ticks | leave it out |
| **False crossfade** (any pref mentioning crossfade was read as the switch) | v4.3–v4.7 | `crossfade: true` with `crossfade_from` not `audio.crossfade_v2` or `audio.crossfade` (usually `audio.crossfade_migrated_to_ps`) | treat as off (John's is off): don't trim edges. One of those two keys: real. No `crossfade_from`: ask John |
| **Spotify volume misread** (the check read Spotify's Windows mixer row, which its own slider doesn't move) | before v5.2 | player volume 100% while `level_db` sits far below the output's usual range | go by `level_db`. The 26–27 Nov Spotify plays were quiet (`abs_energy` about 0.03–0.10, against 0.36–0.42 for Chrome plays the same evening on the same Realtek), most likely from Spotify's own slider |
| **Level-dependent features** (`act_*`, `pitch_clarity`, `chroma_entropy`, `crest_db`, `percussive`, `pulse`) | every version; `_lf` versions alongside from v5.2 | compare `level_db` / `abs_energy` between captures | never mix captures at different levels without the capture as a training group, never compare these across levels; the `_lf` versions don't hold either (1 Dec, C1), and more measures than these move ("Level and volume") |
| **`bpm_folded` wanders** (from 2 Dec, v8.4, known on analyser 5.4 too for humanised drumming other than its test's: backlog M5; M1: on a steady beat, analyser 5.3 read 120 and 96 bpm clips at 80 and 128, and held humanised drumming within ±3 of its median for 0–93% of seconds; John's Tsunami plays 11–54%, varying between plays of the same recording) | before v8.0 (analyser 5.3 and earlier) | `analyser_version` below 5.4 | use its track median at most, never its second-by-second steadiness |
| **BPM octave flips** (14 of 38 recordings, 26–27 vs 28–29 Nov) | every version (`bpm_folded` from v5.2, steadier from analyser 5.3) | the same recording's median `bpm` differs by about 2× | fold into 80–160 (or use `bpm_folded`) before comparing or training |
| **Album baselines mixed across captures**, IQR a mean of per-track IQRs (too narrow) | logs (`bl: album`) and libraries before v5.2 | a loud play about 7 IQR off its album's median on level-dependent features | rebuild baselines from the set's own seconds; from v5.2 the app rebuilds them and ignores the old ones |
| **Energy pinned through a session** (silence widened the range's quiet end without limit; the broken range was stored too) | v5.2–v5.4 (`features_version` 2) when a session began with or held silence; 29 Nov 21:05 throughout (sets v1.2 and 2 checked: only the first-track fault below) | `f.energy` above 0.95 for most of the log while `level_db` moves | leave out `energy` (and what derives from it) and that log's album baselines |
| **Energy pinned at a session's start** (the default −50 to −12 dB range put a loud first track at 1.0) | before v5.2 | a session's first track above 0.95 for its first minutes (Third Eye Chakra Chants, 29 Nov: 0.99) | leave out `energy` for that track, or its first minutes |
| **Missing onsets on quiet plays** (a fixed onset gate) | training set v1 logs | `onset_rate` 0 throughout a play | the five plays in "Detector" (training data): leave out of training, or replay |
| **v1 guesses only** | before v3.5, or `model.detector` `v1` or absent | no `blind` field | score `blind` where it exists, as v1's (from v5.2 `blind_v2` too) |
| **No sealed marks** | before v4.2 | no `sealed` on track lines | find them by album and track number ("Sealed test set") and drop them first |
| **No replays logged** (a repeat ran on as one track) | before v4.2 | ticks run past `duration`, or `pos` goes back near 0 mid-track | split at the reset (a wrong `duration` can look the same: "Waving Flags" logged 146 s, played 254 s) |
| **Capture on the wrong device** (after a silence the stream reopened on the default output; a monitor sleeping moved the music Dell ↔ Realtek) | before v4.10 | a `capture` whose `device` differs from the one before, often in pairs; or one within 12 s of a track's end | drop ticks from the first `capture` until the level returns to the track's usual range; one at a track's end is harmless |
| **Output switches seen late** (the device watcher never saw a change; `audio.device` and `master_volume` empty) | before v4.10 | `capture` for `digital silence while playing`, then `capture_open` naming another output; `audio.device: null` | drop ticks from the `capture` to a few seconds after `capture_open`; start a new segment there (the level differs) |
| **Encounter sites in the header** | before v4.7 | `settings.encounter_sites` | private: never quote them; drop them from any corrected log |
| **Bandcamp pause flicker** | before v5.2 | several 1–5 s `track` lines with the same page title and length | fold into one play; leave out lines under 4 s |
| **Marks after a track not in the log** | before v5.2 | compare `marks.txt` with the log | take them from `marks.txt` (from v5.2: the `mark` event) |
| **Summary name** `test_<date>_<time>_summary.txt` | before v4.6 | the file name | the same report |

Where a log has been corrected for any of these, say so in its header (`fixed`), as for unnamed tracks.

## Splitting Test logs (training and sealed sets)

From v7.1, P1 Prepare uploads does this on John's laptop ("Prepare uploads"), so a split thread is needed only for what its report lists for a thread to settle, or for logs it can't read. Either way the rules below hold. A split thread turns raw Test logs into a cleaned **training set** and a **sealed set**, so detector threads never handle raw logs, sealed data or private details. Each new batch of logs becomes the next numbered pair. Earlier sets are kept as they are; a correction to a set raises its point number (v1 → v1.1 → v1.2) and is described in its README.

### 1. Inputs
Test logs (`.jsonl` parts), `library.txt` and `marks.txt` from John's `data` folder. The app's `_all_summary.txt` is never copied into a set (it shows the blind results on sealed tracks).

### 2. Clean each log (in this order)
Record every change in the header's `fixed` block (`by`, `what`: a list of lines); every header gets one, even if it says "nothing needed fixing". Nothing else in the log changes: keep ticks, events and track numbers `n` as logged (don't renumber; a gap in `n` is a track that went to the other set, or a play under 4 s).
- **Private:** remove `settings.encounter_sites` (never quote or repeat the sites, even in the report). Private tracks (`private: true`) go in neither set.
- **Unnamed tracks:** name them first (standing rule; give John `track_names.txt`). Fold Bandcamp pause flicker.
- **Old-log faults:** apply the "Old Test logs" table for the log's version:
  - fold false replays, and the next track's first second, into the next track;
  - set a false crossfade to off (don't trim edges for it; with real crossfade, note `crossfade_s` in the README for the analysis to trim);
  - leave out tracks with under 4 playing seconds (after folding);
  - split runs-on where a repeat wasn't logged.
- **Capture reopens:** drop ticks and `blind_switch` lines from `t − silent_s − 1` to `t + 3` (from v4.10, to 3 s after `capture_open`). A reopen within 12 s of a track's end needs only that.
  - An **output change** is a reopen across which the median `level_db` (over 60 s each side, ignoring digital silence) moves more than 10 dB.
  - Before v4.10, drop the rest of the log (the loudness range stayed skewed), and say so.
  - From v4.10 (`loudness_reset`), also drop the first 20 s after `capture_open`, and keep the rest.
- **Truth:**
  - Truth is `truth_src` `track title` or `your mark`; `confirmed` stays apart.
  - Remove truth from the excluded titles ("Detector"), and from any other `truth_src` value (`truth_fixed` says why).
  - Change truth otherwise only at John's direction: set `truth`, `truth_src: your mark` and `truth_fixed` on the ticks concerned, and say so in `fixed`.
  - Compare `marks.txt` with the logs. A mark or confirmation made after a play (the end-of-track prompt) isn't in its ticks (from v5.2, it is a `mark` event). A `confirmed` mark John means as a label should be edited in `marks.txt` (drop the word `confirmed`) as well as fixed in the log.
- **Level:** report the median `level_db` (or `abs_energy` where there's no `level_db`) per player, and flag a capture below −30 dB as quiet in the README.

### 3. Decide sealed, play by play, by recording
- `sealed: yes` → sealed.
- Any play that is **the same recording as a sealed track**, whatever its flag or album → sealed.
  - Same recording means: Gabrielle Roth (or & The Mirrors); the same title once case, punctuation and an ending such as " - No Voice-over" or " - Drum Reprise" are ignored; and a length within 8 s of the sealed one (table below).
  - Where that isn't clear, compare the plays' curves of `f.energy`, `bright`, `bass` and `density` by position (best lag within ±20 s): the same recording correlates about 0.6–0.99 (lower across sessions), a different track about 0.1–0.3.
  - When still unsure, seal it (cheap) and say so.
- `sealed: check` that is not a sealed recording → **training**. The app flags whole compilations because some of their tracks repeat sealed recordings. Dropping all of them would throw away unique recordings without making the test any fairer, and sealing them all would add untested, unlabelled music to the sealed set.
- Logs before v4.2 have no flag: find the sealed albums by name, and *Trance* 5–8 by title (Bush Beat, Dervish Wind, Ghost Dancer, Medicine Dream – Drum Reprise) where there is no track number.

**Sealed recordings that reappear elsewhere** (length on the sealed album):

| Recording | Sealed on | Length | Also on |
|---|---|---|---|
| Wolf | *Bones* | 8:24 | *Stillpoint*, *Slow Flow Yoga Vol. 2* |
| Medicine Dream – Drum Reprise | *Trance* 8 | 5:36 | as "Medicine Dream" (5:32) on *Stillpoint*, *Slow Flow Yoga Vol. 2* |
| Crystal Cavern | *Ritual* | 8:23 | *Stillpoint*, *Slow Flow Yoga Vol. 2* |
| Prairie Ruins | *Ritual* | 7:24 | *Slow Flow Yoga Vol. 2* |
| Stone Circle | *Ritual* | 6:59 | *Slow Flow Yoga Vol. 1*, *Stillpoint* |
| Black Mesa, Cloud Mountain, Oceana | *Ritual* | 7:17, 7:29, 5:03 | *Slow Flow Yoga Vol. 1* |
| Red Wind | *Slow Flow Yoga Vol. 1* | 3:27 | *Stillpoint*, *Totem* |
| Stillpoint | *Slow Flow Yoga Vol. 1* | 6:02 | *Stillpoint*, *Tongues* |
| Stillness | *Slow Flow Yoga Vol. 1* | 5:58 | *Stillpoint* |
| Totem | *Slow Flow Yoga Vol. 1* | 6:41 | *Selected Works*, *Totem* (6:48) |
| Eternal Dance | *Slow Flow Yoga Vol. 1* | 9:13 | *Totem* (9:35): possibly the same recording, sealed to be safe |

**Checked and not sealed** (training):
- *Selected Works*: Night Whisper and Nomad (*Trance* 1–2), Eliana, Stefania's Song, Seducing Hades, Zone Unknown, Silver Desert Cafe, Labyrinth, Shavasana, and Dancing Path Chaos (group C).
- *Slow Flow Yoga Vol. 2*: Persephone's Song and Mother Night (also on *Luna*), the Talking Sticks (also on *Tribe*), Mansion's Of Gold, and Shaman's Prayer (*Trance* 4).
- *Tongues*: everything except "Stillpoint".
- *Totem*: Zone VI, Ritual, Eliana and La Cancion De Manuel.
- The EW1, EW2 and EW3 rhythm tracks share titles but are different recordings: EW2 and EW3 "Stillness" are not *Slow Flow Yoga Vol. 1* "Stillness" (lengths 6:34, 7:17, 9:51 against 5:58).
- Celtic Charm's "Stone Circle (Birds at Dawn)" is not Roth's "Stone Circle".

Add any new finding to these lists when updating this doc.

### 4. Flag in-sample plays
For each detector that made a set's `blind` field (from v5.2 logs: each of `blind_v1`, `blind_v2`), and for every detector since, flag the plays of recordings it was trained on (`in_<detector>_training: yes` in the training manifest), and say in the README that scoring that detector on them is in-sample.
- **Detector v1** was hand-set: nothing is in its training.
- **Detector v2.0** was trained on groups A–F: *Tribe* Tsunami 1–5, *Endless Wave Vol. 2* (all 10), *Initiation* Dancing Path 1–5 and *Selected Works*' "Dancing Path Chaos", *Endless Wave Vol. 3* Flowing–Stillness (not Warmup), *Transitions*' 8 rhythm tracks (not the Warm Up), and *Reveal*'s 10 tracks (not the Continuous Mix).

- **Detector v3.0** was trained on groups A–F of training sets v1.2, 2 and 3: the same recordings as v2.0 (group G for evaluation only), so `in_v3_training` marks the same plays (`splitlogs.DETECTORS`).

Each new detector version adds its own list here.

### 5. Outputs
- **Logs:** for each source log, `<name>_training.jsonl` and `<name>_sealed.jsonl` (only those with tracks for that set). Each header gains `fixed` and `split` (`by`, `from`, `set`, `kept_tracks`, `dropped_tracks`, `rule`). Ticks with no track go in training only; session events (`baseline`, `audio_state`, `idle`, `low_level`, `capture`, `end`) go in both; a `mark` event goes with its track's set.
- **Summaries:** `<name>_<set>_summary.txt`: tracks by album with truth seconds by rhythm, LOW (30 s or more under −50 dBFS) and replays, and the header's fixes. Training summaries add agreement of `blind` with truth per track and overall; sealed summaries never show agreement.
- **Manifests:** `manifest_<set>.csv` (UTF-8 with BOM), one row per play: `file`, `n`, `artist`, `album`, `title`, `track_number`, `duration`, `replay`, `seconds_logged`, `truth` (seconds by rhythm), `truth_src`, `confirmed_s`, `low_level_s`, `sealed_in_log`, `sealed_reason`, `file_sha256` (of the set's file, so the sealed set can be shown unchanged at evaluation), `onset_dead`, and in training `in_<detector>_training` for every detector so far.
- **Library:** the training ZIP holds `library_training.txt`: `library.txt` without the track blocks of sealed recordings and without the album blocks of every album holding one (those baselines are built from sealed tracks' features), with a `#` note at the top saying what was removed.
- **READMEs:** one per set: what's in it (plays, hours, truth seconds, in-sample share, capture level), which way the `check` plays went and why, every fix, what to replay or mark, and the line for a detector thread ("already cleaned and sealed-free; don't use the original logs"). The sealed README says not to look at blind results until the detector is frozen, and that John's marks on the sealed tracks are the answer key.

### 6. Checks before handing over
- No sealed recording in training, by flag and by the table above; no `check` play left undecided.
- No encounter site in any output file (search for the source headers' sites without printing them; the `fixed` note naming the setting is fine).
- Every header has `fixed` and `split`. The only `truth_src` values carrying truth are `track title` and `your mark`; the excluded titles carry none.
- No play under 4 playing seconds; no tick whose position falls back at a track's end.
- Every source line is accounted for: kept in a set, or dropped with a reason counted in the report (false replays, skips, capture seconds, output-change remainder).
- River-Town-style truth fixes applied where John asked, and nowhere else.
- Run the analysis tools on the new training set: its header checks must come back clean.
- Report the new row for "Sets so far", and update this doc (this section's tables, and "In the library") when asked.

## Prepare uploads (P1, v7.1)

**What it is.** `Prepare uploads.bat` in the program folder (or the app's `--prepare-uploads` switch, so the EXE has it too) makes everything John sends to the project safe, on his laptop, so no thread sees sealed results, encounter sites or private tracks. It does "Splitting Test logs" (every step and check) without Claude, and makes the rest of the `data` folder safe. Close the app first. `wave5\prepare.py` runs it; `splitlogs.py` splits the logs, `safedata.py` makes the other files safe, and `sealed.py` holds the recording rule.

**First run** (done for training set 3): close the app; put the training-set ZIPs in `data\training` (so it knows which logs are split already); for truth fixes, write `data\truth_fixes.txt`; run `Prepare uploads.bat`, add what it writes in `data\uploads\<date>_<time>\` to the library (`upload_<date>.zip`, replacing the older one, and the training set ZIP), and upload `prepare_report.txt` to the thread that settles it. Leave `data\sealed` where it is.

**Choices:** none, or `--all`: everything. `--logs`: only split new Test logs (training set, sealed set, run checks). `--file <name>`: one file made safe (a name in `data`, or a path); for a `.jsonl` it refuses (logs leave only inside a training set), and for an `_all_summary.txt` it writes that session's run check instead.

**What it writes,** in `data\uploads\<date>_<time>\`:
- `upload_<date>.zip`: the `data` folder made safe, with `settings.txt`, `marks.txt`, `library.txt`, `library summary.txt` (rebuilt from the safe library), `track_names.txt`, `output_levels.txt`, `start_times.txt` (v8.3), `plans\`, `waves\` and `imports\`. Windows line ends.
- `5Rhythms_training_set_<n>_<date>.zip`: the Test logs in `data\tests` not split before, cleaned and split as "Splitting Test logs" says: `<log>_training.jsonl` with `fixed` and `split` headers, `<log>_training_summary.txt`, `manifest_training.csv` (with `in_<detector>_training` for each detector, v1–v3), `library_training.txt`, `README.md` and `sources.txt` (the source logs). `<n>` is one more than the highest set it knows of (4 next).
- `run_check_<date>_<time>.txt` for each Test session split: the session's summary rebuilt from its parts ("At a glance", Spotify's settings, the output, power, the median level), with every sealed play's agreement and whole result hidden ("sealed: hidden") and left out of the album and overall figures.
- `prepare_report.txt`: what was written, what each log's cleaning fixed, what each file lost, what was left out, the checks, and **"For a thread to settle"**: a list a thread can settle from the list alone.
- The sealed set goes to `data\sealed\5Rhythms_sealed_set_<n>_<date>.zip` (the same files, without agreement or a library), never into the uploads folder.

**Made safe:**
- **Encounter sites:** the settings' and the app's default sites, and any found in an old log's header, are removed from `settings.txt` and every log header, and any song, track, mark or line naming one is left out. The report never names them.
- **Private tracks** (`private: true`, `private:` ids) are left out of everything, logs included.
- **Sealed recordings** (by flag and by the recording rule) in `library.txt` and imported libraries keep only their names, duration, `rating`, `tags`, `vocals`, `vocals_from`, `vocals_confidence`, `danced`, `last_danced`, `album_track`, `next`, the cultural tag, `alt.teacher_title` / `title_match_ignored` / `imported`, and segments only when they come from marks, imported marks or the title. Everything the detector heard goes (heard votes, `scores`, `profile`, `features`, `_n`, `alt.detector`, other segments, the cowork tag), with the album blocks of every album holding one. In plans, feedback and free waves a sealed song loses `heard` (and any blind field). John's marks on sealed tracks stay in `marks.txt`: they are the answer key.
- **Left out,** and listed in the report: `journal.txt` (no thread needs it), `truth_fixes.txt`, backups, earlier reports and anything else unknown; the old folders (v8.0) are left out without being listed. Never sent: `tests\` (Test logs and `_all_summary.txt`), `training\`, `sealed\`, `uploads\`.

**Which logs are new:** a log is already split if its name or its `session` and `part` are in a set it can see: the sources of training sets v1.2 and 2 (built in), and the manifests, `sources.txt` and headers' `split.from` of the set ZIPs in `data\training`, `data\sealed` and `data\uploads`. A log with no `end` line that changed in the last 5 minutes is still being written: it is skipped and reported.

**The recording rule** (`sealed.decide`): `sealed: yes` → sealed. A Gabrielle Roth track whose title (case, punctuation and an ending such as " - Drum Reprise" ignored) is a sealed recording's and whose length is within 8 s of a length it is known at → sealed. *Trance* with no track number → sealed by the 5–8 titles. A sealed title 8–30 s off, an unnamed Roth track, or *Trance* with neither number nor title → **sealed, and listed** in the report as unsure. Everything else, `check` plays included, → training. It doesn't compare sound curves, as a split thread may: length decides, and doubt seals.

**It never guesses:** unnamed tracks not in `track_names.txt` (with artist, album, length and page title, for a `track_names.txt`), unsure sealed plays, a truth fix that fits more than one track, marks in `marks.txt` that a play's ticks don't hold, a crossfade with no `crossfade_from`, and logs still being written all go in the report. Truth changes only from `data\truth_fixes.txt` (one per line: `Title: rhythm`, or `Artist — Album — Title: 0:00 lyrical, 6:30 chaos`).

**Old-log faults** it fixes, by the log's version ("Old Test logs"): Bandcamp pause flicker (before v5.2), false replays at a track change (before v4.9), a last tick fallen back (any), a false crossfade, repeats run on as one track (before v4.2, split with new numbers after the log's last track), plays under 4 s, capture reopens (an output change before v4.10 drops the rest of the log), excluded titles' truth and any `truth_src` that isn't truth. A track a thread already named (a title, but `named: false`) is taken as named.

**Checks before it writes anything** ("Splitting Test logs" §6, plus): every header has `fixed` and `split`; no sealed recording or private track in training; no encounter site, private id or sealed result anywhere in the upload, the training set or the run checks (a sealed track in a safe library holding anything past its list, a sealed album's baseline, a sealed play with a result in a run check); no Test log or `_all_summary.txt` outside a training set; no play under 4 s or fallen-back last tick; every source line kept in a set or dropped with a reason. If one fails, it writes only `prepare_report.txt`, headed STOPPED, with what failed.

## Code map (for the app thread)

Read the spec first: each section of the core and the reference docs says what the app does, and the module named here does it. `wave5\__init__.py` has the same map, and every module starts with a docstring saying what it holds and which section of this doc it serves. `five_rhythms_wave.py` only parses the switches and starts `App` (`app.py`: start-up, stores, wiring, helpers, the loop, shut-down; v8.0 split `main()` by section: keys in `appkeys.py`, the half-second step in `applisten.py`, the screen's state in `appdraw.py`). `visual.py` keeps the window, the layout and `draw`; the drawing is in mixins by section (`vis_wheel`, `vis_panel`, `vis_testbox`, `vis_maps`, `vis_overlays`; shared helpers in `vis_base`).

| Doc section | Module(s) | Key names |
|---|---|---|
| Hearing the music (Test logs: level, capture; Notes) | `media.py`, `audio.py`, `winaudio.py`, `demo.py` | `MediaWatcher`, `NowPlaying`, `TrackNames`, `PAGE_PAUSE_HOLD`, `Analyser` (`_hop_lf`, `_energy_range`, `seed_energy`, `_extra_lf`, `_extra_sustain`), `fold_bpm`, the octave circle (v8.4, M4: `tempo_pos`, `circular_median`, `tempo_median` for the library profile, `tempo_change` for the plan check), `pulse_bpm`, `LoopbackListener` (`_find_sound`), `DemoWave`; energy's range: `SILENT_DB`, `limit_range`, `plausible_range` (also used by `levelcheck.py`) |
| Every measure (Test logs: ticks `f`, `x`) | `features.py` | `FEATURES_VERSION`, `MEASURES`, `check_model_features`, `table` |
| How the app chooses the rhythm | `detector.py`, `marks.py` | `Detector.update` (the trust order only), `VERSIONS`, `set_version`, `next_version`, `trained`, `bases`, `scores_by`, `_score`, `_blind_step` (and `blind_by`), `_steer`, `_film_step`, `title_rhythm`, `MarkStore` |
| Listening's smoothing; film and album shapes | `wavemodel.py` | `WaveModel` (smoothing only; `lean_from_chaos`, v8.4: off for the shown model), `raw_scores` (v1), `wave_prior`, `ALBUM_WEIGHT`, `film_prior` |
| Detectors v2 and v3; baselines | `model_v2.py`, `baseline.py` | `load("v2" / "v3")`, `MODEL_FILES`, `DERIVED` (`bpm_fold`), `library_vector`, `DetectorV2.scores_with`, `Baselines.choose` (album / live / drift / default), `RunningBaseline`, `steady_weight`, `album_baseline`, `pooled_quartiles`, `album_usable` |
| Quiet plays (Track library: quiet plays; L2) | `loudplays.py`, `library.py` | `is_quiet`, `plays_in`, `rebuild`, `run`, `QUIET_BELOW_USUAL`; `TrackPlay.levels` / `usual_db` / `median_level` / `quiet`; `Library.record_play` (`quiet_plays`) |
| Heard votes (How the app chooses the rhythm; Track library `heard`) | `heard.py`, `library.py`, `forgettest.py` | `add_play`, `consensus`, `prior_at`, `start_key`, `track_order`; `TrackPlay.in_test` / `test_s`; `forgettest.forget`, `plays_in`, `match`, `run` |
| The app: start-up, the loop, shut-down | `app.py`, `applisten.py`, `appdraw.py` | `App` (`_start_up`: the window and the start frame; `starting`, `_started`, `_stores`, `_hearing`: the capture and media watcher, after the library (v8.3); `_wiring`, `_session`, `run`, `say`, `cycle_detect`, `shut_down`), `write_start_times` (`start_times.txt`, v8.3), `applisten.step` (`_sound`, `_capture`, `_low_level`, `_log`, `_plans_and_waves`, `_library_play`), `appdraw.draw`, `afterglow`, `status_line` |
| Keys (every key and click) | `appkeys.py` | `handle`, `_click`, `_typing`, `_menu_key`, `_key`, `OTHER_KEYS`, `backdate_for` |
| Keys: Enter, 0, Backspace; the end-of-track prompt | `app.py`, `appkeys.py`, `marks.py`, `plans.py` | `App.confirm_now`, `App.marks_changed`, `App.after_play`, `MarkStore`, `PlanSession.on_reset` / `on_unmark` |
| Plans, plan check, feedback | `plans.py`, `plancheck.py` | `load_plans`, `PlanSession`, `pick_plan`, `plan_view`, `check`, `artist_keys` (v8.1: a first-artist match, used by `Plan.find` and the check's lookup) |
| Massage and lovemaking (v10.0; the E sessions) | `session.py` (and `app.py`, `appkeys.py`, `detector.py`, `vis_panel.py`, `vis_maps.py`, `ornaments.py`, `plancheck.py`) | `Session` (`tick`, `mark`, `unmark`, `spans`, `now`, `view`; v10.1 `follow`, `unfollow`, `step`; v10.3 `bounds`, `skip`), `plan_spans`, `plan_steps`, `plans._clean_steps`, `plancheck._session_lines`, `MASSAGE_ROUTE`, `ROTH_BOUNDS`, `shape`, `page`, `fit_pages`, `breath_cue`; `App._session_step`, `App._session_plan` (v10.1), `App.breath_on`, `appkeys._session_key`, `appkeys._keepable` (v10.2), `appkeys._session_skip` (v10.3), `Detector.route`, `Visual._panel_session`, `_session_map`, `ornaments.star_burst`; `tests/test_sessions.py`, `tests/screens.py ses` and `sesplan` |
| Following plans: W, the plan list, picking by track | `planctl.py` | `PlanControl` (`press_w`, `on_track`, `tick`, `menu_*`) |
| The map without a plan; album waves | `freewave.py`, `albummap.py` | `FreeWave` (`track_starts`), `song_part`, `AlbumMap`, `AlbumPlay`, `album_fraction`, `is_wave_album`, `Library.album_order` |
| Track library, imports | `library.py` | `Library.resolve`, `record_play`, `rebuild_album`, `baseline_for`, `merge`, `import_libraries`, `TrackPlay` |
| `library summary.txt` | `summary.py` | `build` |
| Track library: rhythm tags | `rhythmtags.py` (and `library.py`, `summary.py`, `visual.py`) | `merge_tags`, `main_rhythm`, `at`, `tag_line`, `for_track(e, pos)`, `disagreements`, `CULTURAL_MAX_CONF`; `import_libraries` (kind `rhythm_tags`); `Visual.tag_pieces`, `blit_pieces`, `tag_colour`, the guess labels `guess_label_cells`, `_guess_labels`, `_guess_slot_widths` (v7.2), `TAG_MODES`; `_dance_footer`; the box's label line `_label_line`, `_baseline_text`, `_left_item`, `_label_tries` and `LABEL_STEPS` (v8.1; `_left_labels` in v7.8–v8.0) and `Detector.leads` |
| Track library: vocals (W1) | `vocals.py` (and `library.py`, `plancheck.py`, `summary.py`, `settings.py`) | `VALUES`, `parse`, `get`, `set_value`, `likely_order` and `cycle` (v8.5: V's order, most likely first, kept per track in `Library._v_order`), `from_title`, `merge_file`, `lean`, `counts`, `confidence`, `for_screen` (v7.5); `Visual.tag_pieces` (the vocals piece) and `_dance_footer` (vocals with any source; in U4 the rhythm tags too, `_footer_tags(rhythm_first=True)`, v8.5); `Library.cycle_vocals` (`later=True` from V: `save_soon`, `save_if_due` in the loop, v8.5), `Library.voice_over`; `import_libraries` (kind `vocals`); the V key (`appkeys._vocals`) |
| Text file format | `textfile.py`, `settings.py`, `paths.py` | `dump_tree`/`parse_tree`, `SETTINGS`, `app_dir`; v8.3's quick paths: a flat `[a, b]` list split on commas, a number checked first in `parse_scalar` (`_NUM_START`), `norm_key` cached (each reads exactly what the slow path reads) |
| Text file format: the old folders (v8.0) | `oldfiles.py` | `tidy`, `move_old`, `old_dir`, `old_reports`, `replaced_imports` (v8.2: the merged tags and vocals files, from the library's `merged`, after `import_libraries`), `_stem` (the same name as `.txt` or `.json`, also used by `import_libraries`) |
| Test logs: level logging (L3) | `audio.py`, `testlog.py`, `levelcheck.py` | `Analyser.peak_floor`, `TestLog._end_play` (`play_end`), `LevelWatch.play_info` |
| Every measure: steady folded bpm (M1) | `audio.py` | `steady_tempo`, `envelope_ac`, `Analyser._tempo_frames`, `_steady_bpm`, `TEMPO_*` |
| The window (place, full screen, resizing) | `window.py`, `visual.py` | `WindowPlace` (`resized`: no `set_mode` when the surface has followed), `Visual.resize` / `resizing` / `_draw_stretched`, `SETTLE_S`, `_sized` |
| Test logs: on screen in Test (checks) | `checks.py`, `levelcheck.py`, `winpower.py`, `winaudio.py` | `test_checks`, `_volume`, `_quiet_capture`, `LevelWatch` (`state`, `range_for`, `level_note`), `volume_reading`, `power_status`, `AudioStatus` |
| Prepare uploads (P1) | `prepare.py`, `splitlogs.py`, `safedata.py`, `sealed.py` | `prepare.prepare` (`Run`, `already_split`, `new_logs`, `split_logs`, `safe_data`, `final_checks`, `write`, `_one_file`), `splitlogs.Log` / `clean` / `decide` / `split` / `check_set` / `unaccounted` / `is_named`, `safedata.safe_library` / `training_library` / `safe_songs` / `run_check`, `sealed.decide` / `recording` / `SEALED_RECORDINGS` |
| Test logs, sealed tracks | `testlog.py`, `sealed.py`, `rhythmtags.py` | `TestLog` (`_baseline_fields`, `_agreed`, `mark_after`, `rhythm_tags`: L1), `rhythmtags.log_tags`, `strip_row`, `summary_lines`, `stats_lines`, `sealed.status` |
| End-of-track prompt, crossover timing | `crossover.py`, `library.py` | `crossover.refine`, `TrackPlay.guessed_order`, `score_sample` |
| The screen | `visual.py`, `vis_base.py`, `vis_wheel.py`, `vis_panel.py`, `vis_testbox.py`, `vis_maps.py`, `vis_overlays.py`, `dancer.py`, `ornaments.py`, `data.py`, `titlebar.py` | `Visual.draw(state)`, `_sperm` and `dancer.sperm_shape` with `Particles._swim` (the encounter modes' sperm, v8.6), `_egg` and `vis_wheel.egg_grains` (Stillness's egg, v8.6), `_film_marked_map` (one encounter's map from your marks, v8.7; `appdraw._film_marks` feeds it; `wavemodel.FILM_BOUNDS`, `film_spans` and `film_mark_key`, v8.8, shared with the detector so the map and the wheel agree), `_panel_fits` and `cols_by_fit` (one or two columns for the encounter text, v8.6; `_enc_*` and `_both_*` the sections), `draw_starting` (the start frame, v8.3), `_layout` (`fit=False`: the wheel only), `finish_layout`, `_keep_sized`, `_fit_panel_fonts` (`largest_fitting`), `sys_font`, `_test_box`, `_level_and_waterfalls`, `_test_strip`, `_analysis`, `_halo`, `_bass_glow`, `_plan_map`, `_wave_map`; `dancer_colour`, `beat_breath`, `cues_from`, `HaloScale`; the icon (v8.5): `appicon.py` (`icon_surface`, `set_window_icon` before the window opens; `apply_windows_icon` from `WindowPlace.open`: `icon.ico` by `LoadImageW` onto the window and its class, and the window's property store given `PKEY_AppUserModel_ID`, `RelaunchCommand`, `RelaunchDisplayNameResource` and `RelaunchIconResource` from `relaunch()`: the EXE itself, the launcher's path from `FIVE_RHYTHMS_LAUNCHER`, else `Run 5Rhythms Wave.bat`; `write_ico`; `wave5\icon.ico` for `Build EXE.bat`, remade with `python -m wave5.appicon`) |
| Display and the A page | `analysispage.py` | `Display` (`cycle`, `toggle_cue`, `toggle_labels`, `buttons`, `act`), `Feed`, `cue_texts`, `SECTIONS`, `CHECK_NOTES`, `OPTIONS`, `check_lines` |
| Detector analysis (not imported by the app) | `analysis\` (beside `wave5\`) | `logs.load` (`keep_low`, `tag_at`), `scoring.report`, `heatmaps.draw`, `logo.report`, `crosslevel` (`pair`, `holds`, `cross`, `logo_by_capture`, `input_sets`) |

**Data flow,** each half second:
1. `media` gives the track;
2. `audio` gives the sound measures;
3. `Detector.update` chooses the rhythm (marks, title, plan, then `WaveModel` steered by `heard.prior_at`), and runs the blind `WaveModel`s (the active detector's and the other's), scoring v2 against `Baselines.choose`;
4. `TrackPlay` notes the blind rhythm (the vote) and what was shown;
5. `FreeWave` / `PlanSession` advance; `LevelWatch` takes the level;
6. `visual.draw` gets one `state` dict (`appdraw.draw`).

When a track ends: `Library.record_play` (adds the vote, saves `library.txt` and `library summary.txt`), then `App.after_play` (free-wave record, end-of-track prompt).

**Start** (v8.3): `App._start_up` opens the window and makes `Visual(screen, fit=False)`, which builds the wheel's sectors but leaves the panel's font fitting (`_fit_due`), draws the start frame (`draw_starting`: the background, the wheel, "Loading the track library…" where the toasts go) and flips; `starting(note)` redraws it and pumps events, so Windows never thinks the window has stopped. Then the stores load, `finish_layout` fits the fonts, `_hearing` starts the capture and the media watcher (before, their threads ran during the library's parse and slowed it), and the first full frame draws the wheel in the same pixels (`test_start.py`). Measured headless with John's 945-track library (6.7 MB): the wheel at 0.26 s, the library at 1.0 s (v8.2: nothing until about 1.5 s); the text reader's quick paths took its parse from 0.67 to 0.57 s. Times on John's laptop are in `start_times.txt`.

**Layout** (v5.4): `_layout` does everything that depends on the window's size. Its slow parts are `_fit_panel_fonts` (the largest panel text at which every rhythm's panel fits, per panel kind; found by halving with `largest_fitting`, which picks the same step as trying each in turn, tested at six sizes) and `_build_sectors` (the wheel, drawn at 2×). Their results (`SIZED`) are kept for the last 3 sizes in `_sized`; fonts are made once per size in `_FONTS` (`sys_font`), cleared when a new `Visual` is made (fonts don't survive `pygame.quit`). A drag calls `resize` many times; `draw` stretches `_last_frame` (a copy of the last full frame, taken at the end of each `draw`) until the size has held for `SETTLE_S`, still counting `time_in`. Measured headless in the app thread (1000×700 to 1920×1080): a layout took 0.45–0.71 s in v5.3, once per size reported during a drag; in v5.4 0.15–0.4 s, once per drag. Times on John's laptop will differ. F11 and Esc lay out at once, and with the last 3 sizes kept, F11 and back, or maximise and restore, is immediate.


**The analysis tools** (`analysis\` in the program folder, with its own README and tests; `python -m analysis …` from the program folder) are the code detector-analysis threads run: loading training sets by the analysis rules, scoring, heat maps and leave-one-group-out checks. The app never imports them (and the EXE leaves them out). The app thread keeps them in step with the Test log format: when a log field changes, update `analysis\logs.py` and its tests. When they change, the app thread gives John a fresh `5Rhythms_analysis_tools_<date>.zip` (the README and the `analysis` folder) to add to the library, replacing the older one. The current one is `5Rhythms_analysis_tools_2026-12-04.zip` (M3 Tempo check against Spotify: `analysis.spotify`, with Spotify's figures on John's marks; 2026-12-01b, v8.0: L3's `peak_db`, `floor_db` and `play_end` as columns, `heatmaps.draw` and `logs.load_set` broken up; v7.3: `crosslevel.py`, the cross-level comparison of a level pair, `low_level` seconds kept and flagged on request, and the logged rhythm tags as columns; v7.2 added `blind_v3` and every logged detector side by side).

**Shipped files:** the app ZIP holds the program folder's contents directly (no folder inside it), so Windows' Extract All makes the one folder. The four docs are copies in its `docs\` folder, side by side: `5Rhythms-app-spec.md` (the core) and the three reference docs (from v8.5; v8.0.1–v8.4 had the core at the top and the others in `ref\`; "Editing this doc"); the app doesn't read them. `README.txt` holds only install, run and the `.bat` files, and points here. No library ships (v8.0): a fresh install starts empty. `Make desktop launcher.bat` (v8.5) compiles `launcher\Launcher.cs` with Windows' `csc.exe` (.NET Framework 4, in every Windows 10 and 11) into `5Rhythms Wave.exe` on the desktop, with `wave5\icon.ico` and the program folder embedded as the resource `folder.txt` (written by `cd`, read in the console's code page); it starts `.venv\Scripts\pythonw.exe five_rhythms_wave.py` when `.venv\requirements.installed` matches `requirements.txt`, else `Run 5Rhythms Wave.bat`; its intermediate file goes in `build\launcher\`. `Build EXE.bat` puts PyInstaller's `5Rhythms Wave.spec` and work files in `build\`: the `.spec` is a by-product, remade at every build, and any copy left in the program folder can be deleted. Removed in v8.0 as redundant: `preview.png`, `Forget Test heard votes.bat` (the switch stays), the seed library, `tests\test_album_waves.py` (merged into `test_album_wave.py`), and unused code (listed in the v8.0 history line).

### Refactoring and tests

Every app change is tested and, where the code it touches has grown, refactored, not only linted.
- **When to refactor:** a function past about 60 lines, a module serving two doc sections, or the same logic in two places. The reply says what was refactored and why. From v8.0 no function is past 60 lines; keep it so. Write for later chats: compact, a one-line module docstring naming its section, no long comments.
- **Screenshots** (v8.0): `python -I tests/screens.py shoot <program folder> <out folder>` takes headless screenshots of the whole app on a fake clock, a fake Spotify and synthetic audio (U0–U4 in Auto, Manual, Off and Test, help, the A page, a plan's map and check, encounter mode; at 1600×900 and 1100×700), the same pixels every run, and keeps the Test log beside them; `compare <a> <b>` checks two runs pixel for pixel. Take them before and after any change to the screen or the main loop: in v8.0 they caught two slips the tests missed.
- **Keep the map true:** a module's docstring names the doc section it serves; this Code map and `wave5\__init__.py` change with it.
- **Tests check behaviour, not only that code runs;** a change without a test of its own isn't finished. Run `python -m unittest discover -s tests -t .` from the program folder (about 100–150 s; the synthetic level clips take 25 s); a throw-away data folder (`tests\helpers.py` `TempData`); golden replay rows in `tests\data` (28 and 29 Nov logs). The analysis tools' own: `python -m unittest discover -s analysis/tests -t .`, when the Test log format changes.

| Test (file) | What it checks |
|---|---|
| T1 golden replay (`test_detector_golden.py`) | logged `raw` through `WaveModel` gives logged `blind`; logged measures through v2 give logged `raw` |
| T2 level (`test_level_free.py`) | synthetic clips at −45, −25, −6 dBFS: each `_lf` measure within 0.3 SD (no recorded clips ship yet) |
| T3 baselines, T5 migration (`test_baselines.py`) | pooled IQR; another `features_version` never used, and ignored until re-heard; drift on and off; the steady-session blend |
| T4 BPM folding (`test_level_free.py`) | half and double time fold together |
| T6 speed (`test_detector_golden.py`) | under 5 ms per second of music |
| T7 marks (`test_marks.py`) | 0, Backspace and Enter as "Keys" says |
| T8 Spotify volume (`test_spotify_volume.py`) | slider at 50% (by level) warns; stale prefs never used; clears within 15 s |
| Display (`test_display.py`) | the U cycle, cues, U3's guess, cue labels; headless D Off (marks untouched) and D Test runs per mode |
| Energy and guess lines (`test_energy_lines.py`, v5.5) | silence before loud music doesn't pin energy or enter the history; broken stored ranges dropped; guess lines apart, white on top |
| Test plays and heard votes (`test_test_heard.py`, v6.2) | Test plays add no vote; the forget option removes only the matching vote, backs up and reports |
| Rhythm tags (`test_rhythm_tags.py`, v6.0–v6.1) | import, newer wins, the cultural tag only for never-heard tracks (cap 0.75), cowork never decides; summary and plan check; fitting and colour on screen; box geometry unchanged |
| Resize (`test_resize.py`, v5.4) | `largest_fitting` matches trying each step; no layout mid-drag; layouts reused; a 125-size headless run lays out at most 3 times, no frame over 0.25 s |
| Detector v3 (`test_detector_v3.py`, v7.2) | loads, `bpm_fold`, no dead measures; golden scores on `golden_scores.jsonl` (`tests\data\golden_v3.jsonl`); v2 + v3 under 10 ms; Shift+D cycle and v2 fallback; all three blind; the one-time move to v3; `in_v3_training` |
| Guess labels (`test_guess_labels.py`, v7.2) | words, colours, mark/title/plan; short forms; own line, fixed place; tags unmoved; plain key when narrow; `strip_row` confidences |
| Tags in the log, quiet plays (`test_loud_plays.py`, v7.3) | L1: `log_tags` and the track line's `rhythm_tags`; L2: the quiet rule, a quiet play never blends, the rebuild uses loud plays only (a play read twice counts once), keeps ratings and tags, rebuilds the album baseline, leaves untouched tracks alone, backs up and reports |
| Vocals (`test_vocals.py`, v7.4) | the values and their aliases; V's cycle; you > chat > title; the title rule; the vocals file and the imports folder (merged once); a merged library never replaces yours; sealed keep; the summary line; the plan check flags sung in Flowing and Stillness only, and voice-over only when set to avoid; a chat's confidence (v7.5); the vocals piece, in the footer in U2–U4 with any source and alone on the box line; U3's footer tags clear of the faint guess, readable forms first, split across the two lines (v7.6) |
| Box labels (`test_guess_labels.py`, v7.7–v8.1) | v8.1: a wide box spells the baseline out and spreads the zones; shown and blind cells have no separator; one label line in every box, no second line, the box the same height with or without the guess; readable forms first, the vocals then the baseline dropped before tiny forms; the "+" cells and `Detector.leads`; fixed slots (nothing moves as values or a "+" change); the key's two lines in columns; pitch names never touching; the Test log holds no lead fields (`test_app_runs.py`) |
| Level logging (`test_level_logging.py`, v8.0) | L3: `peak_db` and `floor_db` (the analyser's peak and quietest 50 ms); one `play_end` per play, before the next track's line, none for a play under 4 s; the quiet rule and the volume check's state; splitting keeps it with its track; the run check counts quiet plays; Rebuild from loud plays reads it |
| Level labels, steady tempo (`test_level_free.py`, v8.0) | M2: every label matches the C1 table (level-free only within 0.3 SD; "level not measured" otherwise); M1: a steady 120 and 96 bpm beat, and humanised drumming at 120, hold `bpm_folded` within ±3 for 80% or more of their seconds, at the right tempo |
| The old folders (`test_old_files.py`, v8.0) | backups and earlier reports to `data\old` (the newest report stays), feedback copies to `data\plans\old`, every merged tags and vocals file to `data\imports\old`, the newest too (v8.2), one not merged and any library staying; a start that merges a new tags file then moves it; a name already there gets a number; imports and the plan list never read `old` |
| Prepare uploads (`test_prepare.py`, v7.1) | the recording rule; a fake `data` folder with every hazard (sealed album, `check` compilation, private track, encounter site, unnamed Bandcamp play, excluded title, truth fix, v4.8 faults): nothing unsafe uploaded, a hand-split match, the sealed ZIP and run check right, no second split, a broken step stops, `--file` cases |
| Start (`test_start.py`, v8.3) | the wheel is on screen before the library loads and the capture starts after it; the first full frame's wheel is the start frame's, pixel for pixel; the layout in two halves gives the same fitted fonts; `start_times.txt` keeps 20 lines; the text reader's quick paths give the same values and types as the slow ones, and still refuse broken lists |
| The octave circle, the wheel's Chaos (`test_tempo_circle.py`, v8.4) | `tempo_change` the short way round (150 to 85 is +13%, half and double time none); `tempo_median` across the edge; the plan check's jumps; the wheel keeps Chaos on a near tie after 60 s while the blind guess leans to Lyrical, Lyrical still wins by the usual margin, and only the shown model is built without the lean |
| The icon (`test_appicon.py`, v8.5) | every size square, corners clear, the disc plum and the ring in Chaos's colour; `icon.ico` holds every size; `set_window_icon` never stops a start; the relaunch command prefers the launcher, then the Run .bat; the launcher sets `FIVE_RHYTHMS_LAUNCHER`; the EXE bundles the icon (the Windows calls themselves can only be checked on Windows) |
| The launcher (`test_launcher.py`, v8.5) | the .bat is CRLF ASCII and builds a windowed exe with the icon on the desktop; the C# starts the app with the same files as `Run 5Rhythms Wave.bat`; it compiles (with Mono's `mcs` where there is one) |
| Plan matching (`test_plan_match.py`, v8.1) | a plan's first artist matches Windows' one; either side may list more artists; a later artist alone doesn't; two candidates stay unmatched; `artist_keys`; the plan check's lookup follows |
| Others | free and album waves; skips under 4 s; W and picking by track; the media watcher; replays; finding the output with sound; the Test box checks; stage-1 log fields; headless runs of the whole app in Test with a fake Spotify and a fake Bandcamp Raven album |

- **Still to come:** if a single layout is still slow on John's laptop, `_fit_panel_fonts` renders each panel to measure it: measuring text without drawing it is the next step.
