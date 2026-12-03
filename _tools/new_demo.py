#!/usr/bin/env python3
"""Turn a lead JSON into a publish-ready demo folder in this repo.

  python3 _tools/new_demo.py /tmp/leads/<slug>.json [more.json ...]   (run from the repo root)

Writes <slug>/index.html (a copy of _tools/stub.html) and <slug>/site.json.
The lead's private "source" block (email, notes) is stripped: this repo is public.
Refuses to overwrite an existing demo folder unless --replace is passed.
Schema reference: small-jobs-rockaway/site.json.
"""
import json, sys, pathlib, shutil

REPO = pathlib.Path(__file__).resolve().parent.parent
TRADES = {"plumbing", "hvac", "landscaping", "handyman", "general", "electrical", "cleaning",
          "roofing", "painting", "auto", "pest", "moving", "remodeling"}
REQUIRED = ["slug", "trade", "business", "hero", "door", "services", "services_intro", "steps", "contact", "seo"]
REQ_BIZ = ["name", "phone", "phone_href"]


def stage(path, replace=False):
    d = json.loads(pathlib.Path(path).read_text())
    problems = [f"missing {k}" for k in REQUIRED if k not in d]
    problems += [f"business.{k} missing" for k in REQ_BIZ if not d.get("business", {}).get(k)]
    if d.get("trade") not in TRADES:
        problems.append(f"unknown trade {d.get('trade')!r} (use one of {sorted(TRADES)})")
    if len(d.get("services", [])) < 3:
        problems.append("need at least 3 services")
    slug = d.get("slug", "")
    if not slug or not all(c.isalnum() or c == "-" for c in slug) or slug.startswith(("_", ".", "app")):
        problems.append(f"bad slug {slug!r}")
    out = REPO / slug
    if out.exists() and not replace:
        problems.append(f"{slug}/ already exists (pass --replace to update it)")
    if problems:
        raise SystemExit(f"{path}: " + "; ".join(problems))
    public = {k: v for k, v in d.items() if k != "source"}
    out.mkdir(parents=True, exist_ok=True)
    shutil.copy(REPO / "_tools" / "stub.html", out / "index.html")
    (out / "site.json").write_text(json.dumps(public, ensure_ascii=False, separators=(",", ":")))
    print(f"ok {slug}/  -> https://buhbe01.github.io/{slug}/")


if __name__ == "__main__":
    args = sys.argv[1:]
    replace = "--replace" in args
    for p in [a for a in args if a != "--replace"]:
        stage(p, replace)
