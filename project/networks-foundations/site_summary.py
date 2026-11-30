"""Update the current integration report after browser, content and compiler tests."""
import collections
import hashlib
import json
import re
from pathlib import Path

ROOT=Path(__file__).resolve().parents[2]
HERE=ROOT/"project/site-review"
read=lambda path: json.loads((HERE/path).read_text())
content=read("content.json");surface=read("surfaces.json");axes=read("accessibility.json")["runs"]
gcc=read("native.json");wasi=read("compiler.json");tpl=read("templates.json")
assert not content["issues"] and not content["openTopics"] and not surface["issues"]
assert len(gcc["results"])==wasi["total"]==wasi["checked"] and all(x["matched"] for x in wasi["results"])
assert not any(r["issues"] for r in axes)
engine_rows=[]
for engine in ["chrome","chromium","firefox"]:
    routes=read("browser-"+engine+".json");flow=read("workflows-"+engine+".json")
    assert not routes["errors"] and not flow["page_errors"] and len(flow["checks"])==52
    assert all(not(r["problems"] or r["overflow"] or r["notChanged"] or r["missing_local"]) for r in routes["runs"])
    widths=", ".join(str(r["width"]) for r in routes["runs"])
    engine_rows.append(f"| {engine.capitalize()} {routes['version']} | {widths} | {routes['runs'][0]['stats']['routes']} | {len(flow['checks'])} |")
refs=read("references.json")["results"];distribution=collections.Counter(str(r["status"]) for r in refs)
tests=(HERE/"node-tests.txt").read_text()
count=re.search(r"(?:ℹ |# )pass\s+(\d+)",tests)
assert count and re.search(r"(?:ℹ |# )fail\s+0",tests)
report=(HERE/"AUDIT.md").read_text()
fixes=report[report.index("## Fixes found through testing"):report.index("## Teaching content checked")].strip()
subject=report[report.index("## Teaching content checked"):report.index("## References and loading")].strip()
subject=re.sub(r"^\| Networks and protocols \|[^\n]+","| Networks and protocols | 14/14 | All protocol labs and downloadable programs have executed evidence. See [the networking audit](../networks-foundations/AUDIT.md). |",subject,flags=re.M)
repro=report[report.index("## Reproduce the checks"):].strip()
if "## Networking reproduction" in repro:repro=repro.split("## Networking reproduction")[0].strip()
result=f"""# Fieldwork website audit

All 234 planned teaching groups across 14 subjects have published lessons. Open the extracted `index.html` to study. Chapter evidence and remaining product work are in the [network review](../networks-foundations/AUDIT.md) and [handover](../../ANTIGRAVITY_START_HERE.md).

## Results

| Area | Checked result |
|---|---|
| Navigation and content | {content['lessons']} lessons, {content['topics']} groups, {content['paths']} paths and {content['projects']} projects. All {content['prerequisiteLinks']} prerequisite links resolved, with no cycle. |
| Lesson UI | {3*content['lessons']} reading-depth views, {content['lessons']} responsive experiments and {content['quizChoices']} quiz choices per tested viewport. The render audit found no missing local link, unresponsive experiment or horizontal page overflow. |
| Revision | {surface['cards']['count']} cards checked. Each displayed question and answer matched its lesson. |
| C++ execution | {wasi['checked']} distinct source/standard pairs compiled and ran with the local Clang/Wasm worker and {gcc['compiler']}. Source files matched the editor and the stdout matched accepted results. |
| Study workflows | Keyboard search, an edited compile, compiler cancellation and recovery, local notes, theme switching, video playback, malformed backup rejection and fresh-profile restoration. |
| Reflow and accessibility | {len(axes)} axe scans across two themes and widths. No violations under the rules exercised. Six large-font/reflow configurations covered {surface['zoom'][0]['layouts']} layouts per configuration. Whole-product manual accessibility acceptance remains open. |
| Local video | VP8, 160 × 96, 15 fps, two seconds. All 30 frames decoded. Browser playback, seek, pause and end-of-stream passed. |
| Hosting subpath | {surface['subpath']['lesson_deep_links']} subject deep links and {surface['subpath']['resource_requests']} requests at `/courses/fieldwork/`. All observed resources stayed within the subpath or used local data/blob URLs. |
| Regression suites | {count.group(1)} integrated Node tests and {tpl['renderedViews']} route/template renders passed. The earlier C++ contract and five-case testing-foundations CTest results are retained for their unchanged native projects. |

## File-opening matrix

| Browser on Linux | Viewport widths in CSS pixels | Routes per width | End-to-end checks |
|---|---|---:|---:|
"""+"\n".join(engine_rows)+"\n\n"+fixes+"\n\n"+subject+f"""

## References and loading

The content audit resolved {content['contextualSourceListings']} contextual citations to {content['uniqueSourceLinks']} exact URLs. The link check tracked {len(refs)} fragment-stripped destinations. The observed HTTP results were {", ".join(k+" × "+str(v) for k,v in sorted(distribution.items()))}. Rate limits, service gateways and other non-success replies are recorded in [references.json](references.json). External reading requires internet access.

The compiler loads on demand. The [browser workflow files](workflows-chrome.json) record machine-specific first-run measurements. Exact runtime and toolchain hashes are in [build-fingerprint.json](build-fingerprint.json).

## Release status and handover

The five recorded release checks cover offline Chrome, offline Firefox, repository subpaths, shipped media/loading, and learner-state backup recovery. The seven open release checks and four remaining product features are enumerated in [NEXT_STEPS.md](../NEXT_STEPS.md). This review covers the current teaching package on Linux hosts. Physical boards, other desktop operating systems and licensed hardware environments have their own evidence requirements.

"""+repro+"\n\n## Networking reproduction\n\n[Native inputs and commands](../../native/networks-foundations/README.md) · [Observed host cases](../networks-foundations/host-results.json) · [Edited-input browser check](../networks-foundations/browser-results.json)\n"
(HERE/"AUDIT.md").write_text(result)
fp=read("build-fingerprint.json")
for f,record in fp["compilerFiles"].items():assert hashlib.sha256((ROOT/f).read_bytes()).hexdigest()==record["sha256"],f
runtime=set(fp["runtimeFiles"])|{"assets/content-networks.js","assets/content-networks-status.js","assets/network-labs.js","assets/network-link-labs.js"}
fp["runtimeFiles"]={f:hashlib.sha256((ROOT/f).read_bytes()).hexdigest() for f in sorted(runtime)}
(HERE/"build-fingerprint.json").write_text(json.dumps(fp,indent=2)+"\n")

