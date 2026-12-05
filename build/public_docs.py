"""Makes docs/, the public copy of the 5Rhythms Wave spec, from its master copies (kept in John's Claude project).
Usage: python3 build/public_docs.py <folder holding 5Rhythms-app-spec.md and ref/>
Leaves out John's to-do, the Windows-only detector procedures and the detector reference doc."""
import os, re, sys
SRC = sys.argv[1]; OUT = "docs"
DROP_SECTIONS = ["Your to-do", "Procedure: split Test logs", "Procedure: detector analysis", "Procedure: check a Test run",
                 "Procedure: what to collect next", "Procedure: tag the library"]
REFS = ["5Rhythms-ref-app.md", "5Rhythms-ref-code.md", "5Rhythms-ref-phone.md"]
NOTE = ("> **Public copy.** The master copy of this spec is kept in John's Claude project; this copy is made by "
        "`build/public_docs.py` and leaves out John's to-do, the Windows app's detector procedures and "
        "`ref/5Rhythms-ref-detector.md`.\n\n")
def drop(text, title):
    m = re.search(r"(?m)^## " + re.escape(title) + r"[^\n]*\n", text); assert m, title
    nxt = re.search(r"(?m)^#{1,2} ", text[m.end():])
    return text[:m.start()] + (text[m.end() + nxt.start():] if nxt else "")
core = open(os.path.join(SRC, "5Rhythms-app-spec.md"), encoding="utf-8").read()
for t in DROP_SECTIONS: core = drop(core, t)
core = core.replace("\n\n", "\n\n" + NOTE, 1)
os.makedirs(f"{OUT}/ref", exist_ok=True)
open(f"{OUT}/5Rhythms-app-spec.md", "w", encoding="utf-8").write(core)
for r in REFS:
    t = open(os.path.join(SRC, "ref", r), encoding="utf-8").read().replace("\n\n", "\n\n" + NOTE, 1)
    open(f"{OUT}/ref/{r}", "w", encoding="utf-8").write(t)
open(f"{OUT}/README.md", "w", encoding="utf-8").write(
    "# The 5Rhythms Wave spec\n\nOne spec for both apps: the Windows app, which listens to Spotify, and this phone app.\n\n"
    "- [`5Rhythms-app-spec.md`](5Rhythms-app-spec.md): the core: what the apps do, the rules and the procedures.\n"
    "- [`ref/5Rhythms-ref-phone.md`](ref/5Rhythms-ref-phone.md): the phone app.\n"
    "- [`ref/5Rhythms-ref-app.md`](ref/5Rhythms-ref-app.md): the Windows app's behaviour and files, and the plan file both apps use.\n"
    "- [`ref/5Rhythms-ref-code.md`](ref/5Rhythms-ref-code.md): the Windows app's old logs, splitting and code.\n\n" + NOTE.replace("> ", ""))
print("docs/ written:", len(core), "chars in the core;", ", ".join(REFS))
