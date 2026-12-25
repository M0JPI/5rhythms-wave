"use strict";
/* 5Rhythms Wave for the phone (web 1.0, from the Windows app v10.4). Plan and clock, taps: the phone
   can't hear Spotify, so the wave runs on a clock you start, pause and move with the song buttons.
   Three modes: the dance with a plan, Rhythm Massage and the Rhythms of Lovemaking (a switch on the dance from web 1.2). */

// ------------------------------------------------------------------ the five rhythms (wave5/data.py)
const RH = [
  {key:"flowing",name:"Flowing",asks:"receive",part:"Body",feeling:"Fear",season:"Birth",practice:"Being",role:"dancer",colour:[27,138,154],
   words:["round","held","rooted","grounded","fluid","sensual","soft","receptive"],shadow:["inertia","heavy","stuck"],
   door:"Feet and hips",door_line:"find the ground, circle, never stop moving",cue_title:"Begin with the feet",
   cue:"Let the feet lead and the hips follow in circles. The only rule: keep moving.",
   way_back:"Inertia → flowing: move one part, then the next; never stop moving.",
   feeling_note:"Fear contracts. Flowing rounds it out and roots it, so it can be felt without running.",
   query:"Where does my breath stop today?"},
  {key:"staccato",name:"Staccato",asks:"express",part:"Heart",feeling:"Anger",season:"Childhood",practice:"Loving",role:"singer",colour:[224,82,47],
   words:["pulsing","passionate","expressive","fiery","direct","sweating","clear","defined"],shadow:["tense","rigid","edgy"],
   door:"The heartbeat",door_line:"a clear beat, an exhale on every move",cue_title:"Find the beat",
   cue:"Exhale on each beat, let the elbows and knees make edges. Sound is allowed.",
   way_back:"Rigidity → staccato: make the edges sharper, exhale on the beat.",
   feeling_note:"Given a beat and an edge, anger turns into clarity and a clear no.",
   query:"What would happen if I danced it bigger instead of smaller?"},
  {key:"chaos",name:"Chaos",asks:"let go",part:"Mind",feeling:"Sadness",season:"Puberty",practice:"Knowing",role:"poet",colour:[228,160,14],
   words:["shaking","loose","wild","spontaneous","tumbling","untamed","tearful","released"],shadow:["confused","tumultuous"],
   door:"The head let go",door_line:"knees soft, spine loose, no one steering",cue_title:"Let the head go",
   cue:"Knees soft, eyes soft, the neck loose but never thrown. Shake out what you are holding.",
   way_back:"Confusion → chaos: drop into the feet, let the head go.",
   feeling_note:"Tears and shaking let grief move through the body instead of settling in it.",
   query:"What am I holding that I would not have to let go of, if I stopped holding it?"},
  {key:"lyrical",name:"Lyrical",asks:"lighten",part:"Soul",feeling:"Joy",season:"Maturity",practice:"Seeing",role:"actor",colour:[74,95,208],
   words:["tingling","playful","joyful","free","imaginative","light","in flow","floating"],shadow:["spaced out","ungrounded"],
   door:"Light feet",door_line:"play, float, surprise yourself",cue_title:"Play light",
   cue:"Let the dance become silly, airy, surprising. Follow the move you did not plan.",
   way_back:"Spaced out → lyrical: touch the floor first, then play from the ground.",
   feeling_note:"Lightness that comes after release, not joy put on to hide the rest.",
   query:"Can my body pray what my words cannot?"},
  {key:"stillness",name:"Stillness",asks:"empty",part:"Spirit",feeling:"Compassion",season:"Death",practice:"Healing",role:"healer",colour:[155,58,114],
   words:["tender","whole","peaceful","slow breath","spacious","empty","still","silent"],shadow:["numb","catatonic"],
   door:"The dance inside",door_line:"move so slowly the moving is almost prayer",cue_title:"Stop, then sit",
   cue:"Slow right down, then sit. Notice what came up: a dream, a phrase, a memory. Write one line.",
   way_back:"Numb → stillness: move so slowly that a feeling can arrive.",
   feeling_note:"Emptied out, there is room for someone else's pain, and for your own.",
   query:"After I dance, do I sit in aliveness, or only in tiredness?"},
];
const KEYS = RH.map(r => r.key);
const BY = Object.fromEntries(RH.map(r => [r.key, r]));
const CHAOS_GREEN = [88,182,156], BG = [24,15,31], BG_GLOW = [48,28,56], GOLD = [232,186,96];
const INK = [232,230,226], STAR_GOLD = [240,192,72];
const RINGS = {core:[0.17,0.43],part:[0.43,0.52],feeling:[0.52,0.61],season:[0.61,0.70],practice:[0.70,0.79],words:[0.79,1.0],shadow:[1.0,1.075]};
const TINT = {core:0,part:0.12,feeling:0.28,season:0.42,practice:0.55,words:0.80,shadow:0.70};
const CHAOS_RINGS = {core:[0,0],part:[1,0],feeling:[0,0.42],season:[1,0.40],practice:[0,0.70],shadow:[1,0.62]};
// The breath cue (v11.0.51): one 14 s cycle for the wheel's brightness and the hub's circle together: in 4 s (up), hold 2 s,
// out 6 s (down), hold 2 s. 0 is out and held, 1 is in and held.
const breathB = t => { const p = t % 14; return p < 4 ? 0.5 - 0.5*Math.cos(Math.PI*p/4) : p < 6 ? 1 : p < 12 ? 0.5 + 0.5*Math.cos(Math.PI*(p - 6)/6) : 0; };
const BREATH = {flowing:8,staccato:4,chaos:3,lyrical:6,stillness:12};
const SOURCES_LINE = "Inner medicine wheel: Gabrielle Roth, Maps to Ecstasy (New World Library, 1989). Felt-sense sensations ring: inspired by Kelsey Blackwell, Decolonizing the Body (New Harbinger, 2023). Shadow ring: Gabrielle Roth, Body and Soul, New Dimensions interview with Michael Toms (program 2704, 1998). Staccato and Lyrical lines: Gabrielle Roth, Hearts Aglow, New Dimensions interview with Justine Willis Toms (program 1598, 1981). 5Rhythms® is a registered trademark of 5Rhythms Global; this is an independent personal tool, not their teaching.";

// ------------------------------------------------------------------ massage and lovemaking (wave5/session.py)
const MASSAGE_ROUTE = [
  [0.05,"stillness",0,"hold the feet, breathe together"],[0.25,"flowing",1,"long circles, toe to thigh"],
  [0.28,"stillness",1,"hold the feet again"],[0.38,"flowing",2,"each side of the back to the shoulder"],
  [0.44,"stillness",2,"hold each hand, one to three minutes"],[0.50,"staccato",2,"thumbs up the long muscles beside the spine"],
  [0.56,"flowing",3,"the grooves of the neck; then turn over"],[0.74,"flowing",4,"legs, chest, arms and hands"],
  [0.83,"lyrical",4,"the face last, a feather touch"],[1.00,"stillness",5,"a hand below the navel, and wait"]];
const MASSAGE_STEPS = [
  ["Hold the feet","Face down, a rolled towel under each ankle. Hold both feet and breathe until your breath falls in with theirs."],
  ["One leg, then the other","Long circles from toe to thigh, then over the buttock. Both legs together, then hold the feet again."],
  ["The back and the hands","Each side of the back to the shoulder. Hold each hand a minute or three. Thumbs up the long muscles beside the spine, over the shoulders, down the arms."],
  ["The neck, then turn","Find the grooves of the neck and let the knots soften. Then help them turn over, and begin again at the feet."],
  ["The front","Legs, then chest, arms and hands in long strokes, with one deep breath in and a slow one out. Finish with the face."],
  ["A hand on the belly","Sit beside them, hand three fingers below the navel, five to ten minutes, until the belly rises to meet it."]];
const MASSAGE_STEP_CAPS = ["FEET","LEGS","BACK","NECK","FRONT","BELLY"];
const MASSAGE_HANDS = {flowing:["Long circles","the heart of it: slow, weighted, repeated"],staccato:["Kneading","chopping and pressing, as in shiatsu"],
  chaos:["Let the plan go","follow this body, not a routine"],lyrical:["Feather touch","the light finish after deep work"],
  stillness:["Holding","feet, hands, and a hand on the belly"]};
const MASSAGE_ESSENTIALS = [
  ["Atmosphere","A warm room where nobody will walk in. Low light, candles or flowers, music that soothes. A table, a bed or the floor; a light oil; thick towels over every part not being touched."],
  ["Attitude","Come to serve, to give an experience the other person cannot have alone. Giving and receiving make one circuit: surrendering to give and surrendering to receive feed each other."],
  ["Awareness","Tense hands pass their tension on, so dance the rhythms briefly first and arrive calm and awake. Before touching, stand back and look: the shoulders, the breath, this body and no other."],
  ["Say yes to every part","Not fixing, honouring. Each foot and hand is perfect in its way, like a leaf. Be complete: do the whole foot, joint to joint, with your weight in each stroke."]];
const MASSAGE_STEP_ESSENTIAL = [0,3,1,2,3,1];
const MASSAGE_QUERIES = ["Can I receive without paying it back?","Where does my touch skim instead of arrive?",
  "Which part of me is hardest to say yes to?","Whose feet could I hold this week, including my own?"];
const MASSAGE_STEP_QUERY = [3,1,0,2,1,0];
// a line for each step (feet, legs, back, neck, front, belly): Roth's from "Rhythm Massage" (Maps to Ecstasy), Whitman's for the back
const ROTH_CREDIT = "GABRIELLE ROTH · MAPS TO ECSTASY, 1989";
const MASSAGE_QUOTES = [["“Create a peaceful atmosphere.”", ROTH_CREDIT], ["“The energy of giving and receiving is circular.”", ROTH_CREDIT],
  ["“If anything is sacred, the human body is sacred.”", "WALT WHITMAN · I SING THE BODY ELECTRIC, 1855"], ["“Be aware of how relaxed you are.”", ROTH_CREDIT],
  ["“Attend to every detail.”", ROTH_CREDIT], ["“The aim is to blend with it, to partner it like a dancer.”", ROTH_CREDIT]];
const MASSAGE_FOOT = "Ask before chest, belly, buttocks and inner thighs, and agree first whether this is massage or the start of sex. Either can change; both need a yes.";
const ROTH_BOUNDS = [0,0.35,0.55,0.70,0.82,1.0];
const LOVE_QUALITIES = ["SLOW","BUILD","SURRENDER","CHERISH","REST"];
const LOVE = {
  flowing:["Open every part","The massage is the way in; add desire and intention. Music, weighted caresses, smooth circles, every part of each other explored and affirmed. Only when both bodies are open and easy does penetration begin, if you choose it, and the slow flowing carries on inside the embrace.",
    "Take time: massage first; slow, circular, whole",["Start with massage","The rhythm massage, with erotic intention added, is the flowing phase."],"Do we give sex the time we give the news?"],
  staccato:["Let it build","Left alone, the bodies find a stronger beat. The energy becomes insistent, the excitement mounts. Roth's counsel: let it rise by itself, without pushing, forcing or rushing.",
    "Let it build: no pushing, forcing or rushing",["Let music lead","A playlist from slow to fast to slow carries the wave when thinking interrupts."],"Which rhythm do I rush, and which do I fear?"],
  chaos:["Surrender","The build overflows control. Sounds and feelings arrive unbidden, an animal energy takes over. Ride it, and don't rush to finish: the waiting is part of the pleasure. For Roth, release that shakes the whole body frees what was blocked.",
    "Surrender: sound, shaking, somewhere new",["Agree the stop","A word or a tap ends everything in any rhythm. Nobody has to reach a peak."],"What would surrender ask of me, and what would make it safe?"],
  lyrical:["Take each other in","After the peak, still joined, the energy changes: lightness, taking each other in, cherishing again.",
    "Take each other in: lightness, honour, cherishing anew",["Free the heart too","Roth held that feelings held back hold back release. Let what comes up be said."],"Do we stay for the lyrical and the stillness, or leave at the peak?"],
  stillness:["Rest whole","Then calm into stillness, where Roth placed the healing: oneness, rest, a moment that feels whole.",
    "Rest whole: stay close, let the breath calm",["Set aside the time","Not between the news and the alarm. An evening with nothing else in it. Dancing the rhythms outside the bedroom makes sex in it fuller."],"Do we stay for the lyrical and the stillness, or leave at the peak?"]};
const LOVE_STAR = "The sun on the crest of the map marks the moment of surrender.";
// Roth's line for each rhythm in Lovemaking mode (Maps to Ecstasy, "The Rhythms of Lovemaking")
const LOVE_QUOTES = {flowing:"“A leisurely interplay of flowing rhythms.”", staccato:"“The rhythms are the language of lovemaking.”",
  chaos:"“Surrender to the energy, let it take over.”", lyrical:"“We take each other in, honoring and cherishing anew.”", stillness:"“Blissful, fulfilled stillness.”"};
const LOVE_CREDIT = "GABRIELLE ROTH · MAPS TO ECSTASY, 1989";
// Roth's line in the dance panel, as in the Windows app (New Dimensions interview, 1998)
const DANCE_QUOTES = {flowing:"“If you don’t hold on, you don’t even have to let go.”", staccato:"“the levels of the ‘nice normal neutral neurotic’, you know, just holding everything together, holding on, and containing many or all levels of being…” “It takes a lot of discipline to be a free spirit.”",
  chaos:"“Chaos is the nature of the universe.”", lyrical:"“not to get married to a form, but to just keep falling through them…” “It takes a lot of discipline to be a free spirit.”", stillness:"“If you don’t hold on, you don’t even have to let go.”"};
const DANCE_CREDIT = "GABRIELLE ROTH · NEW DIMENSIONS, 1998";
const STACCATO_CREDIT = "GABRIELLE ROTH · NEW DIMENSIONS, 1981 & 1998";
const LOVE_FOOT = "Consent stays live in every rhythm. A word or a tap ends everything; nobody has to reach a peak. Any genders, any bodies, partnered or alone.";
const TITLES = {massage:"Rhythm Massage · healing with the hands",lovemaking:"The Rhythms of Lovemaking · the Roth Rhythm Method"};
const MAP_LABELS = {massage:"the route of the hands",lovemaking:"Roth's wave"};
const SOURCES = {massage:"the massage route",lovemaking:"Roth's wave"};

// ------------------------------------------------------------------ small helpers
const mix = (a,b,t) => a.map((v,i) => Math.round(v + (b[i]-v)*t));
const tint = (c,t) => mix(c,[255,255,255],t);
const css = (c,a=1) => a>=1 ? `rgb(${c[0]},${c[1]},${c[2]})` : `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const clamp = (x,lo,hi) => Math.max(lo, Math.min(hi, x));
const rad = d => d*Math.PI/180;
const polar = (cx,cy,r,deg) => [cx + r*Math.sin(rad(deg)), cy - r*Math.cos(rad(deg))];
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const $ = id => document.getElementById(id);
function mulberry(seed){ return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed>>>15, 1|seed);
  t = t + Math.imul(t ^ t>>>7, 61|t) ^ t; return ((t ^ t>>>14) >>> 0) / 4294967296; }; }
function fmtTime(s){ s = Math.max(0, s); if (s < 0.05) return "0:00"; const m = Math.floor(s/60); const r = s - 60*m;
  return `${m}:${r.toFixed(1).padStart(4,"0")}`; }
function fmtClock(s){ s = Math.max(0, Math.floor(s)); return `${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`; }
function parseTime(v){ v = String(v).trim(); if (!v) return NaN; if (!v.includes(":")) return parseFloat(v);
  return v.split(":").reduce((a,p) => a*60 + parseFloat(p), 0); }
const store = { get(k,d){ try { const v = localStorage.getItem("5rw:"+k); return v==null ? d : JSON.parse(v); } catch(e){ return d; } },
  set(k,v){ try { localStorage.setItem("5rw:"+k, JSON.stringify(v)); } catch(e){} } };

// ------------------------------------------------------------------ plans (.wave.txt)
function parsePlan(text, id){
  const plan = {id, name:"", shape:"", songs:[], gaps:[]};
  let cur = null, inGaps = false;
  for (const raw of text.replace(/\r/g,"").split("\n")){
    if (/^\s*#/.test(raw) || !raw.trim()) continue;
    const sm = raw.match(/^\[song\s+(\d+)\]/);
    if (sm){ cur = {n:+sm[1]}; plan.songs.push(cur); inGaps = false; continue; }
    const g = raw.match(/^\s+-\s+(.*)$/);
    if (g && inGaps && !cur){ plan.gaps.push(g[1]); continue; }
    const kv = raw.match(/^(\s*)([a-z_]+):\s*(.*)$/);
    if (!kv) continue;
    const [, ind, k, v] = kv;
    if (cur && ind.length) cur[k] = v.trim();
    else if (!ind.length){ inGaps = (k === "gaps"); if (!inGaps) plan[k] = v.trim(); }
  }
  plan.name = plan.name || id;
  plan.shape = (plan.shape || "").split(/\s/)[0].toLowerCase();
  plan.songs = plan.songs.map(s => {
    const d = parseTime(s.duration || "");
    const segs = parseSegs(s.segments || "");
    const steps = parseSteps(s.steps || "");
    return {n:+(s.n || 0), title:s.title || "", artist:s.artist || "", album:s.album || "", duration:d, segments:segs, steps,
            why:s.why || "", confidence:parseFloat(s.confidence || "0.7"), uri:s.spotify_uri || "",
            url:s.spotify_url || (s.spotify_uri ? "https://open.spotify.com/track/" + s.spotify_uri.split(":").pop() : "")};
  }).filter(s => s.duration > 0 && s.segments.length).sort((a,b) => a.n - b.n);
  let at = 0; for (const s of plan.songs){ s.start = at; at += s.duration; }
  plan.total = at;
  return plan.songs.length ? plan : null;
}
function parseSegs(v){
  v = v.trim().toLowerCase(); if (!v) return [];
  if (KEYS.includes(v)) return [[0, v]];
  const out = [];
  for (const part of v.split(",")){ const m = part.trim().match(/^(\S+)\s+([a-z]+)/); if (!m || !KEYS.includes(m[2])) continue;
    const t = parseTime(m[1]); if (!isNaN(t)) out.push([t, m[2]]); }
  out.sort((a,b) => a[0]-b[0]); if (out.length) out[0][0] = 0; return out;
}
function parseSteps(v){
  v = v.trim(); if (!v) return [];
  if (/^\d$/.test(v)) return [[0, clamp(+v-1,0,5)]];
  const out = [];
  for (const part of v.split(",")){ const m = part.trim().match(/^(\S+)\s+(\d)/); if (!m) continue;
    const t = parseTime(m[1]); if (!isNaN(t)) out.push([t, clamp(+m[2]-1,0,5)]); }
  out.sort((a,b) => a[0]-b[0]); if (out.length) out[0][0] = 0; return out;
}
function merge(spans){
  const out = [];
  for (const [a,b,k] of spans){ if (b <= a + 1e-9) continue;
    const l = out[out.length-1];
    if (l && l[2] === k && Math.abs(l[1]-a) < 1e-6) l[1] = b; else out.push([a,b,k]); }
  return out;
}
function planSpans(plan){
  const T = Math.max(1, plan.total), out = [];
  for (const s of plan.songs) s.segments.forEach(([st,k], j) => {
    const en = j+1 < s.segments.length ? s.segments[j+1][0] : s.duration;
    if (en > st) out.push([(s.start+st)/T, (s.start+en)/T, k]); });
  return merge(out).length ? merge(out) : [[0,1,"flowing"]];
}
function planSteps(plan){
  const T = Math.max(1, plan.total), out = [];
  for (const s of plan.songs) for (const [st, n] of s.steps) if (!out.length || out[out.length-1][1] !== n) out.push([(s.start+st)/T, n]);
  if (out.length) out[0][0] = 0; return out;
}
function songAt(plan, t){
  for (let i = 0; i < plan.songs.length; i++){ const s = plan.songs[i]; if (t < s.start + s.duration) return i; }
  return plan.songs.length - 1;
}
function segAt(segs, pos){ let k = segs[0][1]; for (const [t,kk] of segs) if (t <= pos + 1e-6) k = kk; return k; }
const trackKey = s => `${s.artist} — ${s.album} — ${s.title}`.toLowerCase();

// ------------------------------------------------------------------ the session's route and Roth's wave
function routeSpans(){ const out = []; let x = 0; for (const [end,k] of MASSAGE_ROUTE){ out.push([x,end,k]); x = end; } return merge(out); }
function routePart(f){ for (const p of MASSAGE_ROUTE) if (f < p[0]) return p; return MASSAGE_ROUTE[MASSAGE_ROUTE.length-1]; }
function stepStart(step){ let x = 0; for (const [end,,s] of MASSAGE_ROUTE){ if (s === step) return x; x = end; } return 1; }
function cut(spans, a, b, k){
  const out = [];
  for (const [x0,x1,kk] of spans){ if (x1 <= a || x0 >= b){ out.push([x0,x1,kk]); continue; }
    if (x0 < a) out.push([x0,a,kk]); if (x1 > b) out.push([b,x1,kk]); }
  out.push([a,b,k]); return out.sort((p,q) => p[0]-q[0] || p[1]-q[1]);
}
function filmSpans(marks, dur, bounds){
  const pts = marks.map(([p,k]) => [clamp(p/dur,0,1), k]).sort((a,b) => a[0]-b[0]);
  const first = pts.length ? pts[0][0] : 1, i0 = pts.length ? KEYS.indexOf(pts[0][1]) : 5, sp = [];
  for (let i = 0; i < i0; i++) if (bounds[i] < first) sp.push([bounds[i], Math.min(bounds[i+1], first), KEYS[i]]);
  if (pts.length && bounds[i0] < first) sp.push([bounds[i0], first, KEYS[i0]]);
  for (let j = 0; j < pts.length-1; j++) sp.push([pts[j][0], pts[j+1][0], pts[j][1]]);
  if (pts.length){
    const [a,k] = pts[pts.length-1], i = KEYS.indexOf(k), lo = bounds[i], hi = bounds[i+1];
    const w = [Math.max(hi - Math.max(a,lo), 0.5*(hi-lo))];
    for (let n = i+1; n < 5; n++) w.push(bounds[n+1]-bounds[n]);
    const tot = w.reduce((s,x) => s+x, 0) || 1; let x = a;
    for (let n = i, j = 0; n < 5; n++, j++){ const nx = n === 4 ? 1 : x + (1-a)*w[j]/tot; sp.push([x,nx,KEYS[n]]); x = nx; }
  }
  return merge(sp);
}
function filmMarkKey(marks, pos, dur, bounds){
  const pts = marks.slice().sort((a,b) => a[0]-b[0]);
  if (!pts.length || dur <= 0 || pos + 0.5 < pts[0][0]) return [null,false];
  if (pos + 0.5 < pts[pts.length-1][0]){ let best = null; for (const [p,k] of pts) if (p <= pos + 0.5) best = k; return [best,false]; }
  const f = clamp(pos/dur,0,1), last = pts[pts.length-1][1];
  for (const [a,b,k] of filmSpans(pts, dur, bounds)) if ((a-1e-9 <= f && f < b) || (b >= 1 && f >= a)) return [k, k !== last];
  return [last,false];
}

// ------------------------------------------------------------------ state
const APP_VERSION = "11.17";   // the spec's version number: the phone app and the spec share one numbering
const MODES = ["dance","massage","lovemaking"];
const S = store.get("state", null) || {mode:"dance", minutes:30, breath:{dance:false,massage:true,lovemaking:false}, plan:{}, t:{}};
for (const m of MODES) S.t[m] = Object.assign({base:0, startedAt:0, running:false, offset:0, offSong:-1, marks:[], manual:"flowing", spent:{}, lastClk:null}, S.t[m] || {});
if (S.wheelWas != null){ S.wheel = S.wheelWas; S.wheelWas = null; }     // closed while full screen: the size from before it
S.wheel = S.wheel ?? 1; S.freeMin = S.freeMin || 30; S.focus = false;
const FREE_BOUNDS = [0, 0.2, 0.4, 0.6, 0.8, 1.0];
const FREE_SHAPE = {flowing:0.20, staccato:0.20, chaos:0.20, lyrical:0.15, stillness:0.25};   // plan_target_shape
function freeWave(key){            // the free wave (ref app: "The map without a plan"), simplified for the phone
  const sp = T().spent, L = S.freeMin*60, painted = KEYS.map(k => Math.min(1, (sp[k] || 0)/(FREE_SHAPE[k]*L)));
  const i = KEYS.indexOf(key), over = (sp[key] || 0) - FREE_SHAPE[key]*L;
  return {painted, x: FREE_BOUNDS[i] + 0.2*painted[i], over, total: KEYS.reduce((s,k) => s + (sp[k] || 0), 0)};
}
S.plan = S.plan || {};
let MARKS = {};                                 // trackKey -> [[pos, key], ...]: dance marks on a plan, while the app is open (never saved)
try { localStorage.removeItem("5rw:marks"); } catch(e){}   // marks were once saved: forget them
let USER_PLANS = store.get("plans", {});        // id -> text
const PLANS = {};
function loadPlans(){
  const raw = $("plans-data").textContent;
  for (const chunk of raw.split(/^=====FILE: /m)){ if (!chunk.trim()) continue;
    const nl = chunk.indexOf("\n"), fname = chunk.slice(0, nl).replace(/=+\s*$/,"").trim();
    const p = parsePlan(chunk.slice(nl+1), "bundled:" + fname); if (p){ p.album = /^Album /.test(fname); PLANS[p.id] = p; } }
  for (const [id, text] of Object.entries(USER_PLANS)){ const p = parsePlan(text, id); if (p){ p.user = true; PLANS[id] = p; } }
}
const now = () => performance.timeOrigin + performance.now();
const T = () => S.t[S.mode];
// Christmas (v11.16): a playlist with "season: christmas" shows only from 1 December to 6 January (by the device's own date),
// or at any time once the 🎄 button on the welcome has turned it on (kept until 🎄 is pressed again, or a Reset)
const isChristmas = (d = new Date()) => d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 6);
const planShown = p => p.season !== "christmas" || isChristmas() || store.get("christmas", false) === true;
function christmasButton(){
  if (!isChristmas()){ const on = !store.get("christmas", false); store.set("christmas", on);
    if (!on){ dropHidden(); closeSheet(); toast("The Christmas Wave is put away until December"); return; } }
  plansSheet();
}
function dropHidden(){           // a playlist out of its season can't stay chosen: back to the free wave
  let any = false;
  for (const m of MODES){ const p = PLANS[S.plan[m]]; if (!p || planShown(p)) continue;
    any = true; S.plan[m] = null; const t = S.t[m]; t.base = 0; t.startedAt = now(); t.running = false; t.offset = 0; t.offSong = -1; t.marks = []; }
  if (any){ save(); if ($("map").clientWidth) { buildMap(true); refreshUI(true); } }
}
const curPlan = () => PLANS[S.plan[S.mode]] || null;
function clockTime(m = S.mode){ const t = S.t[m]; return t.running ? t.base + (now() - t.startedAt)/1000 : t.base; }
function setClock(sec, m = S.mode){ const t = S.t[m]; t.base = Math.max(0, sec); t.startedAt = now(); }
function length(){ const p = curPlan(); return p ? Math.max(1, p.total) : (S.mode === "dance" ? S.freeMin*60 : Math.max(60, S.minutes*60)); }
let resetting = false;
function save(){ if (resetting) return;                 // marks are never saved: only while the app is open
  const t = {}; for (const m of MODES) t[m] = Object.assign({}, S.t[m], {marks: []});
  store.set("state", Object.assign({}, S, {t})); }

// the music's song now (plan modes), and the session's time (music time plus any step skip within this song)
function musicSong(){ const p = curPlan(); return p ? songAt(p, Math.min(clockTime(), p.total - 0.01)) : -1; }
function sessTime(){
  const p = curPlan(), t = T(); let el = clockTime();
  if (p){ const i = musicSong(); if (t.offSong === i) el += t.offset; el = clamp(el, 0, p.total); }
  return el;
}
function holds(base, marks, L, onPlan){
  const out = [];
  marks.forEach(([t,k], i) => {
    const a = Math.min(1, t/L); let b;
    if (onPlan) { const nx = base.find(([x0]) => x0 > a + 1e-9); b = nx ? nx[0] : 1; }
    else { const st = routePart(a)[2]; b = st < 5 ? stepStart(st+1) : 1; }
    if (i+1 < marks.length) b = Math.min(b, marks[i+1][0]/L);
    if (b > a) out.push([a,b,k]);
  });
  return out;
}
function sessionSpans(){
  const p = curPlan(), L = length(), marks = T().marks;
  if (!p && S.mode === "lovemaking") return filmSpans(marks, L, ROTH_BOUNDS);
  let out = p ? planSpans(p) : routeSpans();
  for (const [a,b,k] of holds(out, marks, L, !!p)) out = cut(out, a, b, k);
  return merge(out);
}
function sessionNow(){
  const p = curPlan(), L = length(), el = sessTime(), f = Math.min(1, el/L), marks = T().marks;
  const spans = sessionSpans();
  const key = (spans.find(([a,b]) => a <= f && f < b) || spans[spans.length-1])[2];
  const src = p ? `the playlist ${p.name}` : SOURCES[S.mode];
  if (!marks.some(m => m[0] <= el)) return [key, src];
  if (!p && S.mode === "lovemaking"){ const [k2, on] = filmMarkKey(marks, el, L, ROTH_BOUNDS);
    return [k2 || key, on ? "the wave after your mark" : "your mark"]; }
  const base = p ? planSpans(p) : routeSpans();
  return [key, holds(base, marks, L, !!p).some(([a,b]) => a <= f && f < b) ? "your mark" : src];
}
function massageStep(){
  const p = curPlan(), f = Math.min(1, sessTime()/length());
  if (p){ const st = planSteps(p); if (st.length){ let s = 0; for (const [x,n] of st) if (x <= f) s = n; return s; } }
  return routePart(f)[2];
}
function massagePart(key){
  const p = curPlan(), f = Math.min(1, sessTime()/length());
  if (!p) return routePart(f)[3];
  const step = massageStep(), hit = MASSAGE_ROUTE.find(r => r[2] === step && r[1] === key);
  return hit ? hit[3] : null;
}
function sessionBounds(){
  const p = curPlan();
  if (S.mode === "massage"){ if (p){ const st = planSteps(p); if (st.length) return st.map(s => s[0]); } return [0,1,2,3,4,5].map(stepStart); }
  if (p) return [...new Set(planSpans(p).map(s => s[0]))].sort((a,b) => a-b);
  return ROTH_BOUNDS.slice(0,5);
}

// the dance on a plan: marks per track, from where you mark to the next mark or the song's end
function danceSongMarks(s){ return (MARKS[trackKey(s)] || []).slice().sort((a,b) => a[0]-b[0]); }
function danceSpans(){
  const p = curPlan(); if (!p) return KEYS.map((k, i) => [FREE_BOUNDS[i], FREE_BOUNDS[i+1], k]);
  let out = planSpans(p); const Tt = Math.max(1, p.total);
  for (const s of p.songs){ const ms = danceSongMarks(s);
    ms.forEach(([pos,k], i) => { const end = i+1 < ms.length ? ms[i+1][0] : s.duration;
      if (end > pos) out = cut(out, (s.start+pos)/Tt, (s.start+end)/Tt, k); }); }
  return merge(out);
}
function danceNow(){
  const p = curPlan(), t = T();
  if (!p) return [t.manual, "your choice"];
  const el = Math.min(clockTime(), p.total - 0.01), i = songAt(p, el), s = p.songs[i], pos = el - s.start;
  const ms = danceSongMarks(s).filter(m => m[0] <= pos + 1e-6);
  if (ms.length) return [ms[ms.length-1][1], "your mark"];
  return [segAt(s.segments, pos), "wave plan"];
}
function currentKey(){ return S.mode === "dance" ? danceNow() : sessionNow(); }

// ------------------------------------------------------------------ actions (the keys)
function toast(msg){ const el = $("toast"), r = $("stage").getBoundingClientRect(); el.textContent = msg;
  const vw = document.documentElement.clientWidth; el.style.maxWidth = Math.min(vw * 0.92, Math.max(300, r.width - 24)) + "px";
  el.style.left = "0px"; const hw = el.offsetWidth / 2, mid = Math.min(Math.max(r.left + r.width/2, hw + 8), vw - hw - 8);   // wide enough for "Staccato on the free wave" on one line, kept on screen (v11.0.71)
  el.style.left = mid + "px"; el.style.top = (r.top + 8) + "px"; el.classList.add("on"); clearTimeout(toast.t);
  toast.t = setTimeout(() => el.classList.remove("on"), 2600); }
function play(on){
  const t = T(); if (on === undefined) on = !t.running;
  const L = length();
  if (on && curPlan() && clockTime() >= L - 0.05){ setClock(0); t.offset = 0; t.offSong = -1; }
  t.base = clockTime(); t.startedAt = now(); t.running = on; wakeLock(on); save(); refreshUI(true);
}
function mark(key){
  const p = curPlan(), t = T();
  if (S.mode === "dance"){
    if (!p){ t.manual = key; toast(`${BY[key].name} on the free wave`); save(); refreshUI(true); return; }
    const el = Math.min(clockTime(), p.total - 0.01), s = p.songs[songAt(p, el)], pos = el - s.start, k = trackKey(s);
    const ms = (MARKS[k] || []).filter(m => m[0] < pos - 0.5); ms.push([Math.round(pos*10)/10, key]);
    MARKS[k] = ms;
    toast(`${BY[key].name} from ${fmtClock(pos)} in ${s.title}`);
  } else {
    const el = sessTime(); t.marks = t.marks.filter(m => m[0] < el - 0.5); t.marks.push([el, key]);
    toast(`${BY[key].name}: your mark (this session only)`);
  }
  save(); refreshUI(true);
}
function unmark(){
  const p = curPlan(), t = T();
  if (S.mode === "dance"){
    if (!p) return;
    const el = Math.min(clockTime(), p.total - 0.01), s = p.songs[songAt(p, el)], pos = el - s.start, k = trackKey(s);
    const ms = MARKS[k] || [], before = ms.filter(m => m[0] <= pos + 1e-6).sort((a,b) => a[0]-b[0]);
    if (!before.length){ toast("No mark here to remove"); return; }
    ms.splice(ms.indexOf(before[before.length-1]), 1); if (!ms.length) delete MARKS[k];
  } else {
    const el = sessTime(), before = t.marks.filter(m => m[0] <= el);
    if (!before.length){ toast("No mark here to remove"); return; }
    t.marks.splice(t.marks.indexOf(before[before.length-1]), 1);
  }
  toast("Mark removed"); save(); refreshUI(true);
}
let clearArmed = 0;
function clearMarks(){
  if (now() - clearArmed > 3000){ clearArmed = now(); toast(S.mode === "dance" ? "Tap 0 again to clear this song's marks" : "Tap 0 again to clear this session's marks"); return; }
  clearNow();
}
function clearNow(){          // the marks on this song (the dance) or in this session, gone: 0 pressed twice, or ⌫ held
  clearArmed = 0; const p = curPlan(), t = T();
  if (S.mode === "dance"){ if (p){ const s = p.songs[songAt(p, Math.min(clockTime(), p.total - 0.01))]; delete MARKS[trackKey(s)]; } }
  else t.marks = [];
  toast("Marks cleared"); save(); refreshUI(true);
}
// Open Spotify (the button where 0 was): the album or plan chosen, else Roth's Endless Wave Vol. 1 (voice-over), v11.9
function openSpotify(){
  const p = curPlan(), l = spotifyLink(p) || spotifyLink(PLANS["bundled:Album Endless Wave Vol 1 Voice-over.wave.txt"]);
  if (!l){ toast("No Spotify link for this playlist"); return; }
  toast(spotifyLink(p) ? `Opening ${l.what === "the album" ? "the album" : "the playlist"} in Spotify` : "Opening Roth's Endless Wave Vol. 1 (voice-over) in Spotify");
  window.open(l.url, "_blank", "noopener");
}
function restart(){
  const t = T(); setClock(0); t.offset = 0; t.offSong = -1; t.spent = {}; t.lastClk = null; if (S.mode !== "dance") t.marks = [];
  toast(S.mode === "dance" ? (curPlan() ? "Back to the first song" : "A new free wave") : "The session starts again"); save(); refreshUI(true);
}
function jumpSong(d){            // the music moved: the next (or previous) song begins now
  const p = curPlan(), t = T();
  if (!p){                         // the free wave has no songs: next and back step the rhythm, as pressing 1–5 does
    const i = KEYS.indexOf(currentKey()[0]), j = clamp(i + d, 0, KEYS.length - 1);
    if (j === i){ toast(d > 0 ? "Stillness is the last rhythm" : "Flowing is the first rhythm"); return; }
    mark(KEYS[j]); return; }
  const el = Math.min(clockTime(), p.total - 0.01), i = songAt(p, el), s = p.songs[i];
  let j = i + d;
  if (d < 0 && el - s.start > 5) j = i;
  j = clamp(j, 0, p.songs.length - 1);
  setClock(p.songs[j].start); t.offset = 0; t.offSong = -1;
  toast(`Song ${j+1} of ${p.songs.length}: ${p.songs[j].title}`); save(); refreshUI(true);
}
function startSong(j){ const p = curPlan(), t = T(); if (!p) return; setClock(p.songs[j].start); t.offset = 0; t.offSong = -1; save(); refreshUI(true); }
function skip(d){                // massage step or lovemaking rhythm (v10.3)
  if (S.mode === "dance") return jumpSong(d);
  const t = T(), L = length(), el = sessTime(), f = el/L, b = sessionBounds();
  let target;
  if (d > 0){ const nx = b.filter(x => x > f + 1e-6); if (!nx.length){ toast("That is the last step"); return; } target = nx[0]; }
  else { const pv = b.filter(x => x < f - 5/L); if (!pv.length && f <= 1e-6){ toast("That is the first step"); return; } target = pv.length ? pv[pv.length-1] : 0; }
  const nw = target * L;
  if (curPlan()){ const i = musicSong(); if (t.offSong !== i){ t.offset = 0; t.offSong = i; } t.offset += nw - el; }
  else setClock(nw);
  save(); refreshUI(true);
}
function startOver(m){ const t = S.t[m]; if (t.running) return; t.base = 0; t.startedAt = now(); t.offset = 0; t.offSong = -1; t.marks = []; }
// The dance and lovemaking mode share one plan and one clock (lovemaking mode is a switch on the dance, v1.2):
// moving between them keeps the plan and the place in the music, and keeps it playing.
function setMode(m){
  if (m === S.mode) return;
  const from = S.mode, f = S.t[from], pid = S.plan[from], p = PLANS[pid];
  const share = ((from === "dance" && m === "lovemaking") || (from === "lovemaking" && m === "dance")) && p && p.shape !== "massage";
  if (share){
    const was = f.running, el = clockTime(from), t = S.t[m];
    if (S.plan[m] !== pid){ S.plan[m] = pid; t.marks = []; }
    t.base = el; t.startedAt = now(); t.running = was; t.offset = 0; t.offSong = -1; f.running = false;
  } else if (T().running) play(false);
  if (!share && m !== "dance") startOver(m);       // entering massage or lovemaking begins it (ref app: it starts when you enter the mode)
  S.mode = m; save(); buildMap(true); refreshUI(true);
  toast(m === "dance" ? "The dance" : TITLES[m]);
}
// A plan or album that has played to its end: its last rhythm stays, and the dance carries on as the free wave
// from there (stopped, clock at the start; tap a number to move on, or ▶ to start the clock)
function planEnded(p){
  const key = danceNow()[0], t = S.t.dance;
  S.plan.dance = null; t.manual = key; t.base = 0; t.startedAt = now(); t.running = false; t.offset = 0; t.offSong = -1; t.marks = [];
  wakeLock(false); save(); buildMap(true); refreshUI(true);
  toast(`${p.name} has finished: ${BY[key].name} stays, on the free wave`);
}
function choosePlan(id){
  const p = PLANS[id]; let m = S.mode;
  if (p && (p.shape === "massage" || p.shape === "lovemaking")) m = p.shape;     // a lovemaking plan turns lovemaking mode on
  else if (p) m = "dance";                                                        // any other plan or album: the dance by default (tick Lovemaking mode after)
  S.plan[m] = id || null; S.mode = m;
  const t = S.t[m]; t.base = 0; t.startedAt = now(); t.running = false; t.offset = 0; t.offSong = -1; t.marks = [];
  save(); closeSheet(); buildMap(true); refreshUI(true);
  toast(p ? `${p.name}: ${spotifyLink(p) ? "open it in Spotify (♪≡), " : ""}tap ▶ when its first song starts` : "The clock: tap ▶ to start");
}
let wl = null;
async function wakeLock(on){
  try { if (on && "wakeLock" in navigator){ if (!wl) wl = await navigator.wakeLock.request("screen"); wl.addEventListener?.("release", () => wl = null); }
        else if (!on && wl){ await wl.release(); wl = null; } } catch(e){}
}
// The Page Lifecycle. Hidden (another app in front, the screen off): save now, as Chrome may freeze or discard
// the page without another chance; pagehide and freeze do the same. Visible again: the wake lock (Chrome releases
// it on hiding), the version check, and a redraw only if a kept canvas was lost (Chrome's contextlost, or a
// canvas found empty: the check reads one pixel). The last picture stays up meanwhile, as in other apps.
// Back after more than a second away (v11.0.49, the whole app from v11.0.50): the app is held blank until its size has
// settled for three frames (at most 0.8 s), so whatever Android repaints or re-lays-out in pieces is never seen, then it fades in (as other apps blank their screen while they redraw).
let hiddenAt = 0, veilFrames = 0, veilUntil = 0;
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState !== "visible"){ hiddenAt = performance.now(); save(); return; }
  if (hiddenAt && performance.now() - hiddenAt > 1000){ $("app").classList.add("veil"); veilFrames = 3; veilUntil = performance.now() + 800; }
  if (T().running) wakeLock(true); checkLost(); checkVersion(); });
window.addEventListener("pagehide", () => save());
document.addEventListener("freeze", () => save());
document.addEventListener("resume", () => checkLost());
// The version check (installed copy only, on its https site): version.json beside the page names the newest
// build; when it differs from this page's, a bar offers Update. Checked at start, on coming back to the app,
// and every 30 minutes while open; offline it says nothing. Dismissed with ✕, it stays away for that build only
// and comes back when a still newer one is out.
let verShown = false, verDismissed = null;   // the newest build the bar was dismissed for
async function checkVersion(){
  if (!window.APP_BUILD || location.protocol !== "https:" || verShown || !navigator.onLine) return;
  try { const r = await fetch("version.json?t=" + Date.now(), {cache:"no-store"}); if (!r.ok) return;
    const v = (await r.json()).build; if (v && v !== window.APP_BUILD && v !== verDismissed) showUpdate(v); } catch(e){}
}
function showUpdate(newest){
  verShown = true; const bar = document.createElement("div"); bar.id = "updBar";
  bar.innerHTML = `<span>A new version of the app is ready.</span><button id="updGo">Update ↻</button><button id="updLater" aria-label="Later">✕</button>`;
  document.body.appendChild(bar);
  $("updGo").onclick = reloadApp;
  $("updLater").onclick = () => { verDismissed = newest; verShown = false; bar.remove(); };   // comes back for a newer build
}
// Reload the app: fetch the newest version first (its service worker too), then reload into it
async function reloadApp(){
  save(); toast("Reloading…");
  try { const reg = await navigator.serviceWorker?.getRegistration();
    if (reg){ await reg.update();
      const sw = reg.installing || reg.waiting;          // a new version: wait (up to 4 s) until it has taken over
      if (sw) await new Promise(res => { const t = setTimeout(res, 4000);
        sw.addEventListener("statechange", () => { if (sw.state === "activated"){ clearTimeout(t); res(); } }); }); } } catch(e){}
  location.replace("./?b=" + Date.now());   // a new address, so GitHub's servers can't hand back the page they kept
}
// Reset the app: forget everything saved on this phone (settings, clock, welcome), empty the cache,
// drop the service worker, then load the newest version fresh
function resetApp(){
  openSheet(`<h2>Reset the app?</h2>
    <p class="d">This clears your saved settings and your place in the wave on this device, then loads the newest version of the app.</p>
    <button class="btn" id="rsGo">Reset it ↻</button>
    <button class="btn" id="rsNo">Keep everything</button>`, "", "", true);
  $("rsGo").onclick = doReset; $("rsNo").onclick = closeSheet;
}
async function doReset(){
  resetting = true; closeSheet(); toast("Resetting…");
  const soon = (pr) => Promise.race([Promise.resolve(pr).catch(() => {}), new Promise(r => setTimeout(r, 2000))]);   // no slow step can hold it up
  try { Object.keys(localStorage).filter(k => k.startsWith("5rw:")).forEach(k => localStorage.removeItem(k)); } catch(e){}
  try { await soon((async () => { const regs = await (navigator.serviceWorker?.getRegistrations() || []); await Promise.all(regs.map(r => r.unregister())); })()); } catch(e){}
  try { await soon((async () => { const ks = await (window.caches ? caches.keys() : []); await Promise.all(ks.map(k => caches.delete(k))); })()); } catch(e){}
  location.replace("./?b=" + Date.now());   // the newest page, not one GitHub kept
}
function redrawAll(){ if (!G.ctx) return; G.R = 0; MAP.key = null; layout(); refreshUI("panel"); }
function checkLost(){ if (canvasLost() || emptied()) needRebuild(); }
function emptied(){           // a kept wheel canvas that came back blank without saying so: one pixel of its core ring is see-through
  const blank = c => { if (!c || !c.width) return false;
    // a point in the core ring, right of the centre (the wheel's canvas is 2.3 radii across)
    const x = Math.round(c.width/2 + 0.30*c.width/2.3), y = c.height >> 1;
    try { return c.getContext("2d").getImageData(x, y, 1, 1).data[3] === 0; } catch(e){ return false; } };
  return blank(G.wheel && G.wheel.dim) || blank(G.wheel && G.wheel.lit);
}
function canvasLost(){
  const lost = c => c && c.getContext && c.getContext("2d").isContextLost && c.getContext("2d").isContextLost();
  return lost($("cv")) || lost(G.wheel && G.wheel.dim) || lost(G.wheel && G.wheel.lit) || lost(G.egg) || lost(MAP.img) || lost($("map")) || lost(Z && Z.dim) || lost(Z && Z.lit);
}

// ------------------------------------------------------------------ drawing: glyphs and the starburst
function glyphPts(key, r, n = 90){
  const w = r*0.62, out = [];
  if (key === "flowing") for (let i = 0; i <= n; i++) out.push([-w + 2*w*i/n, -Math.sin(2*Math.PI*i/n)*r*0.30]);
  else if (key === "staccato"){ const xs = [-w,-w*0.6,-w*0.2,w*0.2,w*0.6,w], ys = [r*0.25,-r*0.30,r*0.30,-r*0.30,r*0.30,-r*0.25];
    xs.forEach((x,i) => out.push([x, ys[i]])); }
  else if (key === "chaos") for (let i = 0; i <= n; i++){ const t = i/n, a = t*2.6*2*Math.PI, rr = r*0.62*t; out.push([Math.cos(a)*rr, Math.sin(a)*rr]); }
  else if (key === "lyrical") for (let i = 0; i <= n; i++){ const t = i/n; out.push([-w + 2*w*t, r*(0.26 - 0.62*t) - r*0.15*Math.sin(2*Math.PI*1.6*t + 0.35)]); }
  return out;
}
function drawGlyph(ctx, key, cx, cy, r, col, lw){
  ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw || Math.max(1.5, r*0.11);
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, 2*Math.PI); ctx.stroke();
  const pts = glyphPts(key, r);
  if (pts.length){ ctx.beginPath(); pts.forEach(([x,y],i) => i ? ctx.lineTo(cx+x, cy+y) : ctx.moveTo(cx+x, cy+y)); ctx.stroke(); }
  if (key === "lyrical"){ ctx.beginPath(); ctx.arc(cx + r*0.70, cy - r*0.52, r*0.09, 0, 2*Math.PI); ctx.fill(); }
  if (key === "stillness"){ ctx.beginPath(); ctx.arc(cx, cy, r*0.13, 0, 2*Math.PI); ctx.fill(); }
  ctx.restore();
}
// The rhythm buttons' glyphs as SVG, not canvas: the browser keeps vector drawings itself, so they can't be
// dropped while the app is in the background (Chrome on Android blanked the canvas ones, 5 Dec 2026).
function glyphSvg(key, col){
  const r = 10, c = 13, pts = glyphPts(key, r), f = n => n.toFixed(2), sw = 1.56, colour = css(col);
  let inner = pts.length ? `<path d="${pts.map(([x,y], i) => (i ? "L" : "M") + f(c+x) + " " + f(c+y)).join("")}" fill="none"/>` : "";
  if (key === "lyrical") inner += `<circle cx="${f(c + r*0.70)}" cy="${f(c - r*0.52)}" r="${f(r*0.09)}" fill="${colour}" stroke="none"/>`;
  if (key === "stillness") inner += `<circle cx="${c}" cy="${c}" r="${f(r*0.13)}" fill="${colour}" stroke="none"/>`;
  return `<svg class="gl" viewBox="0 0 26 26" aria-hidden="true" stroke="${colour}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none"><circle cx="${c}" cy="${c}" r="${r}"/>${inner}</svg>`;
}
function starBurst(ctx, cx, cy, r, col = STAR_GOLD){
  ctx.save(); ctx.strokeStyle = css(col); ctx.fillStyle = css(col); ctx.lineWidth = Math.max(1, r*0.09); ctx.lineCap = "round";
  for (let i = 0; i < 16; i++){ const a = Math.PI*2*i/16 - Math.PI/2, inner = r*0.45, outer = r*(i % 2 ? 0.72 : 1);
    ctx.beginPath(); ctx.moveTo(cx + inner*Math.cos(a), cy + inner*Math.sin(a)); ctx.lineTo(cx + outer*Math.cos(a), cy + outer*Math.sin(a)); ctx.stroke(); }
  ctx.beginPath(); ctx.arc(cx, cy, Math.max(2, r*0.30), 0, 2*Math.PI); ctx.fill(); ctx.restore();
}

// ------------------------------------------------------------------ drawing: the wheel, drawn once per size (lit and dim)
const SERIF = "Georgia, 'Noto Serif', 'Times New Roman', serif", SANS = "Roboto, system-ui, 'Segoe UI', sans-serif";
let G = {};   // geometry and caches
// Redrawing follows Chrome's guidance for installed web apps (Page Lifecycle, canvas context loss, ResizeObserver):
// nothing is redrawn on a timer or on every return to the app. Work is asked for with these flags and done once,
// at the start of the next animation frame, so a burst of events gives one redraw and the last picture stays on
// screen until the new one is ready.
const NEED = {layout:false, rebuild:false};
function needRebuild(){ NEED.rebuild = true; }
// The wheel, the egg and the map are drawn once into canvases kept off screen. Chrome may drop a canvas's memory
// while the app is in the background; it then fires contextlost and, when the canvas is usable again,
// contextrestored, and what was drawn on it is gone. Every kept canvas is made here, so either event redraws it.
function keptCanvas(w, h){
  const cv = document.createElement("canvas"); if (w) cv.width = w; if (h) cv.height = h;
  cv.addEventListener("contextlost", needRebuild); cv.addEventListener("contextrestored", needRebuild);
  return cv;
}
function ringColour(rh, ring){
  if (rh.key === "chaos" && CHAOS_RINGS[ring]){ const [g, t] = CHAOS_RINGS[ring]; return tint(g ? CHAOS_GREEN : rh.colour, t); }
  return ring === "core" ? rh.colour : tint(rh.colour, TINT[ring]);
}

// The role icons (Maps to Ecstasy), from the Windows wheel's drawings: dancer's footprints, singer's notes, poet's nib
// and line of writing, actor's two masks, healer's open hands. Shapes are in units of the oval's half-height, y down.
const ROLE_ASPECT = 1.5;
function rEll(cx, cy, rx, ry, rot = 0, a0 = 0, a1 = 2*Math.PI, n = 36){
  const cr = Math.cos(rot), sr = Math.sin(rot), out = [];
  for (let k = 0; k <= n; k++){ const t = a0 + (a1-a0)*k/n, x = rx*Math.cos(t), y = ry*Math.sin(t); out.push([cx + x*cr - y*sr, cy + x*sr + y*cr]); }
  return out;
}
function rRot(pts, cx, cy, deg){ const a = rad(deg), ca = Math.cos(a), sa = Math.sin(a);
  return pts.map(([x,y]) => [cx + (x-cx)*ca - (y-cy)*sa, cy + (x-cx)*sa + (y-cy)*ca]); }
function rSole(cx, cy, side, tilt){
  const pts = [], n = 48;
  for (let k = 0; k < n; k++){ const t = 2*Math.PI*k/n, y = -Math.cos(t), out = Math.sin(t) > 0;
    let prof = 0.30*Math.exp(-(((y+0.45)/0.45)**2)) + 0.20*Math.exp(-(((y-0.62)/0.40)**2)) + 0.05;
    if (!out) prof *= 1 - 0.40*Math.exp(-(((y-0.12)/0.28)**2));
    pts.push([cx + prof*(out ? 1 : -1)*side, cy + y*0.52]); }
  return rRot(pts, cx, cy, tilt*side);
}
function rToes(cx, cy, side, tilt){
  const spec = [[-0.15,-0.70,0.11],[0.03,-0.74,0.075],[0.15,-0.69,0.065],[0.25,-0.61,0.058],[0.32,-0.50,0.050]];
  const pts = rRot(spec.map(([dx,dy]) => [cx + dx*side, cy + dy]), cx, cy, tilt*side);
  return pts.map(([x,y], i) => [x, y, spec[i][2]]);
}
function rHand(cx, cy, side){
  const out = [["ell", cx, cy + 0.32, 0.28, 0.30]];
  for (const [dx, ln, r] of [[-0.21,0.46,0.048],[-0.07,0.56,0.050],[0.07,0.53,0.048],[0.21,0.40,0.044]]){
    const x = cx - dx*side, lean = -dx*side*0.85; out.push(["cap", x, cy + 0.16, x + lean, cy + 0.16 - ln, r]); }
  const tx = cx + 0.24*side; out.push(["cap", tx - 0.02*side, cy + 0.46, tx + 0.24*side, cy + 0.16, 0.065]);
  return out;
}
function rMask(cx, cy, tilt, happy){
  const face = [];
  for (let k = 0; k <= 48; k++){ const t = 2*Math.PI*k/48, x = Math.sin(t), y = -Math.cos(t), w = 0.44*(1 - 0.30*Math.pow(Math.max(0, y), 1.6));
    face.push([cx + x*w, cy + y*(y > 0 ? 0.62 : 0.50)]); }
  const lines = [[face, true]];
  for (const sx of [-1, 1]){ const ex = cx + sx*0.18;
    if (happy){ lines.push([rEll(ex, -0.02 + cy, 0.11, 0.08, 0, Math.PI, 2*Math.PI, 10), false]); lines.push([rEll(ex, -0.18 + cy, 0.12, 0.07, 0, Math.PI*1.1, Math.PI*1.9, 8), false]); }
    else { lines.push([rEll(ex, -0.10 + cy, 0.11, 0.08, 0, 0, Math.PI, 10), false]); lines.push([[[ex + sx*0.12, -0.18 + cy], [ex - sx*0.10, -0.28 + cy]], false]); } }
  lines.push(happy ? [rEll(cx, 0.22 + cy, 0.22, 0.17, 0, 0.15, Math.PI - 0.15, 16), false] : [rEll(cx, 0.42 + cy, 0.20, 0.14, 0, Math.PI + 0.2, 2*Math.PI - 0.2, 16), false]);
  return lines.map(([pts, closed]) => [rRot(pts, cx, cy, tilt), closed]);
}
function roleShapes(role){
  const lines = [], solids = [], dots = [];
  if (role === "dancer"){
    for (const [side, cx, cy] of [[-1,-0.36,0.20],[1,0.36,-0.02]]){ solids.push(["poly", rSole(cx, cy + 0.12, side, 8)]); dots.push(...rToes(cx, cy + 0.12, side, 8)); }
  } else if (role === "singer"){
    const h1 = [-0.42, 0.42], h2 = [0.34, 0.28];
    solids.push(["fillpoly", rEll(h1[0], h1[1], 0.20, 0.14, -0.35)], ["fillpoly", rEll(h2[0], h2[1], 0.20, 0.14, -0.35)]);
    lines.push([[[h1[0] + 0.17, h1[1] - 0.05], [h1[0] + 0.17, -0.46]], false], [[[h2[0] + 0.17, h2[1] - 0.05], [h2[0] + 0.17, -0.60]], false]);
    solids.push(["fillpoly", [[-0.27,-0.52],[0.53,-0.66],[0.53,-0.52],[-0.27,-0.38]]]);
    lines.push([[[-0.25,-0.24],[0.51,-0.38]], false]);
  } else if (role === "poet"){
    const nib = rRot([[0,0.68],[0.36,0.04],[0.24,-0.36],[-0.24,-0.36],[-0.36,0.04]], 0, 0, 30);
    lines.push([nib, true], [rRot([[-0.18,-0.36],[-0.18,-0.62],[0.18,-0.62],[0.18,-0.36]], 0, 0, 30), false], [rRot([[0,0.68],[0,0.08]], 0, 0, 30), false]);
    const [x, y] = rRot([[0,-0.04]], 0, 0, 30)[0]; dots.push([x, y, 0.09]);
    lines.push([Array.from({length: 19}, (_, j) => [-1.15 + 0.04*j, 0.60 - 0.08*Math.sin(j*0.55)]), false]);
  } else if (role === "actor"){
    lines.push(...rMask(-0.50, 0.0, -14, true), ...rMask(0.50, 0.04, 14, false));
  } else if (role === "healer"){
    for (const side of [-1, 1]) solids.push(...rHand(0.46*side, 0.08, side));
  }
  return {lines, solids, dots};
}
// A role icon `size` px tall and ROLE_ASPECT times as wide: drawn at 2x on its own canvas over an oval of `backing`.
function roleIcon(role, size, colour, width, backing){
  const ss = 2, H = Math.max(4, Math.round(size))*ss, W = Math.round(H*ROLE_ASPECT);
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H; const x = cv.getContext("2d");
  const lw = Math.max(2, width*ss), col = css(colour), k = (H/2)*0.82, P = ([a, b]) => [W/2 + a*k, H/2 + b*k];
  x.fillStyle = css(backing); x.beginPath(); x.ellipse(W/2, H/2, W/2 - 1, H/2 - 1, 0, 0, 2*Math.PI); x.fill();
  const {lines, solids, dots} = roleShapes(role);
  const path = (c, pts, closed) => { c.beginPath(); pts.map(P).forEach(([a, b], i) => i ? c.lineTo(a, b) : c.moveTo(a, b)); if (closed) c.closePath(); };
  x.strokeStyle = col; x.fillStyle = col; x.lineWidth = lw; x.lineJoin = "round"; x.lineCap = "round";
  for (const [pts, closed] of lines){ path(x, pts, closed); x.stroke(); }
  for (const sh of solids) if (sh[0] === "fillpoly"){ path(x, sh[1], true); x.fill(); }
  for (const [a, b, r] of dots){ const [px, py] = P([a, b]); x.beginPath(); x.arc(px, py, Math.max(lw/2, r*k), 0, 2*Math.PI); x.fill(); }
  // solid pieces (soles, palms and fingers): the outline of their union, so overlaps leave no lines inside
  const outl = solids.filter(sh => sh[0] !== "fillpoly");
  if (outl.length){
    const shape = (c) => { for (const sh of outl){
      if (sh[0] === "poly"){ path(c, sh[1], true); c.fill(); }
      else if (sh[0] === "ell"){ path(c, rEll(sh[1], sh[2], sh[3], sh[4]), true); c.fill(); }
      else { const [a, b] = P([sh[1], sh[2]]), [a2, b2] = P([sh[3], sh[4]]); c.lineWidth = Math.max(1, sh[5]*k*2); c.beginPath(); c.moveTo(a, b); c.lineTo(a2, b2); c.stroke();
        for (const [qa, qb] of [[a, b],[a2, b2]]){ c.beginPath(); c.arc(qa, qb, Math.max(1, sh[5]*k), 0, 2*Math.PI); c.fill(); } } } };
    const m = document.createElement("canvas"); m.width = W; m.height = H; const mc = m.getContext("2d");
    mc.fillStyle = mc.strokeStyle = "#fff"; mc.lineJoin = mc.lineCap = "round";
    shape(mc);                                        // the silhouette
    const grown = document.createElement("canvas"); grown.width = W; grown.height = H; const gc = grown.getContext("2d");
    gc.drawImage(m, 0, 0); gc.globalCompositeOperation = "source-over";
    for (let a = 0; a < 16; a++){ const t = 2*Math.PI*a/16; gc.drawImage(m, Math.cos(t)*lw, Math.sin(t)*lw); }   // grown by the line width
    gc.globalCompositeOperation = "destination-out"; gc.drawImage(m, 0, 0);   // minus the silhouette: its outline
    gc.globalCompositeOperation = "source-in"; gc.fillStyle = col; gc.fillRect(0, 0, W, H);
    x.drawImage(grown, 0, 0);
  }
  return cv;
}
function sectorPath(ctx, c, r0, r1, a0, a1){
  ctx.beginPath(); ctx.arc(c, c, r1, rad(a0-90), rad(a1-90)); ctx.arc(c, c, r0, rad(a1-90), rad(a0-90), true); ctx.closePath();
}
function arcText(ctx, text, font, col, c, r, mid, maxDeg, bandH){
  ctx.font = font; const chars = [...text], widths = chars.map(ch => ctx.measureText(ch).width);
  const total = widths.reduce((s,x) => s+x, 0), px = parseFloat(font.match(/([\d.]+)px/)[1]);
  const scale = Math.min(1, rad(maxDeg)*r/Math.max(1,total), bandH/Math.max(1, px*0.95));
  const flip = (mid % 360 + 360) % 360 > 90 && (mid % 360 + 360) % 360 < 270;
  const span = total*scale/r*180/Math.PI;
  let th = flip ? mid + span/2 : mid - span/2;
  ctx.fillStyle = col; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  chars.forEach((ch, i) => {
    const step = widths[i]*scale/r*180/Math.PI, centre = th + (flip ? -step/2 : step/2);
    if (ch.trim()){ const [x,y] = polar(c, c, r, centre); ctx.save(); ctx.translate(x, y); ctx.rotate(rad(centre + (flip ? 180 : 0)));
      ctx.scale(scale, scale); ctx.fillText(ch, 0, px*0.04); ctx.restore(); }
    th += flip ? -step : step;
  });
  return th;
}
function fitText(ctx, text, x, y, maxW, maxH, px){
  const w = ctx.measureText(text).width, s = Math.min(1, maxW/Math.max(1,w), maxH/Math.max(1,px));
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillText(text, 0, 0); ctx.restore();
}
function buildWheel(state, z){
  // z (a zoom): the wheel z.s times larger, drawn onto a stage-sized canvas with its centre at (z.ox, z.oy)
  const R = G.R*G.dpr*(z ? z.s : 1), size = Math.ceil(R*2.3), c = size/2;
  const cv = keptCanvas(); const ctx = cv.getContext("2d");
  if (z){ cv.width = Math.round(G.W*G.dpr); cv.height = Math.round(G.H*G.dpr); ctx.translate(z.ox*G.dpr - c, z.oy*G.dpr - c); }
  else cv.width = cv.height = size;
  RH.forEach((rh, i) => {
    const a0 = i*72 - 36, a1 = i*72 + 36, mid = i*72;
    for (const [ring, [f0, f1]] of Object.entries(RINGS)){
      let col = ringColour(rh, ring); if (state !== "lit") col = mix(col, BG, 0.72); if (ring === "shadow") col = mix(col, BG, 0.35);
      if (rh.key === "chaos" && ring === "words"){
        const n = rh.words.length;
        for (let j = 0; j < n; j++){ let cb = j % 2 === 0 ? tint(rh.colour, 0.80) : tint(CHAOS_GREEN, 0.62); if (state !== "lit") cb = mix(cb, BG, 0.72);
          sectorPath(ctx, c, R*f0, R*f1, a0 + 0.35 + 71.3*j/n, a0 + 0.35 + 71.3*(j+1)/n);
          ctx.fillStyle = css(cb); ctx.fill(); ctx.strokeStyle = css(BG); ctx.lineWidth = G.dpr; ctx.stroke(); }
        continue;
      }
      sectorPath(ctx, c, R*f0, R*f1, a0 + 0.35, a1 - 0.35); ctx.fillStyle = css(col); ctx.fill();
      ctx.strokeStyle = css(BG); ctx.lineWidth = G.dpr; ctx.stroke();
    }
    // the words
    const txtOn = state === "lit" ? [20,22,28] : [170,170,176], txtCore = state === "lit" ? [255,255,255] : [200,200,206];
    const [px, py] = polar(c, c, R*0.315, mid), fb = R*0.080, fs = R*0.056;
    ctx.fillStyle = css(txtCore); ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = `bold ${fb}px ${SERIF}`; fitText(ctx, rh.name, px, py - fb*0.42, R*0.205, fb, fb);
    ctx.font = `italic ${fs}px ${SERIF}`; fitText(ctx, rh.asks, px, py + fs*0.85, R*0.19, fs, fs);
    const lab = [["part", rh.part.toUpperCase(), `bold ${R*0.058}px ${SANS}`], ["feeling", rh.feeling, `bold ${R*0.058}px ${SANS}`],
                 ["season", rh.season, `${R*0.056}px ${SANS}`]];
    for (const [ring, text, font] of lab){ const [f0, f1] = RINGS[ring];
      arcText(ctx, text, font, css(txtOn), c, R*(f0+f1)/2, mid, 72*0.80, R*(f1-f0)*0.80); }
    {   // practice · role, then the role's icon standing proud of the band (as on the Windows wheel)
      const [f0, f1] = RINGS.practice, rm = R*(f0+f1)/2, pf = `${R*0.050}px ${SANS}`, flipP = mid > 90 && mid < 270, sg = flipP ? -1 : 1;
      const d = R*(f1-f0)*1.7, half = Math.atan2(d*ROLE_ASPECT/2, rm)*180/Math.PI;
      ctx.font = pf; const wTxt = ctx.measureText(`${rh.practice} · ${rh.role}`).width;
      const txtDeg = Math.min(72*0.80 - 2*half - 2, wTxt/rm*180/Math.PI);
      const end = arcText(ctx, `${rh.practice} · ${rh.role}`, pf, css(txtOn), c, rm, mid - (half + 1.2)*sg, txtDeg, R*(f1-f0)*0.80);
      const at = end + (1.2 + half)*sg;
      let ringCol = ringColour(rh, "practice"); if (state !== "lit") ringCol = mix(ringCol, BG, 0.72);
      const ic = roleIcon(rh.role, d, txtOn, Math.max(2, d*0.05), ringCol), [ix, iy] = polar(c, c, rm, at);
      ctx.save(); ctx.translate(ix, iy); ctx.rotate(rad(at + (flipP ? 180 : 0))); ctx.drawImage(ic, -ic.width/4, -ic.height/4, ic.width/2, ic.height/2); ctx.restore();
    }
    const [w0, w1] = RINGS.words, ws = R*0.052; ctx.font = `${ws}px ${SANS}`;
    rh.words.forEach((word, j) => {
      const th = a0 + 72*(j + 0.5)/rh.words.length, ang = (th % 360 + 360) % 360 < 180 ? th - 90 : th - 270;
      const cell = 2*Math.PI*R*w0*(72/rh.words.length)/360, [x, y] = polar(c, c, R*(w0+w1)/2, th);
      ctx.save(); ctx.translate(x, y); ctx.rotate(rad(ang)); ctx.fillStyle = css(state === "lit" ? txtOn : [130,130,138]);
      fitText(ctx, word, 0, 0, R*(w1-w0)*0.86, cell*0.80, ws); ctx.restore();
    });
    const [s0, s1] = RINGS.shadow;
    arcText(ctx, rh.shadow.join(" · "), `${R*0.048}px ${SANS}`, css(state === "lit" ? [110,30,50] : [120,100,110]), c, R*(s0+s1)/2, mid, 72*0.86, R*(s1-s0)*0.75);
  });
  return cv;
}
// Zoom (v11.0.12): a tap on a sector's sensations or shadow band shows that sector's outer bands filling the stage;
// any tap goes back. The zoomed wheel is drawn sharp at its own size (dim and lit, as the wheel), never scaled up.
let Z = null, zSeen = -1;
function makeZoom(i){
  const pts = [];
  // from the body / heart / mind / soul / spirit ring (so its word shows) out to the shadow band; for Flowing, upright, that ring's
  // inner edge is out of the picture: Flowing's view runs in to just short of the hub's top (v11.0.57), whose top edge is the bottom of the screen
  for (let a = -36; a <= 36; a += 4) for (const r of [i === 0 ? 0.10 : RINGS.part[0], 1.09]){
    if (i === 0 && r < 1 && a !== 0) continue;
    pts.push([Math.sin(rad(i*72 + a))*r, -Math.cos(rad(i*72 + a))*r]); }
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const s = Math.min(G.W*0.94/((x1 - x0)*G.R), G.H*0.94/((y1 - y0)*G.R));
  const z = {i, s, ox: G.W/2 - s*G.R*(x0 + x1)/2, oy: i === 0 ? G.H - s*G.R*y1 : G.H/2 - s*G.R*(y0 + y1)/2};   // Flowing: the body ring's edge is the screen's
  z.dim = buildWheel("dim", z); z.lit = buildWheel("lit", z);
  return z;
}
function stageTap(e){
  if (Z){ Z = null; return; }
  const b = $("stage").getBoundingClientRect(), x = e.clientX - b.left - G.cx, y = e.clientY - b.top - G.cy, r = Math.hypot(x, y)/G.R;
  if (r >= RINGS.season[0] && r < RINGS.words[0]) return;                     // life stages and roles: neutral
  if (r >= RINGS.words[0] && r < RINGS.shadow[1] + 0.03){                      // sensations and shadow: zoom to the sector
    const deg = (Math.atan2(x, -y)*180/Math.PI + 360) % 360; Z = makeZoom(Math.round(deg/72) % 5);
    toast(`${RH[Z.i].name}'s sensations · tap to go back`); return; }
  S.wheel = (S.wheel + 1) % 3; save(); sizeStage(); layout(); refreshUI("panel");   // the inner wheel (and outside it): as before
}
function wheelKey(){ if (Z){ Z = null; return; } S.wheel = (S.wheel + 1) % 3; save(); sizeStage(); layout(); refreshUI("panel"); }   // Enter or Space on the focused wheel
function buildEgg(){
  const R = G.R*G.dpr, size = Math.ceil(R*2.6), c = size/2, rnd = mulberry(7);
  const cv = keptCanvas(size, size); const ctx = cv.getContext("2d");
  const n = Math.round(5200*Math.max(0.5, G.R/300)), light = [150,128,124], shade = [52,40,50];
  const gauss = () => { let u = 0, v = 0; while (!u) u = rnd(); while (!v) v = rnd(); return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v); };
  for (let i = 0; i < n; i++){
    const th = rnd()*2*Math.PI, outer = 1.235 + 0.014*Math.sin(7*th) + 0.008*Math.sin(13*th+1) + 0.005*Math.sin(29*th+2);
    const u = Math.pow(rnd(), 0.7), d = R*(1.06 + (outer-1.06)*u), x = c + d*Math.cos(th), y = c + d*Math.sin(th);
    const face = -(Math.cos(th)*0.6 + Math.sin(th)*0.8);
    let l = Math.pow(clamp(0.5 + 0.5*face, 0, 1), 1.3);
    l = clamp(l*(0.45 + 0.55*Math.sin(Math.PI*(0.25 + 0.75*u))) + gauss()*0.10, 0, 1);
    const r = Math.max(G.dpr*0.7, R*(0.004 + rnd()*0.007));
    ctx.fillStyle = css(mix(shade, light, l)); ctx.beginPath(); ctx.arc(x, y, r, 0, 2*Math.PI); ctx.fill();
  }
  return cv;
}

// ------------------------------------------------------------------ particles (vis_base.Particles), on the phone fewer of them
const N = 600, N_DOTS = 240, N_SPERM = 300;   // the dance's dots show the first 240 (fewer on the phone); the sperm 300 (v11.2.3: half, as on Windows)
const P = {x:new Float32Array(N), y:new Float32Array(N), vx:new Float32Array(N), vy:new Float32Array(N), life:new Float32Array(N),
  seed:new Float32Array(N), size:new Float32Array(N), hx:new Float32Array(N), hy:new Float32Array(N), ph:new Float32Array(N), ready:false};
for (let i = 0; i < N; i++){ P.seed[i] = Math.random()*6.283; P.size[i] = Math.random()*0.8 + 0.6; P.ph[i] = P.seed[i]; P.hx[i] = 1; }
let PG = null;   // the wheel the particles keep clear of: the whole wheel, or the zoomed one's centre and size (v11.0.59)
function respawn(i){
  const g = PG || {cx: G.cx, cy: G.cy, R: G.R}, a = Math.random()*6.283, r = g.R*(1.05 + Math.random()*0.25);
  P.x[i] = g.cx + Math.sin(a)*r; P.y[i] = g.cy - Math.cos(a)*r; P.vx[i] = P.vy[i] = 0; P.life[i] = 1; P.hx[i] = Math.cos(a); P.hy[i] = Math.sin(a);
}
const EDGE = 6;   // px: a dot that reaches this near the canvas edge is let go, and fades out on the way (no smear along the edge)
// Reduced motion (v11.0.62): when the device asks for less motion, the particles stand still and the breath cue and the
// hub hold steady; the wheel still changes rhythm, without moving. Followed live if the setting changes.
const RM = (() => { try { return matchMedia("(prefers-reduced-motion: reduce)"); } catch(e){ return {matches:false}; } })();
function stepParticles(dt, act, t, beat){
  PG = Z ? {cx: Z.ox, cy: Z.oy, R: G.R*Z.s} : {cx: G.cx, cy: G.cy, R: G.R};
  const where = `${PG.cx|0},${PG.cy|0},${PG.R|0}`;
  if (!P.ready || (RM.matches && P.where !== where)){ for (let i = 0; i < N; i++){ respawn(i); P.life[i] = 0.4 + 0.6*Math.random(); } P.ready = true; }
  P.where = where;
  if (RM.matches) return;           // standing still, laid round the wheel again only when the wheel moves or resizes
  const R = PG.R, cx = PG.cx, cy = PG.cy, level = 0.3, kick = 0.35, energy = 0.3 + level, sc = G.R/300;   // zoomed in, they keep clear of the zoomed wheel, at the same pace
  // lovemaking's Lyrical moves at the Windows app's pace for the wheel's size (its forces are in pixels, on a wheel of
  // about 650 px radius), so the sperm rise as slowly, against the wheel, as there
  const lsc = S.mode === "lovemaking" ? G.R/650 : sc;
  const fade = 0.06 + 0.12*act.chaos + 0.05*act.staccato - 0.03*act.stillness;
  for (let i = 0; i < N; i++){
    const rx = P.x[i] - cx, ry = P.y[i] - cy, dist = Math.hypot(rx, ry) + 1e-3, ux = rx/dist, uy = ry/dist, tx = -uy, ty = ux;
    let ax = 0, ay = 0, a;
    if ((a = act.flowing) > 0.01){ const wob = Math.sin(dist/(R*0.15) - t*0.7 + P.seed[i]);
      ax += a*(tx*60 + ux*wob*25 + ux*(R*1.3 - dist)*0.15)*energy*sc; ay += a*(ty*60 + uy*wob*25 + uy*(R*1.3 - dist)*0.15)*energy*sc; }
    if ((a = act.staccato) > 0.01){
      if (beat){ const ang = Math.floor(Math.random()*8)*Math.PI/4, k = 260*(0.5 + kick)*a*sc; P.vx[i] += Math.cos(ang)*k; P.vy[i] += Math.sin(ang)*k; }
      ax += a*ux*(R*1.35 - dist)*0.6; ay += a*uy*(R*1.35 - dist)*0.6;
      const d = 1 - a*Math.min(1, dt*9); P.vx[i] *= d; P.vy[i] *= d; }
    if ((a = act.chaos) > 0.01){ const g = 520*(0.4 + level + kick)*sc;
      ax += a*((Math.random()*2 - 1)*1.7*g + ux*(R*1.4 - dist)*0.25); ay += a*((Math.random()*2 - 1)*1.7*g + uy*(R*1.4 - dist)*0.25); }
    if ((a = act.lyrical) > 0.01){ const sway = Math.sin(t*1.3 + P.seed[i]*3), k = lsc;   // as the Windows app's (vis_base)
      ax += a*(sway*55*k + ux*(R*1.3 - dist)*0.05); ay += a*(-45*k + uy*(R*1.3 - dist)*0.05); }
    if ((a = act.stillness) > 0.01){ ax += a*(ux*(R*1.18 - dist)*0.25 + tx*6*sc); ay += a*(uy*(R*1.18 - dist)*0.25 + ty*6*sc);
      const d = 1 - a*Math.min(1, dt*2.5); P.vx[i] *= d; P.vy[i] *= d; }
    P.vx[i] += ax*dt; P.vy[i] += ay*dt; const damp = 1 - Math.min(1, dt*0.9); P.vx[i] *= damp; P.vy[i] *= damp;
    let sp = Math.hypot(P.vx[i], P.vy[i]); const cap = 700*sc; if (sp > cap){ P.vx[i] *= cap/sp; P.vy[i] *= cap/sp; sp = cap; }
    P.x[i] += P.vx[i]*dt; P.y[i] += P.vy[i]*dt;
    // the heading follows the swim; in lovemaking's Stillness it turns to point inward, at the egg (v11.0.14)
    const inw = S.mode === "lovemaking" ? act.stillness : 0;
    if (sp > 8*sc || inw > 0.01){ const nowA = Math.atan2(P.hy[i], P.hx[i]);
      const vx = sp > 1e-6 ? P.vx[i]/sp : 0, vy = sp > 1e-6 ? P.vy[i]/sp : 0, gx = vx*(1 - inw) - ux*inw, gy = vy*(1 - inw) - uy*inw;
      let d = Math.atan2(gy, gx) - nowA;
      d = ((d + Math.PI) % (2*Math.PI) + 2*Math.PI) % (2*Math.PI) - Math.PI; const na = nowA + d*Math.min(1, dt*5);
      P.hx[i] = Math.cos(na); P.hy[i] = Math.sin(na); }
    P.ph[i] = (P.ph[i] + dt*6.283*(2 + Math.min(sp/sc, 400)/160)) % 6.283;
    P.life[i] -= dt*fade;
    if (P.life[i] <= 0 || P.x[i] < EDGE || P.x[i] > G.W - EDGE || P.y[i] < EDGE || P.y[i] > G.H - EDGE || dist < R*0.95) respawn(i);   // never held against the screen's edge
  }
}
// the sperm (v11.2.1, S5 option 2, as Windows): a micrograph look: an oval head with a pale rim and a lighter cap at
// the front, and a long tail (about ten times the head) that tapers and fades towards its tip; col is [r,g,b]
function drawSperm(ctx, x, y, hx, hy, ph, size, col, alpha){
  const a = 2.6*size, b = 1.7*size, len = 20*a, amp = 3.2*size, px = -hy, py = hx, n = 16, ang = Math.atan2(hy, hx);
  const x0 = x - hx*a, y0 = y - hy*a, pts = [];
  for (let j = 0; j <= n; j++){ const s = j/n, sw = amp*s*Math.sin(ph - s*6.283*1.2);
    pts.push([x0 - hx*len*s + px*sw, y0 - hy*len*s + py*sw]); }
  ctx.globalAlpha = alpha; ctx.lineCap = "round";
  for (let c = 0; c < 4; c++){            // four pieces, each thinner and fainter: the midpiece, then the tail
    const s = (c + 0.5)/4; ctx.lineWidth = Math.max(0.5, c === 0 ? 0.66*size : 0.7*size*(1 - s) + 0.25);
    ctx.strokeStyle = css(mix(col, BG, 0.75*s)); ctx.beginPath();
    for (let j = c*4; j <= c*4 + 4; j++) j === c*4 ? ctx.moveTo(pts[j][0], pts[j][1]) : ctx.lineTo(pts[j][0], pts[j][1]);
    ctx.stroke(); }
  ctx.lineWidth = Math.max(0.6, size*0.4); ctx.strokeStyle = css(col); ctx.fillStyle = css(mix(BG, col, 0.45));
  ctx.beginPath(); ctx.ellipse(x, y, a, b, ang, 0, 2*Math.PI); ctx.fill(); ctx.stroke();
  ctx.fillStyle = css(mix(BG, col, 0.7));
  ctx.beginPath(); ctx.ellipse(x + hx*a*0.35, y + hy*a*0.35, a*0.55, b*0.8, ang, 0, 2*Math.PI); ctx.fill();
}

// ------------------------------------------------------------------ the map (ornaments.build_track_map)
const STYLE = {flowing:[0.36,4],staccato:[0.72,9],chaos:[1,12],lyrical:[0.52,6],stillness:[0.16,3]};
function shapeY(k, ph, seed){
  if (k === "flowing") return Math.sin(ph);
  if (k === "staccato") return 2/Math.PI*Math.asin(clamp(Math.sin(ph), -1, 1));
  if (k === "chaos") return 0.55*Math.sin(ph) + 0.30*Math.sin(2.71*ph + seed) + 0.22*Math.sin(4.37*ph + 2*seed) + 0.18*Math.sin(7.9*ph + 3*seed);
  if (k === "lyrical") return 0.8*Math.sin(ph) + 0.35*Math.sin(2*ph + 0.6);
  return Math.sin(ph);
}
let MAP = {key:"", img:null, strand:[], star:null};
function currentSpans(){ return S.mode === "dance" ? danceSpans() : sessionSpans(); }
function buildMap(force){
  const spans = currentSpans(), cv = $("map"), w = cv.clientWidth, h = cv.clientHeight, d = G.dpr || 1;
  const p = curPlan(), Tt = p ? Math.max(1, p.total) : 1, songLines = p ? p.songs.slice(1).map(s => s.start/Tt) : [];   // v11.9: a line where each song starts, on albums and playlists
  const key = JSON.stringify([spans, songLines, w, h, S.mode]);
  if (!force && key === MAP.key) return; MAP.key = key;
  if (!spans || !w){ MAP.img = null; return; }
  const top = h*0.30, mh = h - top, W = Math.round(w*d), H = Math.round(mh*d);
  const img = keptCanvas(W, H); const ctx = img.getContext("2d");
  for (const [a,b,k] of spans){ ctx.fillStyle = css(mix(BG, BY[k].colour, 0.22), 0.47); ctx.fillRect(Math.floor(a*W), 0, Math.ceil((b-a)*W), H); }
  if (songLines.length){ const lw = Math.max(1, Math.round(d*0.75)); ctx.fillStyle = css(mix(BG, INK, 0.30));
    for (const f of songLines) ctx.fillRect(Math.round(f*W - lw/2), 0, lw, H); }   // thin, under the strands, fainter than the line for now
  const n = Math.max(300, W), soft = 0.012, last = spans.length - 1, strands = [[],[]];
  let phase = 0, prev = 0;
  for (let q = 0; q <= n; q++){
    const xf = q/n, ws = spans.map(([a,b], i) => (i > 0 ? 1/(1 + Math.exp(-(xf - a)/soft*4)) : 1)*(i < last ? 1/(1 + Math.exp((xf - b)/soft*4)) : 1));
    const tot = ws.reduce((s,x) => s+x, 0) || 1; ws.forEach((x,i) => ws[i] = x/tot);
    let amp = 0, pace = 0, y1 = 0, y2 = 0, c = [0,0,0];
    spans.forEach(([,,k], i) => { amp += ws[i]*STYLE[k][0]; pace += ws[i]*STYLE[k][1]; });
    phase += (xf - prev)*pace*2*Math.PI; prev = xf;
    spans.forEach(([a,b,k], i) => { y1 += ws[i]*shapeY(k, phase, 0.7); y2 += ws[i]*shapeY(k, phase + Math.PI*0.85, 2.3);
      BY[k].colour.forEach((v,j) => c[j] += ws[i]*v); });
    let c2 = c.map(Math.round), c1 = c2;
    const ch = spans.findIndex(([a,b,k], i) => k === "chaos" && a <= xf && xf <= b && ws[i] > 0.5);
    if (ch >= 0){ const [a,b] = spans[ch], v = (xf - a)/Math.max(1e-6, b - a);
      if (v > 0.06 && v < 0.94 && Math.floor(v*14) % 2 === 1) c1 = CHAOS_GREEN; if (v > 0.06 && v < 0.94 && Math.floor(v*11 + 0.5) % 2 === 1) c2 = CHAOS_GREEN; }
    strands[0].push([xf*W, H/2 - y1*amp*H*0.40, c1]); strands[1].push([xf*W, H/2 - y2*amp*H*0.33, c2]);
  }
  ctx.lineWidth = Math.max(2, H*0.035); ctx.lineCap = "round";
  strands.forEach((st, si) => { for (let q = 1; q < st.length; q++){ ctx.strokeStyle = css(si ? mix(BG, st[q][2], 0.55) : st[q][2]);
    ctx.beginPath(); ctx.moveTo(st[q-1][0], st[q-1][1]); ctx.lineTo(st[q][0], st[q][1]); ctx.stroke(); } });
  MAP.img = img; MAP.strand = strands[0]; MAP.top = top; MAP.mh = mh;
  MAP.star = null;
  if (S.mode === "lovemaking"){ const ch = spans.filter(s => s[2] === "chaos");
    if (ch.length){ const [a,b] = ch.reduce((m,s) => (s[1]-s[0] > m[1]-m[0] ? s : m)); MAP.star = (a+b)/2; } }
}
function drawMap(frac){
  const cv = $("map"), w = cv.clientWidth, h = cv.clientHeight, d = G.dpr || 1;
  if (cv.width !== Math.round(w*d) || cv.height !== Math.round(h*d)){ cv.width = Math.round(w*d); cv.height = Math.round(h*d); buildMap(true); }
  const ctx = cv.getContext("2d"); ctx.setTransform(1,0,0,1,0,0); ctx.clearRect(0, 0, cv.width, cv.height);
  if (!MAP.img) return;
  const top = MAP.top*d, fw = S.mode === "dance" && !curPlan() ? freeWave(shownKey || "flowing") : null;
  if (fw) KEYS.forEach((k, i) => { const x0 = FREE_BOUNDS[i]*cv.width, bw = 0.2*cv.width, a = act[k];
    if (a > 0.03){ ctx.fillStyle = css(BY[k].colour, 0.27*a); ctx.fillRect(x0, top, bw, MAP.mh*d); }
    if (fw.painted[i] > 0.005){ ctx.fillStyle = css(BY[k].colour, 0.37); ctx.fillRect(x0, top, Math.max(1, bw*fw.painted[i]), MAP.mh*d); } });
  ctx.drawImage(MAP.img, 0, top);
  if (MAP.star != null){ const r = MAP.mh*0.48*d; starBurst(ctx, MAP.star*cv.width, top - r*0.0 + MAP.mh*0.12*d, r); }
  const fx = clamp(frac, 0, 1), mx = Math.round(fx*(cv.width - 1)), st = MAP.strand;
  const fi = fx*(st.length - 1), k0 = Math.min(st.length - 2, Math.floor(fi)), ky = st[k0][1] + (st[k0 + 1][1] - st[k0][1])*(fi - k0);   // between two points of the strand: no stepping
  ctx.strokeStyle = css(mix(BG, INK, 0.35)); ctx.lineWidth = d; ctx.beginPath(); ctx.moveTo(mx + 0.5, top); ctx.lineTo(mx + 0.5, cv.height); ctx.stroke();
  ctx.fillStyle = "rgb(255,246,230)"; ctx.beginPath(); ctx.arc(fx*(cv.width - 1) + 0.5, top + ky, 4.5*d, 0, 2*Math.PI); ctx.fill();
}

// ------------------------------------------------------------------ the frame
const act = Object.fromEntries(KEYS.map(k => [k, k === "flowing" ? 1 : 0]));
let lit = {flowing:1}, shownKey = null, prevKey = null, keyAt = 0, eggA = 0, lastT = 0, beatAt = 0;
function frame(ts){
  requestAnimationFrame(frame);
  if (!G.wheel) return;
  const t = ts/1000, dt = clamp(t - lastT, 0, 0.05); lastT = t;
  if (NEED.rebuild){ NEED.rebuild = NEED.layout = false; redrawAll(); }
  else if (NEED.layout){ NEED.layout = false; const st = $("stage"); if (Math.abs(st.clientHeight - G.H) > 1 || Math.abs(st.clientWidth - G.W) > 1 || G.dpr !== dprNow()) layout(); }
  const [key] = currentKey();
  { const ki = KEYS.indexOf(key);   // zoomed in on the rhythm showing: when the clock moves the wave on, the zoom moves to the next rhythm's sensations (v11.0.72)
    if (Z && zSeen === Z.i && ki >= 0 && ki !== Z.i) Z = makeZoom(ki);
    zSeen = ki; }
  if (S.mode === "dance" && !curPlan()){ const tt = T(), c = clockTime();
    if (tt.running && tt.lastClk != null && c > tt.lastClk) tt.spent[key] = (tt.spent[key] || 0) + (c - tt.lastClk);
    tt.lastClk = tt.running ? c : null; }
  if (key !== shownKey){ prevKey = shownKey; shownKey = key; keyAt = t; refreshUI(true); }
  for (const k of KEYS){ act[k] += ((k === key ? 1 : 0) - act[k])*Math.min(1, dt/0.9); }
  let beat = false; if (t - beatAt > 0.55){ beatAt = t; beat = true; }
  stepParticles(dt, act, t, beat);
  const ctx = G.ctx, d = G.dpr; ctx.setTransform(d,0,0,d,0,0);
  ctx.clearRect(0, 0, G.W, G.H);
  const rh = BY[key], col = rh.colour;
  // no glow round the wheel (removed in v11.0.58): the particles do its job
  // the egg (lovemaking, Stillness): fades in and out over 2 s, never moves
  const eggT = S.mode === "lovemaking" && key === "stillness" ? 1 : 0; eggA += (eggT - eggA)*Math.min(1, dt/0.7);
  if (eggA > 0.01 && !Z){ ctx.globalAlpha = eggA; const s = G.egg.width/d; ctx.drawImage(G.egg, G.cx - s/2, G.cy - s/2, s, s); ctx.globalAlpha = 1; }
  // the particles, behind the wheel in every mode (v11.0.21), moving on while zoomed in too (v11.0.56)
  const pc = tint(col, 0.25), sperm = S.mode === "lovemaking";
  {
  ctx.globalCompositeOperation = sperm ? "source-over" : "lighter";
  // the sperm as on Windows (visual._sperm): 300 (half of 600 from v11.2.3), pale (the rhythm's colour lightened twice), solid, at full colour
  // once a quarter into their life; heads a little smaller against the wheel than the phone's first ones
  const spBase = tint(tint(col, 0.15), 0.5), spBright = 0.22 + 0.32*0.3 + 0.22*0.35;
  for (let i = 0; i < (sperm ? N_SPERM : N_DOTS); i++){
    const life = P.life[i], ef = clamp(Math.min(P.x[i], G.W - P.x[i], P.y[i], G.H - P.y[i])/(EDGE + 30), 0, 1),
      aBase = (sperm ? 0.85 : clamp(life*1.1, 0, 1)*(1 - 0.55*act.stillness))*ef;
    if (sperm){ if (life <= 0.05) continue; const k = clamp(spBright*2.8*Math.min(1, life*4), 0, 1)*ef;
      drawSperm(ctx, P.x[i], P.y[i], P.hx[i], P.hy[i], P.ph[i], P.size[i]*1.25*G.R/430, spBase.map(c => c*k), 1); continue; }
    ctx.globalAlpha = aBase*0.9; ctx.fillStyle = css(pc); ctx.beginPath(); ctx.arc(P.x[i], P.y[i], P.size[i]*1.6*G.R/300 + 0.6, 0, 2*Math.PI); ctx.fill();
  }
  }
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
  // the wheel: dim, then each lit sector as lit as its rhythm is
  const ws = G.wheel.dim.width/d, zx = Z ? Z.ox : G.cx, zy = Z ? Z.oy : G.cy, zR = G.R*(Z ? Z.s : 1);
  const put = img => Z ? ctx.drawImage(img, 0, 0, G.W, G.H) : ctx.drawImage(img, G.cx - ws/2, G.cy - ws/2, ws, ws);
  put(Z ? Z.dim : G.wheel.dim);
  RH.forEach((r, i) => { const a = act[r.key]; if (a < 0.01) return;
    ctx.save(); ctx.beginPath(); ctx.moveTo(zx, zy); ctx.arc(zx, zy, zR*1.1, rad(i*72 - 36 - 90), rad(i*72 + 36 - 90)); ctx.closePath(); ctx.clip();
    ctx.globalAlpha = a; put(Z ? Z.lit : G.wheel.lit); ctx.restore(); });
  // the breath cue: the wheel brightens as you breathe in (4 s) and dims as you breathe out (6 s)
  if (S.breath[S.mode] && !RM.matches){ const b = breathB(t);
    ctx.fillStyle = css(BG, 0.42*(1 - b)); ctx.beginPath(); ctx.arc(zx, zy, zR*1.08, 0, 2*Math.PI); ctx.fill(); }
  if (sperm && eggA > 0.01 && !Z){ const [x, y] = polar(G.cx, G.cy, G.R*1.13, 45), hx = -Math.sin(rad(45)), hy = Math.cos(rad(45));
    drawSperm(ctx, x, y, hx, hy, t*6.283*1.6, 2.4*G.R/300, mix([246,244,240], col, 0.15), 0.92*eggA); ctx.globalAlpha = 1; }
  // the hub: Breathe, and what the rhythm asks; drawn in its place on the zoomed wheel too (the old word fades out, then the new one in: never both)
  const per = BREATH[key], br = RM.matches ? 0.5 : S.breath[S.mode] ? breathB(t) : 0.5 - 0.5*Math.cos(2*Math.PI*((t % per)/per)), r0 = zR*0.165*(0.95 + 0.07*br);
  for (let i = 6; i > 0; i--){ ctx.fillStyle = css(mix(BG, col, 0.10*(7 - i)/6)); ctx.beginPath(); ctx.arc(zx, zy, r0 + i*zR*0.006*(0.5 + br), 0, 2*Math.PI); ctx.fill(); }
  ctx.fillStyle = "rgb(246,244,240)"; ctx.beginPath(); ctx.arc(zx, zy, r0, 0, 2*Math.PI); ctx.fill();
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "rgb(40,40,46)";
  ctx.font = `bold ${Math.round(zR*0.068)}px ${SANS}`; ctx.fillText("Breathe", zx, zy - zR*0.028);
  const fa = clamp((t - keyAt)/0.8, 0, 1), word = (k, a) => { if (!k || a < 0.02) return; ctx.globalAlpha = a;
    ctx.fillStyle = css(mix([40,40,46], BY[k].colour, 0.7)); ctx.font = `${Math.round(zR*0.058)}px ${SANS}`; ctx.fillText(BY[k].asks, zx, zy + zR*0.05); ctx.globalAlpha = 1; };
  if (prevKey && fa < 0.5) word(prevKey, 1 - fa*2); else word(key, prevKey ? (fa - 0.5)*2 : 1);
  // the map's marker and the clock line
  const L = length(), el = S.mode === "dance" ? clockTime() : sessTime();
  // the white dot: follows the music's place exactly while it moves on, and glides (about a third of a second) when
  // the place jumps (another rhythm marked in the free wave, a step or song skipped, start again, a new plan), so it
  // never leaps from one band to another
  const tgt = S.mode === "dance" && !curPlan() ? freeWave(key).x : el/L, dd = tgt - (frame.mapX ?? tgt);
  frame.mapX = Math.abs(dd) < 0.002 ? tgt : frame.mapX + dd*Math.min(1, dt/0.33);
  drawMap(frame.mapX);
  if (t - (frame.lab || 0) > 0.25){ frame.lab = t; labels(); }
  if (veilFrames > 0 && (--veilFrames === 0 || performance.now() > veilUntil)){ veilFrames = 0; $("app").classList.remove("veil"); }
}

// ------------------------------------------------------------------ the text around the wheel
const ariaWas = {};
function labels(){
  const p = curPlan(), t = T(), [key, src] = currentKey(), L = length();
  let left = "", right = "";
  if (S.mode === "dance"){
    if (p){ const el = Math.min(clockTime(), p.total - 0.01), i = songAt(p, el);
      left = `playlist · ${p.name} · song ${i+1} of ${p.songs.length}`; right = `${Math.floor(clockTime()/60)} of ${Math.round(p.total/60)} min`; }
    else { const fw = freeWave(key); left = "free wave" + (fw.over > 60 ? ` · +${Math.floor(fw.over/60)} min in ${BY[key].name}` : "");
      right = `${Math.floor(fw.total/60)} of ${S.freeMin} min`; }
  } else {
    const el = sessTime(), i = p ? musicSong() : 0;
    left = (p ? `playlist · ${p.name} · song ${i+1} of ${p.songs.length}` : MAP_LABELS[S.mode]) + (t.marks.length ? " · with your marks" : "");
    right = el < L ? `${Math.floor(el/60)} of ${Math.round(L/60)} min` : `${Math.round(L/60)} min done · and still after`;
  }
  $("mapL").textContent = left; $("mapR").textContent = right;
  // the footer: where the rhythm comes from, and the song now
  let foot;
  if (S.mode === "dance") foot = !p ? `Your choice: ${BY[key].name} (the free wave: 1–5 as the rhythm changes)` : src === "your mark" ? `From your mark: ${BY[key].name}` : `From the playlist: ${BY[key].name}`;
  else foot = `From ${src}.`;
  let song = "";
  if (p){ const el = Math.min(clockTime(), p.total - 0.01), s = p.songs[songAt(p, el)];
    song = `♪ ${s.title} — ${s.artist} · ${fmtClock(el - s.start)} of ${fmtClock(s.duration)}`; }
  $("foot1").textContent = foot + (t.running ? "" : " · paused");
  $("foot2").textContent = song;
  $("play").textContent = t.running ? "❚❚" : "▶";
  // what a screen reader says (v11.0.62): the wheel as the panel says it, the map as its labels say it
  const rh = BY[key], wl = `The wheel: ${rh.name}, ${rh.part}, ${rh.feeling}${Z ? `, zoomed in on ${RH[Z.i].name}'s sensations` : ""}. Press to ${Z ? "go back" : "change its size"}.`,
    ml = `The map: ${left}, ${right}, now ${rh.name}.`, pl = t.running ? "Pause" : "Play";
  if (ariaWas.w !== wl){ ariaWas.w = wl; $("stage").setAttribute("aria-label", wl); }
  if (ariaWas.m !== ml){ ariaWas.m = ml; $("map").setAttribute("aria-label", ml); }
  if (ariaWas.p !== pl){ ariaWas.p = pl; $("play").setAttribute("aria-label", pl); }
  $("play").setAttribute("aria-label", t.running ? "Pause" : "Play");
}
let panelKey = "";
function refreshUI(force){
  for (const m of ["dance","massage"]) $("tab-" + m).classList.toggle("on", S.mode === m);

  const p = curPlan(), [key] = currentKey();
  const onAlbum = !!(p && p.album), onPlan = !!(p && !p.album);
  $("albumsBtn").textContent = onAlbum ? "Album ▾" : "Albums ▾"; $("albumsBtn").classList.toggle("on", onAlbum);
  $("plansBtn").textContent = onPlan ? "Playlist ▾" : "Playlists ▾"; $("plansBtn").classList.toggle("on", onPlan);
  $("songNext").hidden = !(p && S.mode !== "dance");
  $("songsBtn").hidden = !p;
  document.querySelectorAll(".rb").forEach(b => b.classList.toggle("on", b.dataset.k === key));
  buildMap(false);
  const step = S.mode === "massage" ? massageStep() : null, part = S.mode === "massage" ? massagePart(key) : null;
  const pk = JSON.stringify([S.mode, key, step, part]);
  if (force !== "panel" && pk === panelKey) { labels(); return; }
  panelKey = pk; $("panel").innerHTML = panelHTML(key, step, part); labels();
}
function chipsHTML(list, on){ return `<div class="chips">${list.map((c,i) => `<span class="${i === on ? "on" : ""}">${esc(c)}</span>`).join("")}</div>`; }
// the massage body parts are buttons (v11.0.60): tap one to go to that step. A plan that never reaches a part leaves it dim.
function stepChipsHTML(on){
  const p = curPlan(), st = p ? planSteps(p) : null;
  return `<div class="chips">${MASSAGE_STEP_CAPS.map((c,i) => { const has = !st || st.some(x => x[1] === i);
    return `<button type="button" data-step="${i}" class="${i === on ? "on" : ""}"${has ? "" : " disabled"}${i === on ? ' aria-current="step"' : ""}>${esc(c)}</button>`; }).join("")}</div>`;
}
function gotoStep(n){             // massage: the session moves to the start of step n (as ◀ and ▶ move by one)
  const t = T(), L = length(), el = sessTime(), p = curPlan();
  let f;
  if (p){ const hit = planSteps(p).find(x => x[1] === n); if (!hit){ toast(`This playlist has no ${MASSAGE_STEP_CAPS[n].toLowerCase()} step`); return; } f = hit[0]; }
  else f = stepStart(n);
  const nw = Math.min(L, f * L + 0.05);      // a hair past the boundary, so rounding can never leave it on the step before
  if (p){ const i = musicSong(); if (t.offSong !== i){ t.offset = 0; t.offSong = i; } t.offset += nw - el; }
  else setClock(nw);
  save(); refreshUI(true);
}
function panelHTML(key, step, part){
  const rh = BY[key], c = css(tint(rh.colour, 0.3)), q = css(tint(rh.colour, 0.45));
  const name = `<h2 style="color:${css(tint(rh.colour, 0.2))}"><canvas class="gl" data-k="${key}" width="40" height="40"></canvas>`;
  const credits = `<p class="credits">${esc(SOURCES_LINE)}</p>`;
  if (S.mode === "dance"){
    return `${name}${rh.name}</h2><p class="asks">asks you to ${esc(rh.asks)}</p>
      <p class="chipline">${rh.part} · ${rh.feeling} · ${rh.season} · ${rh.practice} (${rh.role})</p>
      <h3>Five doors of one body</h3><p class="t" style="color:${c}">${esc(rh.door)}</p><p class="d">${esc(rh.door_line)}</p>
      <h3>A solo wave at home</h3><p class="t" style="color:${c}">${esc(rh.cue_title)}</p><p>${esc(rh.cue)}</p>
      <h3>The shadow · the way back</h3><p class="t" style="color:#d68096">${esc(rh.shadow.join(" · "))}</p><p class="d">${esc(rh.way_back)}</p>
      <h3>Where the feelings move</h3><p class="d">${esc(rh.feeling_note)}</p>
      <h3>A query to hold</h3><p class="q" style="color:${q}">${esc(rh.query)}</p>
      <p class="quote">${esc(DANCE_QUOTES[key]).replace("nice normal neutral neurotic", "<b>nice normal neutral neurotic</b>")}<br><span>${esc(key === "staccato" || key === "lyrical" ? STACCATO_CREDIT : DANCE_CREDIT)}</span></p>${credits}`;
  }
  if (S.mode === "lovemaking"){
    const [title, text, wave, room, query] = LOVE[key];
    const star = key === "chaos" ? `<p class="star"><canvas class="sb" width="36" height="36"></canvas>${esc(LOVE_STAR)}</p>` : "";
    return `<p class="head">${esc(TITLES.lovemaking)}</p>${chipsHTML(LOVE_QUALITIES, KEYS.indexOf(key))}
      ${name}${rh.name}: ${esc(title)}</h2><p>${esc(text)}</p>${star}
      <h3>The wave, rhythm by rhythm</h3><p class="t" style="color:${c}">${esc(wave)}</p>
      <h3>Making room for the wave</h3><p class="t" style="color:${c}">${esc(room[0])}</p><p class="d">${esc(room[1])}</p>
      <h3>A query to hold</h3><p class="q" style="color:${q}">${esc(query)}</p>
      <p class="quote">${esc(LOVE_QUOTES[key])}<br><span>${esc(LOVE_CREDIT)}</span></p><p class="consent">${esc(LOVE_FOOT)}</p>${credits}`;
  }
  const hands = MASSAGE_HANDS[key], ess = MASSAGE_ESSENTIALS[MASSAGE_STEP_ESSENTIAL[step]];
  return `<p class="head">${esc(TITLES.massage)}</p>${stepChipsHTML(step)}
    <h2 style="color:${css(GOLD)}">${step + 1} · ${esc(MASSAGE_STEPS[step][0])}</h2><p>${esc(MASSAGE_STEPS[step][1])}</p>
    <h3>Under the hands · ${rh.name}</h3><p class="t" style="color:${c}"><canvas class="gl" data-k="${key}" width="40" height="40"></canvas>${esc(hands[0])}</p>
    <p class="d">${esc(hands[1].charAt(0).toUpperCase() + hands[1].slice(1))}${part ? `. Now: ${esc(part)}.` : "."}</p>
    <h3>${esc(ess[0])}</h3><p class="d">${esc(ess[1])}</p>
    <h3>A query to hold</h3><p class="q" style="color:${q}">${esc(MASSAGE_QUERIES[MASSAGE_STEP_QUERY[step]])}</p>
    <p class="quote">${esc(MASSAGE_QUOTES[step][0])}<br><span>${esc(MASSAGE_QUOTES[step][1])}</span></p><p class="consent">${esc(MASSAGE_FOOT)}</p>${credits}`;
}
const panelObs = new MutationObserver(() => {
  document.querySelectorAll("#panel canvas.gl").forEach(cv => { const d = 2; cv.width = cv.height = 40*d;
    const ctx = cv.getContext("2d"), k = cv.dataset.k; drawGlyph(ctx, k, 20*d, 20*d, 13*d, css(tint(BY[k].colour, 0.25)), 2.2*d); });
  document.querySelectorAll("#panel canvas.sb").forEach(cv => { cv.width = cv.height = 72; starBurst(cv.getContext("2d"), 36, 36, 30); });
});

// ------------------------------------------------------------------ sheets: plans, songs, menu, export
let sheetKind = "";
// "Open in Spotify": an album wave opens its album, any other plan its first song (Spotify's app opens the link)
function spotifyLink(p){
  if (!p) return null;
  if (p.spotify_album_url) return {url:p.spotify_album_url, what:"the album", start:+(p.spotify_album_start || 1)};
  if (p.spotify_playlist_url) return {url:p.spotify_playlist_url, what:"its playlist", start:1};
  const s = p.songs.find(s => s.url); return s ? {url:s.url, what:"its first song", start:1} : null;
}
// the green help button: its words inside it, opening the first album or plan listed
const spChip = (list, words) => { const p = list.find(q => spotifyLink(q));
  return `<a class="spinl"${p ? ` href="${esc(spotifyLink(p).url)}" target="_blank" rel="noopener" title="Open ${esc(p.name)} in Spotify"` : ""}>↗ ${esc(words)}</a>`; };
const spA = (p, cls = "sp") => { const l = spotifyLink(p); return l ? `<a class="${cls}" href="${esc(l.url)}" target="_blank" rel="noopener" aria-label="Open ${esc(l.what)} in Spotify" title="Open ${esc(l.what)} in Spotify">↗</a>` : ""; };
function openSheet(html, foot = "", kind = "", top = false){ sheetKind = kind; $("sheet").classList.toggle("top", top); $("sheetBody").innerHTML = html; $("sheetFoot").innerHTML = foot; $("sheet").hidden = false; $("sheetBody").scrollTop = 0; trapFocus(true); }
function loveFoot(){          // the lovemaking-mode checkbox at the foot of Albums and Playlists (plans are called playlists on screen, v11.0.67)
  return `<label class="chk"><input type="checkbox" id="loveChk"${S.mode === "lovemaking" ? " checked" : ""}>
    <span><b>Lovemaking mode</b><small>The Rhythms of Lovemaking over the playlist playing: toggle on and off here.</small></span></label>`;
}
const ALBUM_ORDER = ["Endless Wave Vol. 1: Voice-over","Endless Wave Vol. 1: No Voice-over","Endless Wave Vol. 2: High Energy","Endless Wave Vol. 2: Serene","Endless Wave Vol. 3","Initiation","Bones","Tribe: Tsunami","Transitions"];
// The rhythm bands of a whole wave, each as long as its rhythm lasts (Albums, and Playlists from v11.14)
function planBar(p){
  const runs = [];           // neighbours on the same rhythm are one band, so no hairline shows between them
  for (const s of p.songs) s.segments.forEach(([st,k], j) => { const len = (j+1 < s.segments.length ? s.segments[j+1][0] : s.duration) - st, last = runs[runs.length-1];
    if (last && last[0] === k) last[1] += len; else runs.push([k, len]); });
  return `<span class="segbar">${runs.map(([k, len]) => `<i style="flex:${len};background:${css(BY[k].colour)}"></i>`).join("")}</span>`;
}
function albumsSheet(){
  const cur = S.plan[S.mode], list = Object.values(PLANS).filter(p => p.album);
  const rank = p => { const i = ALBUM_ORDER.indexOf(p.name); return i < 0 ? 99 : i; };
  list.sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
  const who = p => /Roth/.test(p.songs[0].artist) ? "Gabrielle Roth" : p.songs[0].artist;
  const row = p => { const st = +(p.spotify_album_start || 1);
    return `<div class="song${p.id === cur ? " on" : ""}"><button class="srow" data-plan="${esc(p.id)}"><b>${esc(p.name)}</b>
    <span>${p.songs.length} songs · ${Math.round(p.total/60)} min${st > 1 ? ` · from track ${st} of the album` : ""}</span>
    ${planBar(p)}</button>${spA(p)}</div>`; };
  const groups = [...new Set(list.map(who))];
  openSheet(`<h2>Albums</h2><p class="d">Whole waves, in album order: Gabrielle Roth's albums that lay out the five rhythms, and Transitions. Choose one and tap its ${spChip(list, "opens the album in Spotify")} button, then start its first song and tap ▶ together. Endless Wave Vol. 1 and Vol. 2 each hold two waves, so each wave is its own album.</p>
    ${groups.map(g => `<h3>${esc(g)}</h3>${list.filter(p => who(p) === g).map(row).join("")}`).join("")}`, loveFoot(), "albums");
}
// Keyboard order (v11.0.61): a sheet takes the focus while open (the page behind it is inert, so Tab stays inside), starts on its
// first control, and gives the focus back to what opened it when it closes.
let sheetFrom = null;
function trapFocus(on){
  if (on){ if (!sheetFrom && $("app").contains(document.activeElement)) sheetFrom = document.activeElement; $("app").inert = true;
    const first = $("sheetBody").querySelector("button, input, a[href], select") || $("sheetClose"); try { first.focus({preventScroll:true}); } catch(e){} return; }
  $("app").inert = false; const f = sheetFrom; sheetFrom = null; if (f && f.isConnected && !f.hidden) try { f.focus({preventScroll:true}); } catch(e){}
}
function closeSheet(){ $("sheet").hidden = true; trapFocus(false); }
function plansSheet(){
  const list = Object.values(PLANS).filter(p => !p.album && !p.season), cur = S.plan[S.mode];
  const xmas = Object.values(PLANS).filter(p => p.season && planShown(p));      // first of all the playlists, in every mode
  const row = p => `<div class="song${p.id === cur ? " on" : ""}"><button class="srow" data-plan="${esc(p.id)}"><b>${esc(p.name)}</b>
    <span>${p.songs.length} songs · ${Math.round(p.total/60)} min${p.shape ? " · " + p.shape : ""}${p.user ? " · from your phone" : ""}</span>
    ${planBar(p)}</button>${spA(p)}</div>`;
  const by = sh => list.filter(p => p.shape === sh).sort((a,b) => a.name.localeCompare(b.name));
  const dance = list.filter(p => !p.shape && !p.album).sort((a,b) => a.name.localeCompare(b.name));
  const none = S.mode === "dance" ? "No playlist (tap 1–5 to choose)" : "The clock (no playlist)";
  const order = S.mode === "massage" ? [["Massage playlists", by("massage")], ["Lovemaking playlists", by("lovemaking")], ["Dance playlists", dance]]
    : S.mode === "lovemaking" ? [["Lovemaking playlists", by("lovemaking")], ["Massage playlists", by("massage")], ["Dance playlists", dance]]
    : [["Dance playlists", dance], ["Lovemaking playlists", by("lovemaking")], ["Massage playlists", by("massage")]];
  order.unshift(["Christmas 🎄", xmas]);
  openSheet(`<h2>Choose a playlist</h2><p class="d">Choose one and tap its ${spChip(order.flatMap(([, ps]) => ps), "opens it in Spotify")} button, then start its first song and tap ▶ together. A massage playlist opens Massage, and a lovemaking playlist turns lovemaking mode on.</p>
    <button class="row${!cur ? " on" : ""}" data-plan=""><b>${none}</b></button>
    ${order.map(([h, ps]) => ps.length ? `<h3>${h}</h3>${ps.map(row).join("")}` : "").join("")}
    <h3>From your phone</h3><label class="row file"><b>Load a .wave.txt…</b><span>It stays on this phone until you remove it</span>
    <input type="file" id="fileIn" accept=".txt,text/plain" multiple hidden></label>`, loveFoot(), "plans");
}
function songsSheet(){
  const p = curPlan(); if (!p) return;
  const i0 = songAt(p, Math.min(clockTime(), p.total - 0.01));
  const bar = s => `<span class="segbar">${s.segments.map(([st,k], j) => { const en = j+1 < s.segments.length ? s.segments[j+1][0] : s.duration;
    return `<i style="flex:${en - st};background:${css(BY[k].colour)}"></i>`; }).join("")}</span>`;
  const l = spotifyLink(p);
  openSheet(`<h2>${esc(p.name)}</h2>${l ? `<a class="btn spbig" href="${esc(l.url)}" target="_blank" rel="noopener">Open in Spotify ↗</a>
    <p class="d">${l.what === "the album" ? (l.start > 1 ? `Opens the album: start it at track ${l.start}, ${esc(p.songs[0].title)}.` : "Opens the album: start it at its first track.") : l.what === "its playlist" ? "Opens it in Spotify: start it at the first song." : "Opens the first song."} Then tap ▶ here as the music starts.</p>` : ""}
    <p class="d">Tap a song when it starts playing, to put the wave there. Its <a class="spinl"${p.songs.some(s => s.url) ? ` href="${esc(p.songs.find(s => s.url).url)}" target="_blank" rel="noopener"` : ""}>↗ opens the song in Spotify</a> button plays just that song.</p>
    ${p.songs.map((s, i) => `<div class="song${i === i0 ? " on" : ""}"><button class="srow" data-song="${i}"><b>${i+1}. ${esc(s.title)}</b>
      <span>${esc(s.artist)} · ${fmtClock(s.duration)} · ${esc(s.segments.map(([t,k]) => (t ? fmtClock(t) + " " : "") + BY[k].name).join(", "))}</span>${bar(s)}
      ${s.why ? `<em>${esc(s.why)}</em>` : ""}</button>${s.url ? `<a class="sp" href="${esc(s.url)}" target="_blank" rel="noopener">↗</a>` : ""}</div>`).join("")}
    <button class="btn" id="copyUris">Copy every Spotify URI (for a new playlist)</button>`);
}
function menuSheet(){
  openSheet(`<h2>Settings</h2>
    <button class="row" id="mBreath"><b>Breath cue: ${S.breath[S.mode] ? "on" : "off"}</b><span>In ${S.mode === "dance" ? "the dance" : S.mode}: the wheel and the centre breathe together: in 4 s, hold 2, out 6, hold 2</span></button>
    <div class="row"><b>${S.mode === "dance" ? "Free wave length" : "Session length without a playlist"}</b><span class="seg">${(S.mode === "dance" ? [30,45,50,60,75] : [20,30,45,60]).map(m => `<button data-min="${m}" class="${(S.mode === "dance" ? S.freeMin : S.minutes) === m ? "on" : ""}">${m} min</button>`).join("")}</span></div>
    <button class="row" id="mFull"><b>Full screen</b><span>The buttons at the top hide; Back, or a swipe down from the top edge, or Esc leaves it (F with a keyboard)</span></button>
    <h3>How it works</h3>
    <p class="d">The phone can't hear Spotify, so the wave runs on a clock. Start a playlist's first song in Spotify and tap ▶ together; when Spotify moves to the next song early or late, tap ⏭ (or the song in the song list) to put the wave back with the music.</p>
    <p class="d">Albums holds whole waves from Gabrielle Roth's albums and Transitions: choose one and it runs like a playlist. The Lovemaking mode box at the foot of Albums and Playlists puts the egg, the sperm and the lovemaking panel on whatever playlist is playing; it is on by default for a lovemaking playlist.</p>
    <p class="d">Tap the wheel to make it smaller, so more of the text shows, and again to make it bigger. Without a playlist the dance is a free wave (30 minutes; change it above): ▶ starts it, 1–5 say the rhythm, and each band fills as you dance it.</p>
    <p class="d">▏◀ and ▶▏ under the wheel move between songs in the dance, and between steps or rhythms in massage and lovemaking (on a playlist, until the song changes). ⟲ starts again. 1–5 mark the rhythm from here; ⌫ removes the mark now; hold it to clear them all. With no playlist, ▏◀ and ▶▏ step the rhythm. The Spotify button opens the playlist or album in Spotify, or Roth's Endless Wave Vol. 1 (voice-over) when none is chosen. Marks are never kept: they last only while the app is open.</p>
    <p class="d">With a keyboard: Tab goes through the buttons in screen order, the wheel included (Enter or Space presses the focused one); 1–5, Backspace, 0 twice to clear marks, Space, ← →, B the breath cue, S Spotify, E the next mode.</p>
    <p class="credits">5Rhythms® is a registered trademark of 5Rhythms Global; this is an independent personal tool, not their teaching. Version ${APP_VERSION}${window.APP_BUILD ? ` (build ${window.APP_BUILD})` : ""}, numbered with the spec. The code and the spec are on <a href="https://github.com/M0JPI/5rhythms-wave" target="_blank" rel="noopener">GitHub ↗</a>.</p>
    <button class="btn" id="mWelcome">Show the welcome 🌈</button>
    <button class="btn" id="mReload">Reset the app ↻</button>`, "", "", true);
}
async function copy(text, ta){
  try { await navigator.clipboard.writeText(text); toast("Copied"); }
  catch(e){ if (ta){ ta.focus(); ta.select(); try { document.execCommand("copy"); toast("Copied"); return; } catch(e2){} } toast("Select the text and copy it"); }
}

// ------------------------------------------------------------------ layout and events
function layout(){
  const st = $("stage"), W = st.clientWidth, H = st.clientHeight, dpr = dprNow();
  const cv = $("cv"), cw = Math.round(W*dpr), ch = Math.round(H*dpr);
  if (cv.width !== cw) cv.width = cw; if (cv.height !== ch) cv.height = ch;   // setting a canvas's size clears it
  // the smallest size keeps the wheel big and crops its outer bands: across the full width in portrait (top and
  // bottom cut off), down the full height side by side (left and right cut off)
  const crop = S.wheel === 2, land = document.body.classList.contains("land");
  const R = crop ? Math.max(60, land ? H/2/0.95 : W/2/1.10) : Math.max(80, Math.min(W/2/1.26, H/2/1.24));
  const changed = !G.R || Math.abs(G.R - R) > 0.5 || G.dpr !== dpr;
  G = Object.assign(G, {W, H, dpr, cx:W/2, cy:H/2, ctx:cv.getContext("2d")});
  if (changed){ G.R = R; G.wheel = {lit:buildWheel("lit"), dim:buildWheel("dim")}; G.egg = buildEgg(); P.ready = false; }
  if (Z) Z = makeZoom(Z.i);
  buildMap(true);
}
function dprNow(){ return Math.min(3, window.devicePixelRatio || 1); }
function stripHalf(R){           // how far "Childhood" (Staccato) and "Death" (Stillness) reach across from the centre, plus a margin
  const ctx = stripHalf.ctx || (stripHalf.ctx = document.createElement("canvas").getContext("2d"));
  const [f0, f1] = RINGS.season, r = R*(f0 + f1)/2, px = R*0.056; ctx.font = `${px}px ${SANS}`;
  const reach = rh => { const mid = KEYS.indexOf(rh.key)*72, w = ctx.measureText(rh.season).width;
    const span = w*Math.min(1, rad(72*0.80)*r/Math.max(1, w), R*(f1 - f0)*0.80/(px*0.95))/r*180/Math.PI;
    let m = 0; for (let a = mid - span/2; a <= mid + span/2 + 1e-6; a += span/20) m = Math.max(m, Math.abs(Math.sin(rad(a))));
    return r*m + px*0.6; };
  return Math.max(reach(BY.staccato), reach(BY.stillness)) + R*0.03;
}
function sizeStage(){
  const land = innerWidth > innerHeight*1.05 && innerWidth >= 560;
  document.body.classList.toggle("land", land);
  const st = $("stage");
  if (land){ const mw = $("main").clientWidth;
    // the smallest wheel side by side: a narrow strip, its edges just outside "Childhood" (Staccato) and "Death" (Stillness)
    st.style.width = Math.round(S.wheel === 2 ? Math.min(mw*0.5, 2*stripHalf($("main").clientHeight/2/0.95)) : (S.wheel === 0 ? Math.min(mw*0.62, $("main").clientHeight) : mw*[0.5, 0.41][S.wheel])) + "px";
    st.style.height = ""; return; }
  st.style.width = "100%";
  const fixed = ["hdr","mapwrap","rbtns","transport","foot"].reduce((s,id) => s + $(id).offsetHeight, 0);
  const W = st.clientWidth, avail = $("app").clientHeight - fixed;
  // the biggest wheel: as large as the screen allows, its limit the width or the height; the others keep room below
  const big = S.wheel === 0 ? Math.min(W, avail) : Math.min(W*0.98, avail - Math.min(200, avail*0.3));
  st.style.height = Math.round(clamp(big*[1, 0.72, 0.5][S.wheel], 150, W*1.05)) + "px";
}
function applyFs(){
  const real = !!document.fullscreenElement;
  const on = real || S.focus;
  if (on && S.wheelWas == null){ S.wheelWas = S.wheel; S.wheel = 0; }          // full screen: the large wheel
  else if (!on && S.wheelWas != null){ S.wheel = S.wheelWas; S.wheelWas = null; }   // and back to the size chosen before
  document.body.classList.toggle("fs", on); $("fsExit").hidden = !S.focus || real;
  sizeStage(); layout(); refreshUI("panel");
}
function goFull(){
  const el = document.documentElement;
  const fail = () => { S.focus = true; applyFs(); toast("Full screen isn't allowed here: the top buttons are hidden instead"); };
  try { const pr = el.requestFullscreen ? el.requestFullscreen({navigationUI:"hide"}) : null; if (pr && pr.catch) pr.catch(fail); else if (!pr) fail(); }
  catch(e){ fail(); }
}
document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement) S.focus = false; applyFs(); });
let rz = 0;
function onResize(){ clearTimeout(rz); rz = setTimeout(() => { sizeStage(); layout(); refreshUI("panel"); }, 150); }
// Zoomed in on the sensations of the rhythm now showing: when something moves the wave to another rhythm (a step
// back or on, the next song, a song chosen in the list, start again, or a mark 1–5), the zoom moves to the new
// rhythm's sensations with it. A zoom on some other rhythm stays where it is.
const follow = fn => (...a) => { const was = Z && Z.i === KEYS.indexOf(currentKey()[0]); const r = fn(...a);
  if (was){ const i = KEYS.indexOf(currentKey()[0]); if (i >= 0 && i !== Z.i) Z = makeZoom(i); } return r; };
mark = follow(mark); startSong = follow(startSong);
function init(){
  // an address from the install shortcuts (v11.0.62): ?mode=dance or massage, ?open=albums or plans; then tidied away
  const q = new URLSearchParams(location.search), qMode = q.get("mode"), qOpen = q.get("open");
  if (location.search) try { history.replaceState(null, "", location.pathname); } catch(e){}
  loadPlans();
  for (const m of ["massage","lovemaking"]) startOver(m);       // a session left paused begins again at step 1
  for (const id of Object.values(S.plan)) if (id && !PLANS[id]) for (const m of MODES) if (S.plan[m] === id) S.plan[m] = null;
  dropHidden();
  const rb = $("rbtns");
  // the selected button's colour, darkened only as far as the white name on it needs to read at 4.5:1 (v11.0.62:
  // Flowing a shade, Staccato a shade more; the others are already dark enough, and Chaos has dark words on its stripes)
  const lum = c => c.reduce((s, v, j) => { v /= 255; return s + [0.2126,0.7152,0.0722][j]*(v <= 0.03928 ? v/12.92 : Math.pow((v + 0.055)/1.055, 2.4)); }, 0);
  const onBg = c => { let s = 1; while (s > 0.5 && 1.05/(lum(c.map(v => v*s)) + 0.05) < 4.6) s -= 0.01; return c.map(v => Math.round(v*s)); };
  rb.innerHTML = RH.map((r, i) => `<button class="rb${r.key === "chaos" ? " chaos" : ""}" data-k="${r.key}" style="--c:${css(r.colour)};--o:${css(onBg(r.colour))};--l:${css(tint(r.colour,0.35))}">
    ${glyphSvg(r.key, r.key === "chaos" ? [176,232,64] : tint(r.colour, 0.85))}<span><small>${i+1}</small>${r.name}</span></button>`).join("");
  rb.addEventListener("click", e => { const b = e.target.closest(".rb"); if (b) mark(b.dataset.k); });
  for (const m of ["dance","massage"]) $("tab-" + m).addEventListener("click", () => setMode(m));
  $("albumsBtn").onclick = albumsSheet;
  $("plansBtn").onclick = plansSheet; $("menuBtn").onclick = menuSheet; $("songsBtn").onclick = () => { try { localStorage.setItem("5rw:songsUsed", "1"); } catch (e) {} $("songsBtn").classList.add("used"); songsSheet(); };
  try { if (localStorage.getItem("5rw:songsUsed")) $("songsBtn").classList.add("used"); } catch (e) {}
  $("play").onclick = () => play(); $("prev").onclick = follow(() => skip(-1)); $("next").onclick = follow(() => skip(1));
  $("panel").addEventListener("click", e => { const b = e.target.closest(".chips button[data-step]"); if (b && !b.disabled && S.mode === "massage") follow(gotoStep)(+b.dataset.step); });
  $("stage").addEventListener("click", stageTap);
  $("fsExit").onclick = () => { S.focus = false; if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); applyFs(); };
  $("restart").onclick = follow(restart); $("zero").onclick = openSpotify;
  { let hold = 0, held = false; const u = $("undo");        // ⌫ removes the mark now; held, it clears them all
    u.addEventListener("pointerdown", () => { held = false; clearTimeout(hold); hold = setTimeout(() => { held = true; try { navigator.vibrate?.(25); } catch(e){} clearNow(); }, 600); });
    for (const ev of ["pointerup", "pointerleave", "pointercancel"]) u.addEventListener(ev, () => clearTimeout(hold));
    u.addEventListener("contextmenu", e => e.preventDefault());
    u.onclick = () => { if (held){ held = false; return; } unmark(); }; } $("songNext").onclick = follow(() => jumpSong(1));
  $("sheet").addEventListener("click", e => {
    if (e.target.id === "sheet" || e.target.id === "sheetClose") return closeSheet();
    const pl = e.target.closest("[data-plan]"); if (pl) return choosePlan(pl.dataset.plan);
    const sg = e.target.closest("[data-song]"); if (sg){ startSong(+sg.dataset.song); closeSheet(); toast(`The wave is at song ${+sg.dataset.song + 1}`); return; }
    const mn = e.target.closest("[data-min]"); if (mn){ if (S.mode === "dance") S.freeMin = +mn.dataset.min; else S.minutes = +mn.dataset.min; save(); menuSheet(); buildMap(true); refreshUI(true); return; }
    const id = e.target.closest("button")?.id;
    if (id === "mBreath"){ S.breath[S.mode] = !S.breath[S.mode]; save(); menuSheet(); }
    else if (id === "mFull"){ closeSheet(); goFull(); }
    else if (id === "welcomeGo") closeSheet();
    else if (id === "welcomeXmas") christmasButton();
    else if (id === "mWelcome") welcomeSheet();
    else if (id === "mReload") resetApp();
    else if (id === "copyUris"){ const p = curPlan(); copy(p.songs.map(s => s.uri).filter(Boolean).join("\n")); }
  });
  $("sheet").addEventListener("change", async e => {
    if (e.target.id === "loveChk"){ setMode(e.target.checked ? "lovemaking" : "dance"); if (sheetKind === "albums") albumsSheet(); else plansSheet(); return; }
    if (e.target.id !== "fileIn") return;
    let last = null;
    for (const f of e.target.files){ const text = await f.text(), id = "user:" + f.name.replace(/\.wave\.txt$|\.txt$/i, ""), p = parsePlan(text, id);
      if (!p){ toast(`${f.name}: no songs with a duration and segments`); continue; }
      p.user = true; PLANS[id] = p; USER_PLANS[id] = text; last = id; }
    store.set("plans", USER_PLANS); if (last) choosePlan(last);
  });
  document.addEventListener("keydown", e => {
    if (!$("sheet").hidden){ if (e.key === "Escape") closeSheet(); return; }
    const k = e.key;
    if ((k === " " || k === "Enter") && e.target.closest?.("button, input, select, a[href], [role=button]")){          // a focused control keeps Space and Enter
      if (e.target.id === "stage"){ e.preventDefault(); wheelKey(); } return; }
    if (/^[1-5]$/.test(k)) mark(KEYS[+k - 1]);
    else if (k === "Backspace") unmark(); else if (k === "0") clearMarks(); else if (k === " "){ e.preventDefault(); play(); }
    else if (k === "ArrowRight") skip(1); else if (k === "ArrowLeft") skip(-1);
    else if (k === "b" || k === "B"){ S.breath[S.mode] = !S.breath[S.mode]; save(); toast(`Breath cue ${S.breath[S.mode] ? "on" : "off"}`); }
    else if (k === "s" || k === "S") openSpotify();
    else if (k === "e" || k === "E") setMode(MODES[(MODES.indexOf(S.mode) + 1) % 3]);
    else if (k === "f" || k === "F"){ if (document.fullscreenElement || S.focus){ S.focus = false; if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); applyFs(); } else goFull(); }
  });
  panelObs.observe($("panel"), {childList:true});
  window.addEventListener("pageshow", e => { if (e.persisted) checkLost(); });   // back from the back/forward cache
  // the canvases on screen (the wheel, the map, the panel's symbols): Chrome's context-loss events
  document.addEventListener("contextlost", needRebuild, true); document.addEventListener("contextrestored", needRebuild, true);
  // sizes: a ResizeObserver says when the app's or the wheel's area changes (rotation, a toolbar, the phone's text
  // size, the panel settling); the work waits for the next frame, so a burst of changes is laid out once
  const refit = () => { NEED.layout = true; if (veilFrames > 0) veilFrames = 3; };   // still settling after a return: wait for it
  if ("ResizeObserver" in window){ new ResizeObserver(refit).observe($("stage")); new ResizeObserver(() => {
    const was = document.body.classList.contains("land"); sizeStage(); refit();
    if (document.body.classList.contains("land") !== was) refreshUI("panel"); }).observe($("app")); }   // turned: the panel's layout changes
  else window.addEventListener("resize", onResize);
  // the pixel ratio (zoom, or the window moved to another screen) changes nothing's size in CSS pixels: watch it
  const watchDpr = () => { const mq = matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
    mq.addEventListener("change", () => { refit(); watchDpr(); }, {once:true}); };
  try { watchDpr(); } catch(e){}
  document.fonts?.ready?.then(() => { sizeStage(); needRebuild(); });     // the words on the wheel, in the right font
  sizeStage(); layout(); refreshUI("panel");
  setInterval(() => { save(); const t = T(), p = curPlan();
    if (t.running && p && S.mode === "dance" && clockTime() >= p.total) planEnded(p); }, 1000);
  requestAnimationFrame(frame);
  if (qMode && MODES.includes(qMode) && qMode !== S.mode) setMode(qMode);
  if (qOpen === "albums") albumsSheet(); else if (qOpen === "plans") plansSheet();
  else if (!store.get("welcomed", false) && !qMode) welcomeSheet();      // a shortcut means it is installed: no welcome
  // ask once, quietly, that Android keeps the app's storage (its settings and loaded plans) when space runs short
  if (!store.get("persistAsked", false)) try { store.set("persistAsked", true); navigator.storage?.persist?.().catch(() => {}); } catch(e){}
  checkVersion(); setInterval(checkVersion, 30*60*1000);
}
function welcomeSheet(){       // shown once, the first time the app opens on a phone
  store.set("welcomed", true);
  openSheet(`<h2>Welcome, Faerie 🌈🧚‍♂️</h2>
    <p>This is the 5Rhythms wave on a wheel: Flowing, Staccato, Chaos, Lyrical and Stillness, Gabrielle Roth's map from inertia to ecstasy, here for you to dance, touch and love by.</p>
    <h3>To begin</h3>
    <p class="d"><b>Albums ▾</b>: choose a whole wave, start its first song in Spotify and tap ▶ together. Or just tap ▶ in <b>Dance</b> for a free wave, and tap 1–5 as the rhythm changes in you.</p>
    <p class="d"><b>Massage</b> follows Roth's route of the hands. <b>Lovemaking mode</b>, at the foot of Albums and Playlists, lays the Rhythms of Lovemaking over any wave.</p>
    <p class="d">Tap the wheel to make it smaller or bigger. ☰ has the breath cue, the lengths and full screen.</p>
    <h3>Held with care</h3>
    <p class="d">Everything here is an invitation, never an instruction. Touch only with a clear yes, and every yes can change its mind. Nothing you do here is sent or shared; it stays on this device.</p>
    <button class="btn" id="welcomeGo">Let's dance 🕺💃</button>${(on => `<button class="btn" id="welcomeXmas" aria-label="${on ? "Put the Christmas Wave away" : "Show the Christmas Wave"}" title="${on ? "Put the Christmas Wave away" : "Show the Christmas Wave"}">🎄</button>`)(!isChristmas() && store.get("christmas", false))}<button class="btn" id="mReload">Reset the app ↻</button>`, "", "", true);
}
window.addEventListener("DOMContentLoaded", init);
