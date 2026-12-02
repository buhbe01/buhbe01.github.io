#!/usr/bin/env python3
"""Stage demo folders for the Pages repo.

  python3 build.py leads/<slug>.json [...]   -> site/<slug>/index.html + site/<slug>/site.json

The look lives once in site/app/ (site.css + site.js). Each demo is only the
shared stub page plus its data file, so pushing a new demo costs ~4 KB.
Validation here catches missing fields before anything goes live.
"""
import json, sys, pathlib, shutil

ROOT = pathlib.Path(__file__).parent
SITE = ROOT / "site"
TRADES = {"plumbing", "hvac", "landscaping", "handyman", "general", "electrical",
          "cleaning", "roofing", "painting", "auto", "pest", "moving", "remodeling"}
REQUIRED = ["slug", "trade", "business", "hero", "door", "services", "services_intro", "steps", "contact", "seo"]
REQ_BIZ = ["name", "phone", "phone_href"]


def stage(path):
    d = json.loads(pathlib.Path(path).read_text())
    problems = [f"missing {k}" for k in REQUIRED if k not in d]
    problems += [f"business.{k} missing" for k in REQ_BIZ if not d.get("business", {}).get(k)]
    if d.get("trade") not in TRADES:
        problems.append(f"unknown trade {d.get('trade')}")
    if len(d.get("services", [])) < 3:
        problems.append("need at least 3 services")
    if problems:
        raise SystemExit(f"{path}: " + "; ".join(problems))
    public = {k: v for k, v in d.items() if k != "source"}   # never publish lead-source notes
    out = SITE / d["slug"]
    out.mkdir(parents=True, exist_ok=True)
    shutil.copy(SITE / "stub.html", out / "index.html")
    (out / "site.json").write_text(json.dumps(public, ensure_ascii=False, separators=(",", ":")))
    print(f"staged {out}  (site.json {len((out / 'site.json').read_bytes())} bytes)")


if __name__ == "__main__":
    for p in sys.argv[1:]:
        stage(p)
