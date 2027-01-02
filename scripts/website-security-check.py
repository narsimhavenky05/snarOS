#!/usr/bin/env python3
"""Defensive static checks for snarOS Pages. Does not scan accounts or hosting."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
from hashlib import sha256
from base64 import b64encode
import re, sys, zipfile, json
from collections import Counter

ROOT = Path(__file__).resolve().parents[1]
errors = []
def fail(where, message):
    errors.append(f"{where}: {message}")

REQUIRED = {
    "default-src": "'none'", "script-src-attr": "'none'",
    "style-src": "'self'", "style-src-attr": "'none'",
    "img-src": "'self'", "font-src": "'self'", "connect-src": "'none'",
    "object-src": "'none'", "frame-src": "'none'", "worker-src": "'none'",
    "base-uri": "'none'", "form-action": "'none'", "manifest-src": "'self'",
    "upgrade-insecure-requests": "",
}
class Page(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=False)
        self.path=path; self.policies=[]; self.referrers=[]; self.inline_json=[]
        self.in_json=False; self.json_parts=[]; self.scripts=[]
        self.ids=[]; self.anchors=[]; self.refs=[]; self.section_ids=[]
    def handle_starttag(self, tag, attrs):
        a=dict(attrs); p=self.path.name
        if len(a)!=len(attrs): fail(p,"duplicate HTML attribute")
        if a.get("id"):
            self.ids.append(a["id"])
            if tag=="section": self.section_ids.append(a["id"])
        for key in ("aria-controls","aria-labelledby","aria-describedby","for"):
            self.refs.extend((a.get(key) or "").split())
        if tag=="a" and a.get("href"): self.anchors.append(a["href"])
        if any(k.startswith("on") for k in a): fail(p,"inline event handler")
        if "style" in a or tag=="style": fail(p,"inline style not allowed")
        if tag in {"base","iframe","frame","object","embed"}: fail(p,"disallowed element "+tag)
        if tag=="meta":
            http=(a.get("http-equiv") or "").lower()
            if http=="content-security-policy": self.policies.append(a.get("content") or "")
            if http=="refresh": fail(p,"meta refresh")
            if (a.get("name") or "").lower()=="referrer": self.referrers.append(a.get("content"))
        if tag=="script":
            src=a.get("src")
            if src:
                self.scripts.append(src)
                self.local_resource(src)
            elif a.get("type")=="application/ld+json":
                self.in_json=True; self.json_parts=[]
            else: fail(p,"inline executable script")
        if tag in {"img","audio","video","source"} and a.get("src"):
            self.local_resource(a["src"])
        if tag=="link" and (a.get("rel") or "").lower() in {"stylesheet","icon","preload","modulepreload"}:
            self.local_resource(a.get("href") or "")
        if "srcset" in a: fail(p,"unexpected srcset; audit required")
        if tag=="form" and a.get("action"): fail(p,"native form action")
        if tag=="a" and a.get("href"):
            url=urlsplit(a["href"])
            if url.scheme and url.scheme!="https" or url.netloc and not url.scheme: fail(p,"unapproved anchor scheme")
            if a.get("target")=="_blank" and not {"noopener","noreferrer"}<=set((a.get("rel") or "").split()): fail(p,"new window missing no-opener/referrer")
    def handle_startendtag(self,tag,attrs):
        self.handle_starttag(tag,attrs)
    def handle_data(self,data):
        if self.in_json: self.json_parts.append(data)
    def handle_endtag(self,tag):
        if tag=="script" and self.in_json:
            self.inline_json.append("".join(self.json_parts));self.in_json=False
    def local_resource(self, src):
        u=urlsplit(src)
        if u.scheme or u.netloc or not u.path: fail(self.path.name,"external or invalid resource")
        else:
            dest=(ROOT/unquote(u.path).lstrip("/")).resolve()
            if not dest.is_relative_to(ROOT) or not dest.is_file(): fail(self.path.name,"missing or escaping local resource "+u.path)
    def checks(self):
        name=self.path.name
        if len(self.policies)!=1: fail(name,"exactly one CSP required");return
        policy={}
        for directive in self.policies[0].split(";"):
            s=directive.strip().split(None,1)
            if not s: continue
            if s[0] in policy: fail(name,"duplicate CSP directive")
            policy[s[0]]=s[1] if len(s)>1 else ""
        for k,v in REQUIRED.items():
            if policy.get(k)!=v: fail(name,"CSP directive missing or changed: "+k)
        expected={"'self'"}|{"'sha256-"+b64encode(sha256(x.encode()).digest()).decode()+"'" for x in self.inline_json}
        if set(policy.get("script-src","").split())!=expected: fail(name,"script CSP/hash mismatch")
        if self.referrers!=["no-referrer"]: fail(name,"no-referrer policy missing")
        expected_src={"index.html":{"data.js","app.js","handbook.js"},"donate.html":{"donate.js"},"future-desktop.html":{"future-model.js","future-apps.js","future-desktop.js"}}[name] | {"site-menu.js"}
        if Counter(urlsplit(x).path for x in self.scripts)!=Counter(expected_src): fail(name,"unexpected runtime script list")
        if self.path.read_text().lower().find("content-security-policy")>self.path.read_text().lower().find("<script"): fail(name,"CSP must precede scripts")

pages={}
for name in ("index.html","donate.html","future-desktop.html"):
    p=Page(ROOT/name);p.feed((ROOT/name).read_text(encoding="utf-8"));p.close();p.checks()
    pages[name]=p
    for identifier,count in Counter(p.ids).items():
        if count>1: fail(name,"duplicate ID "+identifier)
    for identifier in sorted(set(p.refs)-set(p.ids)):
        fail(name,"missing ARIA/label target "+identifier)
for name,p in pages.items():
    for href in p.anchors:
        u=urlsplit(href)
        if u.scheme or u.netloc: continue
        target=(ROOT/unquote(u.path).lstrip("/")).resolve() if u.path else p.path
        if not target.is_relative_to(ROOT) or not target.is_file():
            fail(name,"missing/escaping local link "+href)
        elif u.fragment and target.name in pages and unquote(u.fragment) not in pages[target.name].ids:
            fail(name,"missing local fragment "+href)
# The roadmap and handbook must describe the same verified source checkpoint.
try:
    raw=(ROOT/"data.js").read_text(encoding="utf-8")
    snapshot=json.loads(raw[raw.index("{"):raw.rindex("}")+1])
    phases=snapshot["phases"]; meta=snapshot["projectMeta"]
    ids=[x["id"] for x in phases]
    if ids!=list(range(1,len(ids)+1)) or not ids or meta["latestPhase"]!=ids[-1]:
        fail("data.js","phase IDs/latest checkpoint are inconsistent")
    chapters={x for x in pages["index.html"].section_ids if x.startswith("implementation-phase-")}
    expected_chapters={f"implementation-phase-{i}" for i in ids}
    if chapters!=expected_chapters:
        fail("index.html","roadmap and implementation chapters differ")
    links=set(pages["index.html"].anchors)
    if not {"#"+x for x in expected_chapters}<=links:
        fail("index.html","one or more implementation chapter links missing")
    html=(ROOT/"index.html").read_text(encoding="utf-8")
    active=sum(x["status"]=="complete" for x in phases)
    for tag,value in [("metricPhases",len(ids)),("metricComplete",active),("metricActive",meta["latestPhase"]),("progressPct",len(ids))]:
        if not re.search(r'id="'+tag+r'"[^>]*>\s*'+str(value)+r'\s*</',html):
            fail("index.html","stale fallback metric "+tag)
    if meta["repository"]+"/commit/"+meta["revision"] not in links or meta["ci"] not in links:
        fail("index.html","latest source/CI evidence absent")
except (ValueError,KeyError,TypeError,IndexError) as exc:
    fail("data.js","invalid snapshot data: "+str(exc))

for name in ("site-menu.js","app.js","donate.js","handbook.js","future-model.js","future-apps.js","future-desktop.js"):
    t=(ROOT/name).read_text()
    if re.search(r"\b(?:innerHTML|outerHTML|insertAdjacentHTML|eval)\s*[=(]|document\.write\s*\(",t): fail(name,"unsafe HTML or code evaluation sink")
for name in ("styles.css","handbook.css","donate.css","future-desktop.css"):
    if re.search(r"@import\b|url\(\s*['\"]?(?:https?:|//)",(ROOT/name).read_text(),re.I): fail(name,"unexpected external CSS dependency")

PATTERNS={
    "private key": rb"-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----",
    "GitHub token": rb"\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})\b",
    "AWS access key": rb"\b(?:AKIA|ASIA)[A-Z0-9]{16}\b",
    "Stripe secret": rb"\bsk_(?:live|test)_[A-Za-z0-9]{15,}\b",
    "Slack token": rb"\bxox[baprs]-[A-Za-z0-9-]{18,}\b",
    "Google API key": rb"\bAIza[A-Za-z0-9_-]{35}\b",
}
def scan(where, content):
    for label, pat in PATTERNS.items():
        if re.search(pat,content): fail(where,"possible "+label+"; inspect privately and rotate if genuine")
for path in ROOT.iterdir():
    if path.is_file() and path.suffix.lower() in {".html",".js",".css",".txt",".md",".xml",".svg",""}:
        scan(path.name,path.read_bytes())
archive=ROOT/"snarOS-source.zip"
if archive.exists():
    with zipfile.ZipFile(archive) as z:
        if sum(i.file_size for i in z.infolist())>10_000_000: fail(archive.name,"archive exceeds inspection limit")
        else:
            for i in z.infolist():
                if not i.is_dir(): scan(archive.name+":"+i.filename,z.read(i))
if errors:
    print("\n".join(errors),file=sys.stderr);sys.exit(1)
print("PASS: static CSP, resource/link policy, DOM sink checks, credential patterns, anchors, ARIA targets and phase consistency")
print("Scope: current public files and historical ZIP; not Git history, HTTP headers, account controls or a penetration-test guarantee.")
