(function () {
  const C = window.STUDIO_COVERAGE;
  const accepted = {
    "ISP-04": [true, true, true, true],
    "AI-01": [true, true, true, true],
    "AI-18": [true, true, true, true],
    "AI-19": [true, true, true, true],
    "CPP-04": [true, true, true, true],
    "CPP-05": [true, true, true, true],
    "CPP-06": [true, true, true, true],
    "CPP-09": [true, true, true, true],
    "CPP-12": [true, true, true, true],
    "CPP-13": [true, true, true, true],
  };
  // Reviewed against project/cpp-acceptance.json and CPP_ACCEPTANCE.md.
  accepted["CPP-01"] = [true, true, true, true];
  accepted["CPP-02"] = [true, true, true, true];
  accepted["CPP-03"] = [true, true, true, true];
  accepted["CPP-07"] = [true, true, true, true];
  accepted["CPP-08"] = [true, true, true, true];
  accepted["CPP-10"] = [true, true, true, true];
  accepted["CPP-11"] = [true, true, true, true];
  accepted["CPP-14"] = [true, true, true, true];
  accepted["CPP-15"] = [true, true, true, true];
  accepted["CPP-16"] = [true, true, true, true];
  accepted["CPP-17"] = [true, true, true, true];
  accepted["CPP-18"] = [true, true, true, true];
  accepted["CPP-19"] = [true, true, true, true];
  accepted["CPP-20"] = [true, true, true, true];
  accepted["CPP-21"] = [true, true, true, true];
  accepted["CPP-22"] = [true, true, true, true];
  accepted["CPP-23"] = [true, true, true, true];
  accepted["CPP-24"] = [true, true, true, true];
  accepted["CPP-25"] = [true, true, true, true];
  accepted["CPP-26"] = [true, true, true, true];
  accepted["CPP-27"] = [true, true, true, true];
  accepted["CPP-28"] = [true, true, true, true];
  accepted["CPP-29"] = [true, true, true, true];
  accepted["CPP-30"] = [true, true, true, true];
  accepted["DSA-01"] = [true, true, true, true];
  accepted["DSA-02"] = [true, true, true, true];
  accepted["DSA-03"] = [true, true, true, true];
  accepted["DSA-04"] = [true, true, true, true];
  for (const row of [...window.STUDIO_AI_REVIEW || [], ...window.STUDIO_CV_REVIEW || [], ...window.STUDIO_MATH_REVIEW || [], ...window.STUDIO_CAMERA_REVIEW || [], ...window.STUDIO_DESIGN_REVIEW || [], ...window.STUDIO_LINUX_REVIEW || [], ...window.STUDIO_PLATFORM_REVIEW || [], ...window.STUDIO_TOOLS_REVIEW || [], ...window.STUDIO_GPU_REVIEW || [], ...window.STUDIO_VIDEO_REVIEW || [], ...window.STUDIO_TESTING_REVIEW || [], ...window.STUDIO_NETWORK_REVIEW || []]) accepted[row.id] = row.gates;
  const features = [
    [
      "Subject → topic → lesson navigation",
      "Hierarchy, breadcrumbs and same-subject next steps.",
    ],
    [
      "Search across the curriculum",
      "Available lessons and planned topic scope are differentiated.",
    ],
    [
      "Short-to-deep explanations",
      "Quick recall, understanding and deeper detail share one lesson.",
    ],
    [
      "Theme and reading controls",
      "Light/dark/system and adjustable reading size.",
    ],
    [
      "Local notes and source edits",
      "Validated storage with graceful storage-failure handling.",
    ],
    [
      "Export and import",
      "Schema-checked backup restores learner notes and progress.",
    ],
    [
      "Real C++ compilation",
      "Packaged Clang executes edited C++17/C++20 source.",
    ],
    [
      "Input and diagnostics",
      "Standard input, real compiler diagnostics and bounded output.",
    ],
    [
      "Stop and timeouts",
      "Worker termination, compile/run limits and recovery.",
    ],
    [
      "Download and reset code",
      "Runnable sources can be exported; examples can be restored.",
    ],
    [
      "Interactive teaching models",
      "Assumptions and distinction from compiled output are visible.",
    ],
    [
      "Revision and self-checks",
      "Answers have explanations; self-ratings are not mastery claims.",
    ],
    [
      "Lesson orientation",
      "Prerequisites, section links and subject outline are visible.",
    ],
    [
      "Keyboard navigation",
      "Search, skip link, visible focus and mobile menu dismissal.",
    ],
    [
      "Responsive reading",
      "Code/tables contain overflow; navigation works on narrow screens.",
    ],
    [
      "Auditable build progress",
      "Counts derive from a versioned checklist; no placeholder credit.",
    ],
    [
      "Complete native project profiles",
      "All agreed board/GPU projects still require authoring.",
    ],
    [
      "Complete explanatory media",
      "The full visual/video/replay set and transcripts remain to be authored.",
    ],
    [
      "Glossary and bookmarks",
      "Cross-subject terminology and durable bookmarks remain planned.",
    ],
    [
      "Full prerequisite connections",
      "The complete curriculum still needs linked prerequisite review.",
    ],
  ].map(([title, evidence], i) => ({
    id: "F" + String(i + 1).padStart(2, "0"),
    title,
    evidence,
    done: i < 16,
  }));
  const releaseEvidence = {
    "R03": "The extracted file opened offline in Google Chrome for Testing on Linux. All published routes and the study, compiler, media and recovery checks passed. See project/site-review/browser-chrome.json and workflows-chrome.json.",
    "R04": "The extracted file opened offline in Firefox on Linux. All published routes, input changes, video playback, the real compiler and backup restore passed. See project/site-review/browser-firefox.json and workflows-firefox.json.",
    "R05": "A loopback server mounted the site at /courses/fieldwork/. All observed site requests stayed below the prefix. Refreshed lesson links, the compiler, the guide and the video passed. See project/site-review/surfaces.json.",
    "R08": "Cold home and first-compile timings, deferred compiler payload, local image decoding and full delivery of the bundled video are recorded in project/site-review/AUDIT.md. This review covers the media currently shipped.",
    "R10": "Fresh-profile import restored the full exported study record, edits, cards and settings. Tests covered legacy backups over two MiB, malformed input and storage-write failure. See project/site-review/workflows-chrome.json and project/testing-closure/browser-results.json."
  };
  const release = [
    "Full curriculum scope audit",
    "Complete source and code audit",
    "Offline file-opening on desktop Chrome",
    "Offline file-opening in a second browser",
    "Static-host repository-subpath check",
    "Full keyboard and accessibility pass",
    "Complete responsive and zoom matrix",
    "Media and loading performance review",
    "Third-party attribution and source license audit",
    "Backup migration and recovery check",
    "End-to-end project evidence review",
    "Final archive and setup acceptance",
  ].map((title, i) => {
    const id = "R" + String(i + 1).padStart(2, "0");
    return { id, title, evidence: releaseEvidence[id] || "Pending whole-product acceptance.", done: Boolean(releaseEvidence[id]) };
  });
  for (const g of C) if (accepted[g.id]?.every(Boolean)) g.status = "Checked";
  window.STUDIO_PROGRESS = {
    baseline: "1",
    accepted,
    features,
    release,
    focus:
      "All fourteen subjects have completed their planned teaching groups. Continue with native project profiles in ANTIGRAVITY_START_HERE.md. Host/teaching evidence is separate from device and release validation. Internal metadata only; never render build counters in study pages.",
    gates(id) {
      return accepted[id] || [false, false, false, false];
    },
    summary() {
      const content = {
        done: C.reduce(
          (n, g) => n + this.gates(g.id).filter(Boolean).length,
          0,
        ),
        total: C.length * 4,
      };
      const feature = {
        done: features.filter((x) => x.done).length,
        total: features.length,
      };
      const final = {
        done: release.filter((x) => x.done).length,
        total: release.length,
      };
      const total = content.total + feature.total + final.total,
        done = content.done + feature.done + final.done;
      return {
        accepted: done,
        total,
        percent: ((100 * done) / total).toFixed(1),
        content,
        features: feature,
        release: final,
        checkedGroups: C.filter((g) => this.gates(g.id).every(Boolean)).length,
      };
    },
  };
})();
