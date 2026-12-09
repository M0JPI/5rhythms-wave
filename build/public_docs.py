"""Makes docs/, the public copy of the 5Rhythms Wave spec, from its master copies (kept in John's Claude project).
Usage: python3 build/public_docs.py <folder holding 5Rhythms-app-spec.md and web-app/>
The public copy is the common core and the web app's two docs (K3, v11.3), copied as they are: from v11.3.1 they
hold no Windows text and no hidden markers, and the Windows app's own docs never come here. The build refuses either."""
import os, re, shutil, sys
SRC = sys.argv[1]; OUT = "docs"
DOCS = ["5Rhythms-app-spec.md", "web-app/5Rhythms-web-app-spec.md", "web-app/5Rhythms-ref-web-app.md"]
NOTE = ("> **Public copy.** The master copy of this spec is kept in John's Claude project; this copy is made by "
        "`build/public_docs.py` from the common core and the web app's docs.\n\n")

def public(text):
    t = text
    assert "<!--windows" not in t and "/windows-->" not in t, "a Windows marker: move that text to the Windows spec"
    t = re.sub(r"(?m)^[ \t]+$", "", t)
    t = re.sub(r"\n{3,}", "\n\n", t)
    return t

if os.path.isdir(OUT):
    shutil.rmtree(OUT)
os.makedirs(f"{OUT}/web-app")
sizes = []
for d in DOCS:
    t = public(open(os.path.join(SRC, d), encoding="utf-8").read())
    assert "Windows" not in t, (d, t[max(0, t.index("Windows") - 120):t.index("Windows") + 40])
    t = t.replace("\n\n", "\n\n" + NOTE, 1)
    open(os.path.join(OUT, d), "w", encoding="utf-8").write(t)
    sizes.append(f"{d} {len(t)}")
open(f"{OUT}/README.md", "w", encoding="utf-8").write(
    "# The 5Rhythms Wave spec\n\n"
    "- [`5Rhythms-app-spec.md`](5Rhythms-app-spec.md): the core: the working rules, planning a wave playlist, the plan file, the history.\n"
    "- [`web-app/5Rhythms-web-app-spec.md`](web-app/5Rhythms-web-app-spec.md): this web app: what it is and how it is changed.\n"
    "- [`web-app/5Rhythms-ref-web-app.md`](web-app/5Rhythms-ref-web-app.md): the web app in detail: the screen, modes, albums and playlists, installing, the build.\n\n"
    + NOTE.replace("> ", ""))
print("docs/ written:", "; ".join(sizes))
