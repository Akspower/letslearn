(function () {
  "use strict";
  const D = window.STUDIO_DATA,
    E = window.StudioEngine,
    C = window.STUDIO_COVERAGE,
    S = window.STUDIO_SUBJECTS;
  let openSubject = "";
  const traceState = {};
  const $ = (s, r = document) => r.querySelector(s),
    $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const clean = (s) =>
    s
      .replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  let state = {
    schema: 1,
    theme: "system",
    font: 17,
    read: {},
    notes: {},
    cards: {},
    editors: {},
    editorFiles: {},
    standards: {},
    last: "ownership",
    level: "understand",
  };
  function restoreStudyData(x) {
    const restored = { ...state, read: {}, notes: {}, cards: {}, editors: {}, editorFiles: {}, standards: {} };
    if (["light", "dark", "system"].includes(x.theme)) restored.theme = x.theme;
    if (Number.isFinite(x.font) && x.font >= 15 && x.font <= 21)
      restored.font = x.font;
    if (["quick", "understand", "deep"].includes(x.level))
      restored.level = x.level;
    if (D.lessons.some((l) => l.id === x.last)) restored.last = x.last;
    for (const l of D.lessons) {
      const files = [l.file, ...(l.scenarios || []).map(s => s.file)];
      if (files.includes(x.editorFiles?.[l.id])) restored.editorFiles[l.id] = x.editorFiles[l.id];
      if (["c++17", "c++20"].includes(x.standards?.[l.id])) restored.standards[l.id] = x.standards[l.id];
      if (typeof x.read?.[l.id] === "boolean")
        restored.read[l.id] = x.read[l.id];
      if (typeof x.notes?.[l.id] === "string")
        restored.notes[l.id] = x.notes[l.id].slice(0, 100000);
      if (typeof x.editors?.[l.id] === "string")
        restored.editors[l.id] = x.editors[l.id].slice(0, 65536);
    }
    for (const c of allCards()) {
      const a = x.cards?.[c.id];
      if (a && ["practice", "remember"].includes(a.rating))
        restored.cards[c.id] = { rating: a.rating, at: Number(a.at) || 0 };
    }
    return restored;
  }
  let storageOK = true;
  try {
    const x = JSON.parse(localStorage.getItem("fieldwork.v1") || "{}");
    if (x && x.schema === 1) {
      state = restoreStudyData(x);
    }
  } catch (e) {
    storageOK = false;
  }
  let route = [],
    current = null,
    reviewIndex = 0,
    reviewRevealed = false,
    reviewFilter = "all",
    experimentSubject = "",
    searchLimit = 12,
    searchTimer,
    toastTimer,
    autoTimer;
  let ownerStep = 0,
    lab = {
      fps: 30,
      service: 45,
      capacity: 3,
      policy: "oldest",
      sensor: 6.4,
      focal: 4,
      distance: 10,
      model: "rectilinear",
    };
  let neural = {
    input: [1, 0, 2, 2, 1, 0, 0, 1, 3],
    kernel: [1, 0, 0, -1],
    act: "relu",
    pool: "average",
    w: 0.5,
    b: 0,
    target: 1,
    optimizer: "sgd",
    lr: 0.1,
    state: {},
    last: null,
  };
  let runner = {
    worker: null,
    generation: 0,
    timer: null,
    busy: false,
    loading: false,
    loaded: false,
  };
  const icons = {
    learn: "M4 4h6l2 2 2-2h6v15h-6l-2 2-2-2H4z M12 6v15",
    experiment: "M9 3h6 M10 3v6l-6 10q0 2 3 2h10q3 0 3-2L14 9V3 M7 15h10",
    build: "M4 5h16v15H4z M4 10h16 M9 10v10",
    revise: "M4 8a8 8 0 1 1 0 9 M4 3v5h5 M12 7v5l3 2",
    search: "M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14 M15 15l6 6",
    sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M12 2v2 M12 20v2 M2 12h2 M20 12h2 M5 5l1 1 M18 18l1 1 M5 19l1-1 M18 6l1-1",
    menu: "M4 6h16 M4 12h16 M4 18h16",
    settings: "M4 7h16 M4 17h16 M8 4v6 M16 14v6",
    arrow: "M5 12h14 M14 7l5 5-5 5",
  };
  const icon = (k) =>
    `<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="${icons[k] || icons.arrow}"/></svg></span>`;
  function save() {
    try {
      localStorage.setItem("fieldwork.v1", JSON.stringify(state));
    } catch (e) {
      storageOK = false;
      showStorageWarning();
    }
  }
  function showStorageWarning() {
    const b = $("#storage-warning");
    if (!storageOK) {
      b.classList.remove("hidden");
      b.innerHTML =
        'Browser storage is unavailable. Your notes work for this session; <button class="text-button" data-action="export">export a backup</button> before closing.';
    }
  }
  function toast(s) {
    const el = $("#toast");
    el.textContent = s;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }
  function applyTheme() {
    const theme =
      state.theme === "system"
        ? matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
        : state.theme;
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.setProperty(
      "--body-size",
      state.font + "px",
    );
    document.documentElement.style.setProperty(
      "--text-scale",
      String(state.font / 17),
    );
  }
  function subjectLessons(id) {
    const topics = C.filter(g => g.subject === id).map(g => g.id);
    return D.lessons.filter(l => l.subject === id).sort((a, b) =>
      topics.indexOf(a.topic) - topics.indexOf(b.topic));
  }
  function activeSubject() {
    return (
      current?.subject ||
      (route[0] === "subject"
        ? route[1]
        : route[0] === "topic"
          ? C.find((g) => g.id === route[1])?.subject
          : null)
    );
  }
  function nav() {
    const navScroll = $(".subject-tree")?.scrollTop || 0;
    const subject = S.find((s) => s.id === activeSubject());
    const topic = C.find(
      (g) =>
        g.id === (current?.topic || (route[0] === "topic" ? route[1] : "")),
    );
    const section = route[0] || "learn";
    $("#sidebar").innerHTML =
      `<a href="#/learn" class="brand"><span class="brand-mark">f/</span><div><div class="brand-name">fieldwork</div><div class="brand-sub">Engineering, understood.</div></div></a><a class="overview-link ${section === "learn" && !current ? "active" : ""}" href="#/learn">${icon("learn")} Study desk</a><div class="side-title">Subjects</div><nav aria-label="Subjects and topics" class="subject-tree">${S.map(
        (sub) => {
          const expanded = openSubject === sub.id;
          const groups = C.filter((g) => g.subject === sub.id);
          return `<section class="subject-branch"><button class="subject-toggle ${subject?.id === sub.id ? "selected" : ""}" data-action="subject-toggle" data-subject="${sub.id}" aria-expanded="${expanded}" aria-controls="tree-${sub.id}"><span class="subject-glyph">${esc(sub.glyph)}</span><span>${esc(sub.title)}</span><span class="chevron" aria-hidden="true">${expanded ? "−" : "+"}</span></button><div id="tree-${sub.id}" class="topic-tree" ${expanded ? "" : "hidden"}><a class="subject-overview" href="#/subject/${sub.id}">Subject overview →</a>${groups
            .map(
              (g) =>
                `<div class="topic-branch"><a class="topic-link ${topic?.id === g.id ? "selected" : ""}" href="#/topic/${g.id}" ${topic?.id === g.id && !current ? 'aria-current="page"' : ""}><span class="topic-indicator ${g.lessons.length ? "available" : ""}" aria-hidden="true"></span><span>${esc(g.title)}</span></a>${
                  topic?.id === g.id && g.lessons.length
                    ? `<ul class="subtopic-list">${g.lessons
                        .map((id) => {
                          const l = D.lessons.find((x) => x.id === id);
                          return `<li><a href="#/learn/${id}" class="${current?.id === id ? "selected" : ""}" ${current?.id === id ? 'aria-current="page"' : ""}>${esc(l.title)}</a></li>`;
                        })
                        .join("")}</ul>`
                    : ""
                }</div>`,
            )
            .join("")}</div></section>`;
        },
      ).join(
        "",
      )}</nav><div class="sidebar-bottom"><button data-action="settings">${icon("settings")} Study preferences</button></div>`;
    $(".subject-tree").scrollTop = navScroll;
    $("#topbar").innerHTML =
      `<button class="icon-button mobile-menu" data-action="menu" aria-label="Toggle navigation" aria-controls="sidebar" aria-expanded="false">${icon("menu")}</button><div class="breadcrumb"><a href="#/learn">Study</a>${subject ? `<span>/</span><a href="#/subject/${subject.id}">${esc(subject.title)}</a>` : `<span>/</span><strong>${{ experiment: "Experiments", build: "Projects", revise: "Revision" }[section] || "Overview"}</strong>`}${topic ? `<span>/</span><a class="crumb-topic" href="#/topic/${topic.id}">${esc(topic.title)}</a>` : ""}</div><div class="top-actions"><button class="search-trigger" data-action="search">${icon("search")}<span class="search-word">Search concepts</span><kbd>⌘ K</kbd></button><button class="icon-button" data-action="theme" aria-label="Switch to ${document.documentElement.dataset.theme === "dark" ? "light" : "dark"} theme">${icon("sun")}</button></div>`;
  }
  function modeLinks() {
    return `<nav class="study-modes" aria-label="Study tools"><a href="#/experiment">${icon("experiment")} Experiments</a><a href="#/revise">${icon("revise")} Interview & revision</a><a href="#/build">${icon("build")} Projects</a></nav>`;
  }
  function home() {
    const l = D.lessons.find((x) => x.id === state.last) || D.lessons[0];
    return `<div class="desk-heading"><div><p class="eyebrow">The engineering study desk</p><h1>Know the rule.<br>See it work.</h1><p>Build intuition, inspect the mechanism, then change the code.<br class="desktop-only"> A connected path through software, sensors and intelligent machines.</p></div><div class="desk-map" aria-label="Connected engineering disciplines"><div class="map-node"><span>01 / INPUT</span><strong>Sense</strong><small>Light · signals · data</small></div><div class="map-node"><span>02 / COMPUTE</span><strong>Understand</strong><small>C++ · vision · inference</small></div><div class="map-node"><span>03 / SYSTEM</span><strong>Engineer</strong><small>Latency · ownership · tests</small></div></div></div>${modeLinks()}<section class="continue-strip"><div><span class="eyebrow">Your next working example</span><h2>${esc(l.title)}</h2><p>${esc(l.subtitle)}</p></div><a class="button-link primary" href="#/learn/${l.id}">Continue studying →</a></section><div class="section-title"><h2>Choose a subject</h2><span class="small muted">Subject → topic → lesson</span></div><div class="subject-catalog">${S.map(
      (sub) => {
        const ready = subjectLessons(sub.id);
        return `<a href="#/subject/${sub.id}" class="subject-row"><span class="catalog-glyph">${esc(sub.glyph)}</span><div><h3>${esc(sub.title)}</h3><p>${esc(sub.description)}</p></div><span class="catalog-meta">${ready.length ? `${ready.length} lesson${ready.length === 1 ? "" : "s"}` : `${C.filter((g) => g.subject === sub.id).length} topics`}<b aria-hidden="true">↗</b></span></a>`;
      },
    ).join(
      "",
    )}</div>`;
  }
  function subjectPage(id) {
    const sub = S.find((s) => s.id === id);
    if (!sub) return home();
    const ls = subjectLessons(id),
      groups = C.filter((g) => g.subject === id);
    return `<div class="subject-heading"><span class="catalog-glyph">${esc(sub.glyph)}</span><div><p class="eyebrow">Subject guide</p><h1>${esc(sub.title)}</h1><p class="summary">${esc(sub.description)}</p></div></div>${id === "cpp" ? `<div class="callout"><strong>C++ & algorithms</strong><p>Comprehensive lessons across memory models, object lifetime, concurrency, templates, and algorithms. Use Quick recall for revision, Go deeper for mechanisms, and the code labs to experiment.</p></div>` : ""}${modeLinks()}${ls.length ? `<section class="study-sequence"><h2>Study these lessons</h2><p class="muted small">Follow this sequence, or open any lesson for revision.</p>${ls.map((l, i) => `<a href="#/learn/${l.id}" class="sequence-row"><span>${i + 1 < 10 ? "0" : ""}${i + 1}</span><div><strong>${esc(l.title)}</strong><p>${esc(l.subtitle)}</p></div><span class="small">${esc(l.time)} →</span></a>`).join("")}</section>` : '<div class="callout">Browse the topic outline below. Lessons for this subject are not available yet.</div>'}<div class="section-title"><h2>Topics</h2><span class="small muted">${groups.length} topic groups</span></div><div class="chapter-list">${groups.map((g, i) => `<a href="#/topic/${g.id}" class="chapter-row"><span class="chapter-number">${String(i + 1).padStart(2, "0")}</span><div><h3>${esc(g.title)}</h3><p>${esc(g.scope)}</p></div><span class="tag ${g.lessons.length ? "green" : ""}">${g.lessons.length ? "Lesson" : "Topic"}</span></a>`).join("")}</div>`;
  }
  function topicPage(id) {
    const g = C.find((g) => g.id === id);
    if (!g) return home();
    const sub = S.find((s) => s.id === g.subject),
      groups = C.filter((x) => x.subject === g.subject),
      n = groups.indexOf(g);
    return `<p class="eyebrow">${esc(sub.title)} / Topic ${n + 1}</p><h1>${esc(g.title)}</h1><p class="summary">${esc(g.scope)}</p><div class="row"><span class="tag ${g.lessons.length ? "green" : ""}">${g.lessons.length ? "Interactive Lesson" : "Topic"}</span><a href="#/subject/${sub.id}" class="text-button">All ${esc(sub.title)} topics →</a></div><h2>Lessons & subtopics</h2>${
      g.lessons.length
        ? g.lessons
            .map((id) => {
              const l = D.lessons.find((x) => x.id === id);
              return `<a class="sequence-row" href="#/learn/${id}"><span>↳</span><div><strong>${esc(l.title)}</strong><p>${esc(l.subtitle)}</p></div><span>Open →</span></a>`;
            })
            .join("")
        : '<div class="callout">No lesson is available for this topic yet. Browse the subject outline for related lessons.</div>'
    }<h2>What you should be able to do</h2><p>${esc(g.verification)}</p><div class="lesson-bottom row spread">${n ? `<a href="#/topic/${groups[n - 1].id}">← Previous topic</a>` : "<span></span>"}${n < groups.length - 1 ? `<a href="#/topic/${groups[n + 1].id}">Next topic →</a>` : ""}</div>`;
  }
  function lessonJourney(l) {
    const ls = subjectLessons(l.subject),
      i = ls.indexOf(l),
      next = ls[i + 1],
      prev = ls[i - 1];
    return `<div class="lesson-route"><a href="#/subject/${l.subject}">← Subject outline</a><span>Lesson ${i + 1} of ${ls.length}</span></div><div class="prerequisites"><strong>Before this:</strong> ${
      l.prerequisites?.length
        ? l.prerequisites
            .map((id) => {
              const x = D.lessons.find((z) => z.id === id);
              return `<a href="#/learn/${id}">${esc(x.title)}</a>`;
            })
            .join(" · ")
        : "Basic familiarity with the topic; the explanation starts with intuition."
    }</div><nav class="lesson-jump" aria-label="Lesson sections"><a href="#explanation" data-scroll="explanation">Explanation</a><a href="#experiment-panel" data-scroll="experiment-panel">Visual lab</a><a href="#workbench-title" data-scroll="workbench-title">Code</a><a href="#self-check" data-scroll="self-check">Self-check</a></nav>`;
  }
  function lessonNext(l) {
    const ls = subjectLessons(l.subject),
      i = ls.indexOf(l),
      next = ls[i + 1];
    return next
      ? `<a class="button-link secondary" href="#/learn/${next.id}">Next: ${esc(next.title)} →</a>`
      : `<a class="button-link secondary" href="#/subject/${l.subject}">Return to subject outline →</a>`;
  }
  function workbench(l) {
    const source = state.editors[l.id] ?? l.code;
    const scenario = l.scenarios?.find(item => item.code === source);
    const sourceFile = state.editorFiles[l.id] || scenario?.file || l.file;
    const standard = state.standards[l.id] || scenario?.standard || l.standard || "c++17";
    return `<section class="workbench" aria-labelledby="workbench-title"><div class="workbench-head"><div><p class="eyebrow">Make one change. Run it.</p><h2 id="workbench-title">C++ workbench</h2></div><span class="tag green">Real compiler · WebAssembly</span></div><div class="workbench-body"><div class="code-pane"><div class="editor-toolbar"><span class="small mono" id="editor-file" data-file="${esc(sourceFile)}">${esc(sourceFile)}</span><select id="cpp-standard" aria-label="C++ language standard"><option value="c++17" ${standard !== "c++20" ? "selected" : ""}>C++17</option><option value="c++20" ${standard === "c++20" ? "selected" : ""}>C++20</option></select><button data-action="reset-code">Reset code</button><button data-action="download-code">Download .cpp</button></div><textarea class="editor" id="code-editor" aria-label="Editable C++ source" maxlength="65536" spellcheck="false" wrap="off">${esc(source)}</textarea><div class="editor-actions"><button class="primary" id="run-code" data-action="run-code">${runner.loaded ? "Compile & run" : "Load compiler & run"}</button><button id="stop-code" data-action="stop-code" disabled>Stop</button><span id="run-status" class="small muted">${runner.loaded ? "Compiler ready" : "Compiler loads only when requested"}</span></div></div><div class="output-pane"><label class="notes-label" for="cpp-stdin">Standard input</label><textarea id="cpp-stdin" class="stdin" rows="2" placeholder="Optional input, supplied before execution…" maxlength="16384"></textarea><div class="row spread" style="margin-top:15px"><strong class="small">Output</strong><span id="output-kind" class="tag">Not run yet</span></div><pre id="cpp-output" role="status">Edit the source and run it. Actual compiler diagnostics and program output will appear here.</pre><div id="cpp-meta" class="output-meta">No recorded output is substituted for execution.</div></div></div><div class="runtime-note">Clang 20.1.2 / wasm32-wasi · C++17 & C++20 · no native threads, exceptions, networking or board APIs. The bundled compiler is about 126 MB on disk; first loading can take a moment. Programs run in a worker with virtual I/O, a 64 MiB program-memory cap and a 3-second execution timeout. <a href="guide.html#compiler">Details</a></div></section>`;
  }
  function lessonText(l, level) {
    return `${l[level]}<div class="source-list"><strong>Sources & further reading</strong><ul>${l.sources.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noreferrer">${esc(t)} ↗</a></li>`).join("")}</ul></div>`;
  }
  function lesson(l) {
    const level = ["quick", "understand", "deep"].includes(state.level)
      ? state.level
      : "understand";
    return `${lessonJourney(l)}<div class="lesson-top"><div class="lesson-meta"><span class="tag green">${l.tag}</span><span>Lesson ${subjectLessons(l.subject).findIndex(x => x.id === l.id) + 1}</span><span>${l.time} including the lab</span></div><h1>${l.title}</h1><p class="summary">${l.subtitle}</p></div><div class="level-bar" role="group" aria-label="Explanation depth">${[
      ["quick", "Quick recall"],
      ["understand", "Understand"],
      ["deep", "Go deeper"],
    ]
      .map(
        ([id, t]) =>
          `<button data-action="level" data-value="${id}" class="${level === id ? "active" : ""}" aria-pressed="${level === id}">${t}</button>`,
      )
      .join(
        "",
      )}<span class="reading-label">Same concept. Your depth.</span></div><div class="lesson-layout"><article class="lesson-body" id="explanation">${lessonText(l, level)}</article><aside class="lesson-aside" id="experiment-panel" aria-label="Interactive experiment">${labPanel(l.id)}</aside></div>${workbench(l)}<section class="self-check" id="self-check"><p class="eyebrow">Check your mental model</p><h3>${esc(l.quiz.q)}</h3><div class="answer-options">${l.quiz.options.map((o, i) => `<button data-action="quiz" data-index="${i}">${esc(o)}</button>`).join("")}</div><div class="quiz-feedback" aria-live="polite"></div></section><label class="notes-label" for="lesson-notes">Your notes</label><textarea id="lesson-notes" class="notes" maxlength="100000" placeholder="What clicked? What would you explain differently next time?">${esc(state.notes[l.id] || "")}</textarea><div class="small muted">Saved in this browser when available. Export a backup in Study preferences.</div><div class="lesson-bottom row spread"><button data-action="mark-read" class="${state.read[l.id] ? "" : "primary"}">${state.read[l.id] ? "✓ Marked as read" : "Mark as read"}</button>${lessonNext(l)}</div>`;
  }
  function traceCase(id) {
    const l = D.lessons.find((x) => x.id === id);
    const t = (traceState[id] ||= { selected: 0, step: 0 });
    return { l, t, c: l.scenarios[t.selected] };
  }
  function objectDiagram(id, t, c) {
    if (c.frames) {
      const frame = c.frames[t.step];
      return `<div class="expression-frame"><div class="formula-block"><span>Expression / phase</span><strong>${esc(frame.expression)}</strong></div><div class="expression-objects">${frame.objects.map((o) => `<div class="expression-object"><span class="eyebrow">${esc(o.name)}</span><strong>${esc(o.detail)}</strong></div>`).join("")}</div><p class="diagram-note">Conceptual state for this supplied example; not storage layout or a live debugger.</p></div>`;
    }
    const box = (x, y, w, title, detail, on) =>
      `<rect x="${x}" y="${y}" width="${w}" height="54" rx="5" fill="${on ? "var(--accent-soft)" : "var(--paper)"}" stroke="${on ? "var(--accent)" : "var(--line)"}"/><text x="${x + w / 2}" y="${y + 22}" text-anchor="middle" fill="var(--ink)" font-size="12">${title}</text><text x="${x + w / 2}" y="${y + 40}" text-anchor="middle" fill="var(--muted)" font-size="9">${detail}</text>`;
    let drawing = "";
    if (c.id === "scope_lifetime")
      drawing =
        box(
          12,
          30,
          145,
          "Frame 1",
          t.step < 3 ? "automatic · in block" : "block ended",
          t.step < 3,
        ) +
        box(
          183,
          30,
          145,
          "Frame 2",
          t.step === 0
            ? "not constructed"
            : t.step < 4
              ? "dynamic · owned"
              : "reset · released",
          t.step > 0 && t.step < 4,
        );
    else if (c.id === "construction_dispatch")
      drawing =
        box(
          12,
          15,
          316,
          "Base",
          t.step === 0
            ? "constructing"
            : t.step === 6
              ? "destructing"
              : "base established",
          t.step === 0 || t.step === 6,
        ) +
        box(
          12,
          88,
          145,
          "Member",
          t.step < 1
            ? "not ready"
            : t.step === 1
              ? "constructing"
              : t.step < 5
                ? "available"
                : t.step === 5
                  ? "destructing"
                  : "destroyed",
          t.step === 1 || t.step === 5,
        ) +
        box(
          183,
          88,
          145,
          "Derived",
          t.step < 2
            ? "not ready"
            : t.step === 2
              ? "constructor body"
              : t.step === 3
                ? "ordinary use"
                : t.step === 4
                  ? "destructor body"
                  : "derived phase ended",
          t.step >= 2 && t.step <= 4,
        );
    else if (c.id === "virtual_dispatch")
      drawing =
        box(12, 16, 140, "Sensor& / Sensor*", "borrowed view", t.step < 5) +
        `<path d="M152 43H179" fill="none" stroke="var(--accent)" stroke-width="2"/>` +
        box(
          183,
          16,
          145,
          "Camera object",
          "contains Sensor base",
          t.step !== 4,
        ) +
        box(
          95,
          91,
          150,
          "Sensor copy",
          "independent sliced object",
          t.step === 4,
        );
    else return "";
    return `<svg class="object-diagram" viewBox="0 0 340 ${c.id === "scope_lifetime" ? 105 : 160}" role="img" aria-label="Conceptual object relationships for ${esc(c.title)}">${drawing}</svg><p class="diagram-note">Conceptual objects and phases; not byte layout.</p>`;
  }
  function casePanel(id) {
    const { l, t, c } = traceCase(id);
    return `<section class="lab-panel"><div class="lab-header"><div><p class="eyebrow">Understand the sequence</p><h2>Step-by-step code lab</h2></div><span class="tag">Explained trace</span></div><div class="lab-content" data-lab="${id}"><label class="notes-label" for="case-select">Choose a code scenario</label><select id="case-select" data-case-lesson="${id}">${l.scenarios.map((x, i) => `<option value="${i}" ${i === t.selected ? "selected" : ""}>${esc(x.title)}</option>`).join("")}</select><div data-lab-visual></div><div class="row"><button data-action="trace-prev">← Previous</button><button data-action="trace-next" class="primary">Next step →</button><button data-action="trace-reset">Reset</button></div><p class="lab-caption">${esc(c.note)}</p><button class="use-case" data-action="use-case">Replace editor with this scenario ↓</button><details><summary>Reference output</summary><pre>${esc(c.output)}</pre><p class="small muted">Reference for the supplied source. Use the compiler below to execute your own edits.</p></details></div></section>`;
  }
  function labPanel(id) {
    if (window.StudioNetworkLabs?.supports(id)) return window.StudioNetworkLabs.panel(id);
    if(window.StudioTestingClosureLabs?.supports(id)) return window.StudioTestingClosureLabs.panel(id);
    if(window.StudioTestingFoundationLabs?.supports(id)) return window.StudioTestingFoundationLabs.panel(id);
    if(window.StudioVideoClosureLabs?.supports(id)) return window.StudioVideoClosureLabs.panel(id);
    if(window.StudioVideoFoundationLabs?.supports(id)) return window.StudioVideoFoundationLabs.panel(id);
    if(window.StudioGpuClosureLabs?.supports(id)) return window.StudioGpuClosureLabs.panel(id);
    if(window.StudioOpenApiLabs?.supports(id)) return window.StudioOpenApiLabs.panel(id);
    if(window.StudioCudaFoundationLabs?.supports(id)) return window.StudioCudaFoundationLabs.panel(id);
    if(window.StudioDataToolsLabs?.supports(id)) return window.StudioDataToolsLabs.panel(id);
    if(window.StudioToolsLabs?.supports(id)) return window.StudioToolsLabs.panel(id);
    if(window.StudioPlatformLabs?.supports(id)) return window.StudioPlatformLabs.panel(id);
    if(window.StudioKernelLabs?.supports(id)) return window.StudioKernelLabs.panel(id);
    if(window.StudioLinuxLabs?.supports(id)) return window.StudioLinuxLabs.panel(id);
    if(window.StudioDesignLabs?.supports(id)) return window.StudioDesignLabs.panel(id);
    if(window.StudioISPLabs?.supports(id)) return window.StudioISPLabs.panel(id);
    if(window.StudioSensorLabs?.supports(id)) return window.StudioSensorLabs.panel(id);
    if(window.StudioMathLabs?.supports(id)) return window.StudioMathLabs.panel(id);
    if(window.StudioClosureLabs?.supports(id)) return window.StudioClosureLabs.panel(id);
    if(window.StudioMotionLabs?.supports(id)) return window.StudioMotionLabs.panel(id);
    if(window.StudioCVLabs?.supports(id)) return window.StudioCVLabs.panel(id);
    if(window.StudioDeploymentLabs?.supports(id)) return window.StudioDeploymentLabs.panel(id);
    if(window.StudioWorkflowLabs?.supports(id)) return window.StudioWorkflowLabs.panel(id);
    if(window.StudioModelLabs?.supports(id)) return window.StudioModelLabs.panel(id);
    if(window.StudioArchitectureLabs?.supports(id)) return window.StudioArchitectureLabs.panel(id);
    if(window.StudioStabilityLabs?.supports(id)) return window.StudioStabilityLabs.panel(id);
    if(window.StudioMechanicsLabs?.supports(id)) return window.StudioMechanicsLabs.panel(id);
    if(window.StudioFoundationLabs?.supports(id)) return window.StudioFoundationLabs.panel(id);
    if(window.StudioAIReviewLabs?.supports(id)) return window.StudioAIReviewLabs.panel(id);
    if (window.StudioOptimizationLabs.supports(id)) return window.StudioOptimizationLabs.panel(id);
    if (window.StudioTrainingLabs.supports(id)) return window.StudioTrainingLabs.panel(id);
    if (window.StudioVisionLabs.supports(id))
      return window.StudioVisionLabs.panel(id);
    if (window.StudioGPULabs.supports(id))
      return window.StudioGPULabs.panel(id);
    if (D.lessons.find((x) => x.id === id)?.scenarios) return casePanel(id);
    const names = {
      ownership: "Watch ownership change",
      camera: "Explore the field of view",
      pipeline: "Tune a live pipeline",
      network: "Trace the numbers",
    };
    if (!names[id]) return `<section class="lab-panel"><h2>Code exercise</h2><p>Use the workbench below. This lesson has no interactive model.</p></section>`;
    return `<section class="lab-panel"><div class="lab-header"><div><p class="eyebrow">Interactive lab</p><h2>${names[id]}</h2></div><span class="tag">${id === "ownership" ? "Trace model" : "Numerical model"}</span></div><div class="lab-content" data-lab="${id}"><div class="lab-inner"><div data-lab-visual></div><div data-lab-controls>${controls(id)}</div></div></div></section>`;
  }
  function range(key, label, min, max, step, value, unit) {
    return `<div class="control"><label for="lab-${key}">${label}<output id="value-${key}">${value} ${unit}</output></label><input id="lab-${key}" data-control="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${value}" data-unit="${unit}"></div>`;
  }
  function controls(id) {
    if (id === "ownership")
      return `<p class="lab-caption">This visual follows the supplied example. Edited code is compiled independently below.</p><div class="row"><button data-action="owner-prev" aria-label="Previous ownership step">←</button><button data-action="owner-step" class="primary">Next step →</button><button data-action="owner-play">Play</button><button data-action="owner-reset">Reset</button></div><div id="owner-explanation" class="step-text"></div>`;
    if (id === "camera")
      return `<div class="controls">${range("sensor", "Active sensor width", 4, 12, 0.1, lab.sensor, "mm")}${range("focal", "Focal length", 2, 16, 0.1, lab.focal, "mm")}${range("distance", "Forward-plane distance", 1, 30, 1, lab.distance, "m")}<div class="control"><label for="lab-model">Projection model</label><select id="lab-model" data-control="model"><option value="rectilinear" ${lab.model === "rectilinear" ? "selected" : ""}>Rectilinear: r = f tan(α)</option><option value="equidistant" ${lab.model === "equidistant" ? "selected" : ""}>Equidistant: r = fα</option></select></div></div><div data-lab-metrics></div><p class="lab-caption">Ideal centered projection; no lens distortion or crop. The equidistant option is a mathematical fisheye model, not calibration of a real camera.</p><button class="text-button" data-action="reset-lab">Reset geometry</button>`;
    if (id === "pipeline")
      return `<div class="controls">${range("fps", "Capture rate", 10, 60, 1, lab.fps, "FPS")}${range("service", "Processing per frame", 5, 80, 1, lab.service, "ms")}${range("capacity", "Waiting queue capacity", 1, 8, 1, lab.capacity, "frames")}<div class="control"><label for="lab-policy">When the waiting queue is full</label><select id="lab-policy" data-control="policy"><option value="oldest" ${lab.policy === "oldest" ? "selected" : ""}>Drop oldest waiting frame</option><option value="newest" ${lab.policy === "newest" ? "selected" : ""}>Drop newest arriving frame</option></select></div></div><div data-lab-metrics></div><p class="lab-caption">180 arrivals, then drain. Capacity excludes the in-flight frame. One serial stage, fixed service time, non-bottleneck display +8 ms. No hardware timing is measured.</p><button class="text-button" data-action="reset-lab">Reset pipeline</button>`;
    return `<div class="matrix-row"><div><span class="matrix-label">Input · 3 × 3</span><div class="number-grid three">${neural.input.map((x, i) => `<input type="number" data-neural-array="input" data-index="${i}" value="${x}" min="-10" max="10" step=".1" aria-label="Input row ${Math.floor(i / 3) + 1} column ${(i % 3) + 1}">`).join("")}</div></div><div><span class="matrix-label">Fixed filter · 2 × 2</span><div class="number-grid two">${neural.kernel.map((x, i) => `<input type="number" data-neural-array="kernel" data-index="${i}" value="${x}" min="-10" max="10" step=".1" aria-label="Filter row ${Math.floor(i / 2) + 1} column ${(i % 2) + 1}">`).join("")}</div></div></div><div class="controls"><div class="control"><label for="neural-act">Activation</label><select id="neural-act" data-neural="act">${["relu", "sigmoid", "tanh", "silu", "linear"].map((x) => `<option value="${x}" ${x === neural.act ? "selected" : ""}>${{ relu: "ReLU", silu: "SiLU", linear: "Identity" }[x] || x}</option>`).join("")}</select></div><div class="control"><label for="neural-pool">Global pooling</label><select id="neural-pool" data-neural="pool">${["average", "max", "min"].map((x) => `<option ${x === neural.pool ? "selected" : ""}>${x}</option>`).join("")}</select></div><div class="control"><label for="neural-optimizer">Head optimizer</label><select id="neural-optimizer" data-neural="optimizer">${["sgd", "momentum", "adamw"].map((x) => `<option value="${x}" ${x === neural.optimizer ? "selected" : ""}>${{ sgd: "SGD", momentum: "Momentum (β = 0.9)", adamw: "AdamW (β₁=.9, β₂=.999)" }[x]}</option>`).join("")}</select></div>${range("lr", "Learning rate", 0.01, 0.5, 0.01, neural.lr, "")}</div><div data-lab-metrics></div><div class="row"><button class="primary" data-action="neural-step">One training step</button><button data-action="reset-lab">Reset</button></div><p class="lab-caption">Target = 1. Only head w/b are trained; filter is fixed. AdamW decays both w and b by λ=.01. Reset or a change in operation resets optimizer state. Max/min ties choose the first position.</p>`;
  }
  const ownerSteps = [
    [
      "Acquire",
      "frame",
      "std::make_unique allocates storage and constructs Frame #7, then returns its owning handle.",
    ],
    [
      "Borrow",
      "frame",
      "inspect receives const Frame&. It can read this live Frame; it does not become an owner.",
    ],
    [
      "Transfer",
      "item",
      "consume(std::move(frame)) constructs item by moving the owning handle. Frame #7 keeps its address.",
    ],
    [
      "Source empty",
      "item",
      "frame is now empty. item owns the Frame until consume returns.",
    ],
    [
      "Release",
      "none",
      "consume returns. item is destroyed and its deleter releases Frame #7.",
    ],
    [
      "Continue",
      "none",
      "main prints “source empty: true”. Destroying the empty source does not delete the Frame twice.",
    ],
  ];
  function metrics(items) {
    return `<div class="metrics">${items.map(([l, v]) => `<div class="metric"><span class="metric-label">${l}</span><span class="metric-value">${v}</span></div>`).join("")}</div>`;
  }
  const fmt = (n, d = 3) =>
    Number.isFinite(n) ? Number(n.toFixed(d)).toString() : "—";
  function updateLab() {
    window.StudioNetworkLabs?.updateAll();
    window.StudioTestingFoundationLabs?.updateAll();
    window.StudioTestingClosureLabs?.updateAll();
    window.StudioToolsLabs?.updateAll();
    window.StudioDataToolsLabs?.updateAll();
    window.StudioCudaFoundationLabs?.updateAll();
    window.StudioOpenApiLabs?.updateAll();
    window.StudioGpuClosureLabs?.updateAll();
    window.StudioVideoFoundationLabs?.updateAll();
    window.StudioVideoClosureLabs?.updateAll();
    window.StudioPlatformLabs?.updateAll();
    window.StudioKernelLabs?.updateAll();
    window.StudioStabilityLabs?.updateAll();
    window.StudioArchitectureLabs?.updateAll();
    window.StudioModelLabs?.updateAll();
    window.StudioWorkflowLabs?.updateAll();
    window.StudioDeploymentLabs?.updateAll();
    window.StudioCVLabs?.updateAll();
    window.StudioMotionLabs?.updateAll();
    window.StudioClosureLabs?.updateAll();
    window.StudioMathLabs?.updateAll();
    window.StudioLinuxLabs?.updateAll();
    window.StudioDesignLabs?.updateAll();
    window.StudioISPLabs?.updateAll();
    window.StudioSensorLabs?.updateAll();
    window.StudioMechanicsLabs?.updateAll();
    window.StudioFoundationLabs?.updateAll();
    window.StudioAIReviewLabs?.updateAll();
    const root = $("[data-lab]");
    if (!root) return;
    if (window.StudioOptimizationLabs.supports(root.dataset.lab)) { window.StudioOptimizationLabs.update(root); return; }
    if (window.StudioTrainingLabs.supports(root.dataset.lab)) { window.StudioTrainingLabs.update(root); return; }
    if (window.StudioVisionLabs.supports(root.dataset.lab)) {
      window.StudioVisionLabs.update(root);
      return;
    }
    if (window.StudioGPULabs.supports(root.dataset.lab)) {
      window.StudioGPULabs.update(root);
      return;
    }
    const id = root.dataset.lab,
      visual = $("[data-lab-visual]", root),
      met = $("[data-lab-metrics]", root);
    if (D.lessons.find((x) => x.id === id)?.scenarios) {
      const { t, c } = traceCase(id),
        step = c.steps[t.step];
      visual.innerHTML = `${objectDiagram(id, t, c)}<div class="trace-track" aria-label="Explained execution steps">${c.steps.map((x, i) => `<div class="trace-node ${i === t.step ? "current" : i < t.step ? "visited" : ""}"><span>${String(i + 1).padStart(2, "0")}</span><strong>${esc(x.label)}</strong></div>`).join("")}</div><div class="trace-explanation" role="status"><span class="eyebrow">Step ${t.step + 1} of ${c.steps.length}</span><p>${esc(step.detail)}</p></div>`;
      $('[data-action="trace-prev"]').disabled = t.step === 0;
      $('[data-action="trace-next"]').disabled = t.step === c.steps.length - 1;
      return;
    }
    if (id === "ownership") {
      const step = ownerSteps[ownerStep],
        isMain = step[1] === "frame",
        isItem = step[1] === "item",
        live = step[1] !== "none";
      visual.innerHTML = `<svg class="lab-svg" viewBox="0 0 360 225" role="img" aria-label="${esc(step[0])}: ${esc(step[2])}"><text x="22" y="28" fill="var(--muted)" font-size="10" letter-spacing="1">OWNER</text><rect x="22" y="45" width="140" height="53" rx="8" fill="${isMain ? "var(--accent-soft)" : "var(--paper)"}" stroke="${isMain ? "var(--accent)" : "var(--line)"}"/><text x="92" y="68" text-anchor="middle" fill="var(--ink)" font-size="13">frame</text><text x="92" y="85" text-anchor="middle" fill="var(--muted)" font-size="10">${isMain ? "owns #7" : "empty"}</text><rect x="198" y="45" width="140" height="53" rx="8" fill="${isItem ? "var(--accent-soft)" : "var(--paper)"}" stroke="${isItem ? "var(--accent)" : "var(--line)"}"/><text x="268" y="68" text-anchor="middle" fill="var(--ink)" font-size="13">item</text><text x="268" y="85" text-anchor="middle" fill="var(--muted)" font-size="10">${isItem ? "owns #7" : ownerStep < 2 ? "not constructed" : "out of scope"}</text>${live ? `<path d="M${isMain ? 92 : 268} 98V125H180V143" fill="none" stroke="var(--accent)" stroke-width="2"/>` : ""}<rect x="114" y="144" width="132" height="55" rx="8" fill="${live ? "var(--accent)" : "var(--paper)"}" stroke="var(--line)"/><text x="180" y="168" text-anchor="middle" fill="${live ? "var(--paper)" : "var(--muted)"}" font-size="13">Frame #7</text><text x="180" y="185" text-anchor="middle" fill="${live ? "var(--paper)" : "var(--muted)"}" font-size="10">${live ? "resource alive" : "resource released"}</text></svg><div class="progress-line">${ownerSteps.map((_, i) => `<span class="${i <= ownerStep ? "on" : ""}"></span>`).join("")}</div><div class="step-count">STEP ${ownerStep + 1} OF ${ownerSteps.length} · ${step[0].toUpperCase()}</div>`;
      $("#owner-explanation").textContent = step[2];
      $('[data-action="owner-prev"]').disabled = ownerStep === 0;
      $('[data-action="owner-step"]').disabled =
        ownerStep === ownerSteps.length - 1;
    }
    if (id === "camera") {
      const angle = E.fov(lab.sensor, lab.focal, lab.model),
        width = E.coverage(lab.sensor, lab.focal, lab.distance, lab.model),
        half = angle / 2,
        R = 125,
        cx = 180,
        cy = 165,
        x1 = cx - Math.sin(half) * R,
        x2 = cx + Math.sin(half) * R,
        y = cy - Math.cos(half) * R;
      visual.innerHTML = `<svg class="lab-svg" viewBox="0 0 360 320" role="img" aria-label="${fmt((angle * 180) / Math.PI, 2)} degree horizontal field of view"><path d="M180 24V294" stroke="var(--line)" stroke-dasharray="4 5"/><text x="188" y="30" fill="var(--muted)" font-size="10">optical axis</text><path d="M180 165L${x1} ${y}A125 125 0 ${angle > Math.PI ? 1 : 0} 1 ${x2} ${y}Z" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/><path d="M${180 - Math.sin(half) * 37} ${165 - Math.cos(half) * 37}A37 37 0 ${angle > Math.PI ? 1 : 0} 1 ${180 + Math.sin(half) * 37} ${165 - Math.cos(half) * 37}" fill="none" stroke="var(--warm)" stroke-width="2"/><circle cx="180" cy="165" r="8" fill="var(--accent)"/><text x="180" y="307" text-anchor="middle" fill="var(--muted)" font-size="11">Horizontal ray-angle model · ${lab.model}</text><text x="24" y="25" fill="var(--ink)" font-size="18">${fmt((angle * 180) / Math.PI, 2)}°</text></svg><p class="lab-caption">Rays originate at the ideal projection center. The arc shows angular coverage; it is not a calibrated scene image.</p>`;
      met.innerHTML =
        metrics([
          ["Horizontal FOV", fmt((angle * 180) / Math.PI, 2) + "°"],
          [
            "Width at " + lab.distance + " m",
            width === null ? "Undefined" : fmt(width, 2) + " m",
          ],
        ]) +
        (width === null
          ? '<p class="small warn-text">At ≥180°, a single forward plane cannot contain all viewing rays.</p>'
          : "");
    }
    if (id === "pipeline") {
      const r = E.pipeline(lab),
        max = Math.max(40, r.max * 1.1),
        points = r.frames
          .map(
            (f, i) =>
              `${32 + (i / (r.frames.length - 1)) * 294},${165 - ((f.display - f.capture) / max) * 130}`,
          )
          .join(" "),
        py = 165 - (r.p95 / max) * 130;
      visual.innerHTML = `<svg class="lab-svg" viewBox="0 0 360 210" role="img" aria-label="Frame age across ${r.completed} completed frames; p95 ${fmt(r.p95, 1)} milliseconds"><path d="M32 27V165H330" fill="none" stroke="var(--line)"/><path d="M32 ${py}H330" stroke="var(--warm)" stroke-dasharray="4 4"/><polyline points="${points}" fill="none" stroke="var(--accent)" stroke-width="1.8"/><text x="32" y="17" fill="var(--muted)" font-size="10">FRAME AGE (ms)</text><text x="32" y="185" fill="var(--muted)" font-size="10">First completion</text><text x="330" y="185" text-anchor="end" fill="var(--muted)" font-size="10">After drain</text><text x="328" y="${Math.max(25, py - 7)}" text-anchor="end" fill="var(--warm)" font-size="10">p95 ${fmt(r.p95, 1)} ms</text></svg><div class="chart-key"><span><i class="bar-swatch"></i>Completed frame age</span><span>Dashed line: p95</span></div><div class="table-wrap"><table class="tiny-table"><thead><tr><th>Frame</th><th>Captured</th><th>Started</th><th>Displayed</th></tr></thead><tbody>${r.frames
        .slice(0, 5)
        .map(
          (f) =>
            `<tr><td>#${f.id}</td><td>${fmt(f.capture, 1)}</td><td>${fmt(f.start, 1)}</td><td>${fmt(f.display, 1)}</td></tr>`,
        )
        .join(
          "",
        )}</tbody></table></div><p class="lab-caption">First five completions, timestamps in ms. Generated = completed + dropped.</p>`;
      met.innerHTML = metrics([
        ["p95 frame age", fmt(r.p95, 1) + " ms"],
        ["Completed / generated", r.completed + " / 180"],
        ["Dropped", r.dropped],
        ["Throughput incl. drain", fmt(r.throughput, 1) + " FPS"],
      ]);
    }
    if (id === "network") {
      const r = E.network(neural);
      visual.innerHTML = `<div class="eyebrow">Forward calculation</div><div class="neural-flow"><div class="flow-tile">Convolution · 2 × 2<strong>${fmt(r.z[0])} &nbsp; ${fmt(r.z[1])}<br>${fmt(r.z[2])} &nbsp; ${fmt(r.z[3])}</strong></div><div class="flow-tile">${esc(neural.act)} · 2 × 2<strong>${fmt(r.a[0])} &nbsp; ${fmt(r.a[1])}<br>${fmt(r.a[2])} &nbsp; ${fmt(r.a[3])}</strong></div><div class="flow-tile">${esc(neural.pool)} pool<strong>${fmt(r.pooled, 5)}</strong></div><div class="flow-tile">Prediction: w·pool + b<strong>${fmt(r.prediction, 5)}</strong></div></div><div class="equation" style="font-size:19px">L = ½(p − 1)²<br><strong>${fmt(r.loss, 7)}</strong></div><div class="eyebrow">Backward calculation</div><div class="table-wrap"><table class="tiny-table"><tbody><tr><th>∂L / ∂w</th><td>${fmt(r.dw, 6)}</td></tr><tr><th>∂L / ∂b</th><td>${fmt(r.db, 6)}</td></tr><tr><th>∂L / ∂pooled</th><td>${fmt(r.dpool, 6)}</td></tr><tr><th>∂L / ∂pre-activation</th><td>[${r.dz.map((x) => fmt(x, 4)).join(", ")}]</td></tr></tbody></table></div>${neural.last !== null ? `<p class="lab-caption">Last step: loss ${fmt(neural.last, 6)} → ${fmt(r.loss, 6)}. A larger learning rate need not improve loss.</p>` : '<p class="lab-caption">Start with the default values and verify every number by hand. ReLU derivative at zero is defined as zero in this model.</p>'}`;
      met.innerHTML =
        metrics([
          ["Head weight w", fmt(neural.w, 6)],
          ["Head bias b", fmt(neural.b, 6)],
        ]) +
        `<p class="small muted">Updates: ${neural.state.t || 0} · optimizer state resets when operation settings change.</p>`;
    }
  }
  function experiments(id) {
    if (id) {
      const l = D.lessons.find((x) => x.id === id);
      if (l)
        return `<div class="lesson-top"><p class="eyebrow">Experiment / ${l.tag}</p><h1>${l.title}</h1><p class="summary">${l.subtitle}</p><a class="text-button" href="#/learn/${id}">Read the explanation →</a></div><div class="lab-full">${labPanel(id)}</div>${workbench(l)}`;
    }
    const active = experimentSubject || D.lessons.find(l => l.id === state.last)?.subject || S[0].id;
    const options = S.filter(sub => D.lessons.some(l => l.subject === sub.id))
      .map(sub => `<option value="${sub.id}" ${sub.id === active ? "selected" : ""}>${esc(sub.title)}</option>`).join("");
    const groups = C.filter(g => g.subject === active && g.lessons.length);
    const chapters = groups.map((g, index) => {
      const rows = g.lessons.map(id => {
        const l = D.lessons.find(item => item.id === id);
        return `<a class="sequence-row" href="#/experiment/${id}"><span aria-hidden="true">↳</span><div><strong>${esc(l.title)}</strong><p>${esc(l.subtitle)}</p></div><span aria-hidden="true">→</span></a>`;
      }).join("");
      return `<details ${index === 0 ? "open" : ""}><summary>${esc(g.title)}</summary>${rows}</details>`;
    }).join("");
    return `<p class="eyebrow">Learn by changing one thing</p><h1>The experiment bench.</h1><p>Choose a subject and open a topic to run its experiments.</p><label for="experiment-subject">Subject</label> <select id="experiment-subject" class="review-filter">${options}</select><div class="experiment-topics">${chapters}</div>`;
  }
  function projects() {
    return `<p class="eyebrow">Put the pieces together</p><h1>Small systems. Real questions.</h1><p class="muted">Choose a project, explore its design, and extend the example.</p>${D.projects.map((p) => `<article class="project-card"><div class="row spread"><span class="eyebrow" style="margin:0">${p.id}</span><span class="tag ${p.file ? "green" : ""}">${p.file ? "C++ starter" : p.guide ? "Native project" : "Design exercise"}</span></div><h2>${p.title}</h2><p>${p.desc}</p><details><summary>Open the project brief</summary><ol>${p.steps.map((s) => `<li>${s}</li>`).join("")}</ol></details>${p.guide ? `<div class="row" style="margin-top:18px"><a class="button-link secondary" href="${p.guide}">Open native project guide →</a></div>` : ""}${p.file ? `<div class="row" style="margin-top:18px"><a class="button-link secondary" href="examples/${p.file}" download>Download starter .cpp</a><a class="text-button" href="#/learn/${p.id === "P01" ? "ownership" : "pipeline"}">Study the example →</a></div>` : ""}</article>`).join("")}<div class="release-note">Explore these reference architectures and runnable starter implementations.</div>`;
  }
  function allCards() {
    return D.lessons.flatMap((l) =>
      l.cards.map(([q, a], i) => ({
        id: l.id + "-" + i,
        lesson: l.id,
        tag: l.tag,
        q,
        a,
      })),
    );
  }
  function review() {
    const cards = allCards().filter(
      (c) => reviewFilter === "all" || c.lesson === reviewFilter,
    );
    if (reviewIndex >= cards.length) reviewIndex = 0;
    const c = cards[reviewIndex];
    const known = Object.values(state.cards).filter(
      (x) => x.rating === "remember",
    ).length;
    return `<p class="eyebrow">Recall before you reread</p><h1>Keep the useful ideas close.</h1><div class="row spread"><p class="muted" style="margin:0">${allCards().length} cards from ${D.lessons.length} available lessons. ${known} self-rated as remembered.</p><select id="review-filter" class="review-filter" aria-label="Revision topic"><option value="all">All available lessons</option>${D.lessons.map((l) => `<option value="${l.id}" ${reviewFilter === l.id ? "selected" : ""}>${esc(l.title)}</option>`).join("")}</select></div><article class="review-card"><div class="row spread"><span class="tag green">${c.tag}</span><span class="small muted">${reviewIndex + 1} / ${cards.length}</span></div><h2>${esc(c.q)}</h2>${reviewRevealed ? `<div class="review-answer">${esc(c.a)}</div><div class="review-controls"><button data-action="card-rate" data-rating="practice" data-card="${c.id}">Need more practice</button><button class="primary" data-action="card-rate" data-rating="remember" data-card="${c.id}">I remembered this</button></div>` : `<button class="primary" data-action="reveal-card">Reveal explanation</button>`}<div class="row spread" style="margin-top:30px"><button class="text-button" data-action="prev-card">← Previous</button><a class="text-button" href="#/learn/${c.lesson}">Return to lesson</a><button class="text-button" data-action="next-card">Next →</button></div></article><p class="small muted" style="text-align:center">Self-ratings are learning notes, not a measured mastery score.</p>`;
  }
  function pathPage(index) {
    const p = D.paths[index];
    if (!p) return home();
    const groups = C.filter((g) => p.prefix.includes(g.id.split("-")[0]));
    const subjects = S.filter(sub => groups.some(g => g.subject === sub.id));
    const available = new Set(groups.flatMap(g => g.lessons));
    const firstBySubject = subjects.map(sub => groups.find(g => g.subject === sub.id && g.lessons.length)?.lessons[0]);
    const starters = [...new Set([...p.ready, ...firstBySubject])].filter(id => available.has(id)).slice(0,4);
    const links = starters.map(id => {
      const l = D.lessons.find(item => item.id === id);
      return `<a href="#/learn/${id}" class="sequence-row"><span>↳</span><div><strong>${esc(l.title)}</strong><p>${esc(l.subtitle)}</p></div><span>→</span></a>`;
    }).join("");
    const chapters = subjects.map((sub, index) => {
      const rows = groups.filter(g => g.subject === sub.id)
        .map(g => `<a href="#/topic/${g.id}" class="chapter-row"><span class="mono">${g.id}</span><div><h3>${esc(g.title)}</h3></div><span>→</span></a>`).join("");
      return `<details ${index === 0 ? "open" : ""}><summary>${esc(sub.title)}</summary>${rows}</details>`;
    }).join("");
    return `<div class="path-detail"><p class="eyebrow">Learning path ${index + 1} / ${D.paths.length}</p><h1>${esc(p.title)}</h1><p class="muted">${esc(p.desc)}</p>${links ? `<h2>Start with a lesson</h2>${links}` : ""}<h2>Topics on this path</h2><div class="experiment-topics">${chapters}</div></div>`;
  }
  function render(rememberLesson = true) {
    clearInterval(autoTimer);
    autoTimer = null;
    stopRunner(false);
    route = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    // Old build-tracker bookmarks now open the study desk.
    if (route[0] === "progress") {
      history.replaceState(null, "", "#/learn");
      route = ["learn"];
    }
    current =
      D.lessons.find(
        (x) => x.id === route[1] && ["learn", "experiment"].includes(route[0]),
      ) || null;
    if (current && rememberLesson) {
      state.last = current.id;
      save();
    }
    const active = activeSubject();
    if (active) openSubject = active;
    applyTheme();
    nav();
    let html;
    switch (route[0]) {
      case "learn":
        html = current ? lesson(current) : home();
        break;
      case "experiment":
        html = experiments(route[1]);
        break;
      case "build":
        html = projects();
        break;
      case "revise":
        html = review();
        break;
      case "subject":
        html = subjectPage(route[1]);
        break;
      case "topic":
        html = topicPage(route[1]);
        break;
      case "path":
        html = pathPage(Number(route[1]));
        break;
      default:
        html = home();
    }
    $("#main").innerHTML = html;
    updateLab();
    showStorageWarning();
    document.title =
      (current ? current.title : "Fieldwork") + " — Engineering Studio";
    const sidebar = $("#sidebar");
    if (sidebar.classList.contains?.("open")) {
      sidebar.classList.remove("open");
      $("#main").focus({ preventScroll: true });
    }
  }
  function search(reset = true) {
    if (reset) searchLimit = 12;
    const q = $("#search-input").value.trim().toLowerCase();
    let hits = [];
    if (q) {
      hits.push(
        ...D.lessons
          .filter((l) =>
            (
              l.title +
              " " +
              l.keywords +
              " " +
              clean(l.understand) +
              " " +
              clean(l.deep)
            )
              .toLowerCase()
              .includes(q),
          )
          .map((l) => ({
            title: l.title,
            desc: l.subtitle,
            id: l.id,
            ready: true,
          })),
      );
      hits.push(
        ...C.filter((g) =>
          (g.id + " " + g.title + " " + g.scope + " " + g.verification)
            .toLowerCase()
            .includes(q),
        )
          .map((g) => ({
            title: g.id + " · " + g.title,
            desc: g.scope,
            id: g.id,
            ready: false,
          })),
      );
    } else
      hits = D.lessons.map((l) => ({
        title: l.title,
        desc: l.subtitle,
        id: l.id,
        ready: true,
      }));
    if (q) {
      const priority = hit => hit.title.toLowerCase().startsWith(q) ? 0 : hit.title.toLowerCase().includes(q) ? 1 : 2;
      hits.sort((a, b) => priority(a) - priority(b));
    }
    $("#search-results").innerHTML = hits.length
      ? hits.slice(0, searchLimit)
          .map((h) =>
            h.ready
              ? `<a class="search-result" href="#/learn/${h.id}" data-close-search><span class="tag green">Lesson</span><strong>${esc(h.title)}</strong><p>${esc(h.desc)}</p></a>`
              : `<button class="search-result" data-action="topic" data-topic="${h.id}"><span class="tag">Topic</span><strong>${esc(h.title)}</strong><p>${esc(h.desc.slice(0, 200))}${h.desc.length > 200 ? "…" : ""}</p></button>`,
          )
          .join("") + (hits.length > searchLimit ? `<button data-action="more-search" class="secondary">Show more results (${hits.length - searchLimit} remaining)</button>` : "")
      : '<p class="muted small" style="padding:20px 0">No matching lesson or topic. Try a term such as “memory”, “pooling”, “Vulkan” or “GST”.</p>';
  }
  function showTopic(id) {
    $("#search-dialog").close();
    $("#topic-dialog").close();
    location.hash = "#/topic/" + id;
  }
  function showSettings() {
    const d = $("#settings-dialog");
    d.innerHTML = `<div class="dialog-head"><h2 id="settings-title">Study preferences</h2><button class="icon-button" data-action="close-settings" aria-label="Close preferences">×</button></div><h3>Appearance</h3><div class="row">${["light", "dark", "system"].map((t) => `<button data-action="set-theme" data-value="${t}" class="${state.theme === t ? "primary" : ""}">${t[0].toUpperCase() + t.slice(1)}</button>`).join("")}</div><label for="font-size" style="display:block;margin-top:20px">Reading size · <span id="font-value">${state.font}</span> px</label><input id="font-size" type="range" min="15" max="21" step="1" value="${state.font}"><h3>Your learning notes</h3><p class="small muted">Progress, code edits and notes stay in this browser. Export a JSON backup before moving folders, switching browsers or uploading to GitHub Pages. Notes do not sync between devices.</p><div class="row"><button data-action="export" class="primary">Export backup</button><button data-action="import">Import backup</button></div><h3>About this workspace</h3><p class="small muted">${D.lessons.length} lessons, interactive models and explained code traces, with a packaged browser C++ compiler. Run code, experiment with parameters, and save personal notes locally.</p>`;
    if (!d.open) d.showModal();
  }
  function download(name, text, type = "text/plain") {
    const u = URL.createObjectURL(new Blob([text], { type }));
    const a = document.createElement("a");
    a.href = u;
    a.download = name;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 1500);
  }
  function resetLab() {
    const id = $("[data-lab]")?.dataset.lab;
    if (id === "camera")
      Object.assign(lab, {
        sensor: 6.4,
        focal: 4,
        distance: 10,
        model: "rectilinear",
      });
    if (id === "pipeline")
      Object.assign(lab, {
        fps: 30,
        service: 45,
        capacity: 3,
        policy: "oldest",
      });
    if (id === "network")
      neural = {
        input: [1, 0, 2, 2, 1, 0, 0, 1, 3],
        kernel: [1, 0, 0, -1],
        act: "relu",
        pool: "average",
        w: 0.5,
        b: 0,
        target: 1,
        optimizer: "sgd",
        lr: 0.1,
        state: {},
        last: null,
      };
    $("[data-lab-controls]").innerHTML = controls(id);
    updateLab();
  }
  function script(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = () => {
        s.remove();
        reject(
          Error(
            "Could not load " +
              src +
              ". Keep the assets folder beside index.html.",
          ),
        );
      };
      document.head.append(s);
    });
  }
  async function loadCompiler() {
    if (runner.loaded) return;
    if (runner.loading) throw Error("Compiler is already loading.");
    runner.loading = true;
    try {
      for (const [part, file] of [
        ["source", "compiler-worker-source.js"],
        ["clang", "compiler-clang.js"],
        ["lld", "compiler-lld.js"],
        ["sysroot", "compiler-sysroot.js"],
      ]) {
        if (
          part === "source"
            ? !!window.STUDIO_WORKER_SOURCE
            : !!window.STUDIO_COMPILER_ASSETS?.[part]
        )
          continue;
        if ($("#run-status"))
          $("#run-status").textContent = "Loading bundled " + part + "…";
        await script("assets/" + file);
      }
      runner.loaded = true;
    } finally {
      runner.loading = false;
    }
  }
  function runnerStatus(s) {
    if ($("#run-status")) $("#run-status").textContent = s;
  }
  function runnerButtons(busy) {
    runner.busy = busy;
    if ($("#run-code")) $("#run-code").disabled = busy;
    if ($("#stop-code")) $("#stop-code").disabled = !busy;
  }
  function stopRunner(notify = true) {
    runner.generation++;
    clearTimeout(runner.timer);
    if (runner.worker) {
      runner.worker.terminate();
      runner.worker = null;
    }
    runnerButtons(false);
    if (notify) {
      runnerStatus(
        runner.loading ? "Cancelling run; asset loading may finish" : "Stopped",
      );
      if ($("#output-kind")) $("#output-kind").textContent = "Stopped";
      if ($("#cpp-output"))
        $("#cpp-output").textContent =
          "Execution stopped. You can edit and run again.";
    }
  }
  function invalidateEditedRun() {
    stopRunner(false);
    if ($("#output-kind")) $("#output-kind").textContent = "Not run yet";
    if ($("#cpp-output")) $("#cpp-output").textContent = "Inputs changed. Compile and run to see the current result.";
    if ($("#cpp-meta")) $("#cpp-meta").textContent = "";
    runnerStatus("Ready for a new run");
  }
  async function runCode() {
    if (runner.busy || runner.loading || !current) return;
    const source = $("#code-editor").value,
      stdin = $("#cpp-stdin").value,
      standard = $("#cpp-standard").value;
    if (source.length > 65536) {
      toast("Source is limited to 64 KiB in this browser workbench.");
      return;
    }
    const gen = ++runner.generation;
    runnerButtons(true);
    $("#output-kind").textContent = "Preparing";
    $("#cpp-output").textContent =
      "Loading the local toolchain. Nothing is sent to a remote compiler.";
    $("#cpp-meta").textContent = "";
    let start = performance.now();
    runnerStatus("Preparing compiler…");
    try {
      await loadCompiler();
      if (gen !== runner.generation) return;
      const url = URL.createObjectURL(
        new Blob([window.STUDIO_WORKER_SOURCE], { type: "text/javascript" }),
      );
      const w = new Worker(url);
      URL.revokeObjectURL(url);
      runner.worker = w;
      runner.timer = setTimeout(() => {
        if (gen === runner.generation) {
          stopRunner(false);
          runnerStatus("Compilation timed out");
          $("#cpp-output").textContent =
            "The compiler exceeded 60 seconds. Try a smaller source file.";
          $("#output-kind").textContent = "Timeout";
        }
      }, 60000);
      w.onmessage = ({ data: m }) => {
        if (gen !== runner.generation) return;
        if (m.type === "stage") {
          runnerStatus(m.stage);
          $("#output-kind").textContent =
            m.stage === "Running program" ? "Running" : "Compiling";
          if (m.stage === "Running program") {
            clearTimeout(runner.timer);
            runner.timer = setTimeout(() => {
              if (gen !== runner.generation) return;
              stopRunner(false);
              runnerStatus("Program stopped after 3 seconds");
              $("#output-kind").textContent = "Runtime timeout";
              $("#cpp-output").textContent =
                "The program exceeded the 3-second execution limit. An infinite loop was terminated.";
            }, 3000);
          }
          return;
        }
        if (m.type === "result") {
          clearTimeout(runner.timer);
          w.terminate();
          runner.worker = null;
          runnerButtons(false);
          runnerStatus(m.ok ? "Finished" : "Check diagnostics");
          $("#output-kind").textContent =
            m.phase === "run"
              ? "Compiled here"
              : m.phase === "compile"
                ? "Compile error"
                : m.phase === "link"
                  ? "Link error"
                  : "Runtime error";
          $("#cpp-output").textContent =
            [
              m.stdout || "",
              m.stderr ? "stderr:\n" + m.stderr : "",
              m.diagnostics ? "Compiler diagnostics:\n" + m.diagnostics : "",
              m.error ? "Runtime diagnostic:\n" + m.error : "",
            ]
              .filter(Boolean)
              .join("\n") || "(Program produced no output.)";
          $("#cpp-meta").textContent =
            `${m.version || "Clang / wasm32-wasi"} · ${standard} · exit ${m.exitCode ?? "—"} · total ${(performance.now() - start).toFixed(0)} ms${m.executionMs !== undefined ? " · program " + m.executionMs.toFixed(2) + " ms" : ""}. Timing is this browser, not target-board performance.`;
          $("#run-code").textContent = "Compile & run";
        }
      };
      w.onerror = (e) => {
        if (gen !== runner.generation) return;
        stopRunner(false);
        runnerStatus("Worker error");
        $("#cpp-output").textContent =
          "The browser could not run the compiler worker: " + e.message;
        $("#output-kind").textContent = "Runtime error";
      };
      w.postMessage({
        source,
        stdin,
        standard,
        assets: window.STUDIO_COMPILER_ASSETS,
      });
    } catch (e) {
      if (gen !== runner.generation) return;
      stopRunner(false);
      runnerStatus("Compiler unavailable");
      $("#cpp-output").textContent =
        e.message +
        " You can still download the .cpp source and use a native compiler.";
      $("#output-kind").textContent = "Load error";
    }
  }
  document.addEventListener("click", (e) => {
    if (window.StudioVisionLabs.onClick(e.target)) return;
    if (window.StudioGPULabs.onClick(e.target)) return;
    const scrollLink = e.target.closest("[data-scroll]");
    if (scrollLink) {
      e.preventDefault();
      const target = document.getElementById(scrollLink.dataset.scroll);
      target?.scrollIntoView({ behavior: "auto", block: "start" });
      return;
    }
    if (e.target.closest("[data-close-settings]"))
      $("#settings-dialog").close();
    if (e.target.closest(".skip")) {
      e.preventDefault();
      $("#main").focus();
      return;
    }
    const close = e.target.closest("[data-close-search]");
    if (close) $("#search-dialog").close();
    const el = e.target.closest("[data-action]");
    if (!el) return;
    const a = el.dataset.action;
    switch (a) {
      case "subject-toggle": {
        const id = el.dataset.subject;
        if (openSubject === id) {
          openSubject = "";
          nav();
          $('[data-subject="' + id + '"]').focus();
        } else {
          openSubject = id;
          if (location.hash === "#/subject/" + id) nav();
          else location.hash = "#/subject/" + id;
        }
        break;
      }
      case "trace-prev":
      case "trace-next":
      case "trace-reset": {
        const { t, c } = traceCase(current.id);
        t.step =
          el.dataset.action === "trace-reset"
            ? 0
            : Math.max(
                0,
                Math.min(
                  c.steps.length - 1,
                  t.step + (el.dataset.action === "trace-next" ? 1 : -1),
                ),
              );
        updateLab();
        break;
      }
      case "use-case": {
        const { c } = traceCase(current.id);
        stopRunner(false);
        state.editors[current.id] = c.code;
        state.editorFiles[current.id] = c.file;
        state.standards[current.id] = c.standard || "c++17";
        $("#cpp-standard").value = state.standards[current.id];
        save();
        $("#code-editor").value = c.code;
        $("#editor-file").textContent = c.file;
        $("#editor-file").dataset.file = c.file;
        $("#cpp-output").textContent =
          "Scenario loaded. Compile & run to see actual output.";
        $("#output-kind").textContent = "Not run yet";
        $("#cpp-meta").textContent =
          "Explained trace and compiler execution are independent.";
        toast("Scenario loaded into the editor");
        break;
      }
      case "menu": {
        const opened = $("#sidebar").classList.toggle("open");
        el.setAttribute("aria-expanded", String(opened));
        if (opened) $("#sidebar a").focus();
        break;
      }
      case "search":
        $("#search-dialog").showModal();
        search();
        $("#search-input").focus();
        break;
      case "more-search": {
        const firstNew = searchLimit;
        searchLimit += 12;
        search(false);
        $$(".search-result")[firstNew]?.focus();
        break;
      }
      case "close-search":
        $("#search-dialog").close();
        break;
      case "close-settings":
        $("#settings-dialog").close();
        break;
      case "close-topic":
        $("#topic-dialog").close();
        break;
      case "settings":
        showSettings();
        break;
      case "topic":
        showTopic(el.dataset.topic);
        break;
      case "theme":
        state.theme =
          document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        applyTheme();
        save();
        nav();
        break;
      case "set-theme":
        state.theme = el.dataset.value;
        applyTheme();
        save();
        showSettings();
        nav();
        break;
      case "level":
        if (state.level !== el.dataset.value) {
          state.level = el.dataset.value;
          $("#explanation").innerHTML = lessonText(current, state.level);
          $$('[data-action="level"]').forEach(button => {
            const selected = button === el;
            button.classList.toggle("active", selected);
            button.setAttribute("aria-pressed", String(selected));
          });
          save();
        }
        break;
      case "mark-read":
        state.read[current.id] = !state.read[current.id];
        save();
        el.textContent = state.read[current.id]
          ? "✓ Marked as read"
          : "Mark as read";
        el.classList.toggle("primary", !state.read[current.id]);
        nav();
        break;
      case "quiz": {
        const selected = Number(el.dataset.index);
        $$(".answer-options button").forEach((b) =>
          b.classList.toggle("chosen", b === el),
        );
        $(".quiz-feedback").textContent =
          (selected === current.quiz.answer ? "Correct. " : "Not quite. ") +
          current.quiz.why;
        break;
      }
      case "owner-step":
        ownerStep = Math.min(ownerSteps.length - 1, ownerStep + 1);
        updateLab();
        break;
      case "owner-prev":
        ownerStep = Math.max(0, ownerStep - 1);
        updateLab();
        break;
      case "owner-reset":
        clearInterval(autoTimer);
        autoTimer = null;
        ownerStep = 0;
        updateLab();
        if ($('[data-action="owner-play"]'))
          $('[data-action="owner-play"]').textContent = "Play";
        break;
      case "owner-play":
        if (autoTimer) {
          clearInterval(autoTimer);
          autoTimer = null;
          el.textContent = "Play";
        } else {
          if (ownerStep === ownerSteps.length - 1) ownerStep = 0;
          el.textContent = "Pause";
          updateLab();
          autoTimer = setInterval(() => {
            ownerStep++;
            updateLab();
            if (ownerStep === ownerSteps.length - 1) {
              clearInterval(autoTimer);
              autoTimer = null;
              el.textContent = "Replay";
            }
          }, 1400);
        }
        break;
      case "reset-lab":
        resetLab();
        break;
      case "neural-step": {
        const r = E.network(neural);
        const next = E.step([neural.w, neural.b], [r.dw, r.db], neural.state, {
          type: neural.optimizer,
          lr: neural.lr,
        });
        if (next.params.some((x) => !Number.isFinite(x) || Math.abs(x) > 1e8)) {
          toast("Parameters diverged. Reset and reduce the learning rate.");
          return;
        }
        neural.last = r.loss;
        [neural.w, neural.b] = next.params;
        neural.state = next.state;
        updateLab();
        break;
      }
      case "reveal-card":
        reviewRevealed = true;
        $("#main").innerHTML = review();
        break;
      case "next-card":
        reviewIndex++;
        reviewRevealed = false;
        $("#main").innerHTML = review();
        break;
      case "prev-card":
        reviewIndex = Math.max(0, reviewIndex - 1);
        reviewRevealed = false;
        $("#main").innerHTML = review();
        break;
      case "card-rate":
        state.cards[el.dataset.card] = {
          rating: el.dataset.rating,
          at: Date.now(),
        };
        save();
        reviewIndex++;
        reviewRevealed = false;
        $("#main").innerHTML = review();
        break;
      case "export":
        download(
          "Fieldwork_Backup_" + new Date().toISOString().slice(0, 10) + ".json",
          JSON.stringify(state, null, 2),
          "application/json",
        );
        toast("Backup downloaded");
        break;
      case "import":
        $("#import-file").click();
        break;
      case "reset-code":
        if (current) {
          stopRunner(false);
          delete state.editors[current.id];
          delete state.editorFiles[current.id];
          state.standards[current.id] = current.standard || "c++17";
          $("#cpp-standard").value = state.standards[current.id];
          $("#code-editor").value = current.code;
          $("#editor-file").textContent = current.file;
          $("#editor-file").dataset.file = current.file;
          $("#cpp-output").textContent =
            "Original source restored. Compile & run to see its output.";
          $("#output-kind").textContent = "Not run yet";
          $("#cpp-meta").textContent =
            "Source and execution output are independent until you run it.";
          save();
          toast("Original source restored");
        }
        break;
      case "download-code":
        download(
          $("#editor-file")?.dataset.file || "main.cpp",
          $("#code-editor").value,
          "text/x-c++src",
        );
        break;
      case "run-code":
        runCode();
        break;
      case "stop-code":
        stopRunner();
        break;
    }
  });
  document.addEventListener("input", (e) => {
    const el = e.target;
    if (window.StudioOptimizationLabs.onInput(el)) return;
    if (window.StudioTrainingLabs.onInput(el)) return;
    if (window.StudioVisionLabs.onInput(el)) return;
    if (window.StudioGPULabs.onInput(el)) return;
    if (el.id === "search-input") {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(search, 70);
    }
    if (el.id === "lesson-notes" && current) {
      state.notes[current.id] = el.value;
      save();
    }
    if (el.id === "cpp-stdin" && current) invalidateEditedRun();
    if (el.id === "code-editor" && current) {
      invalidateEditedRun();
      state.editors[current.id] = el.value;
      save();
    }
    if (el.id === "font-size") {
      state.font = Number(el.value);
      $("#font-value").textContent = el.value;
      applyTheme();
      save();
    }
    if (el.dataset.control) {
      const k = el.dataset.control;
      const v = el.type === "range" ? Number(el.value) : el.value;
      if (k === "lr") neural.lr = v;
      else lab[k] = v;
      const o = $("#value-" + k);
      if (o) o.textContent = el.value + " " + (el.dataset.unit || "");
      updateLab();
    }
    if (el.dataset.neuralArray) {
      const n = Number(el.value);
      if (!Number.isFinite(n) || n < -10 || n > 10) {
        el.setCustomValidity("Use a value from −10 to 10.");
        el.reportValidity();
        return;
      }
      el.setCustomValidity("");
      neural[el.dataset.neuralArray][Number(el.dataset.index)] = n;
      neural.state = {};
      neural.last = null;
      updateLab();
    }
  });
  document.addEventListener("change", async (e) => {
    const el = e.target;
    if (el.id === "cpp-standard" && current && ["c++17", "c++20"].includes(el.value)) { invalidateEditedRun(); state.standards[current.id] = el.value; save(); }
    if (el.dataset.gpu) return;
    if (el.dataset.caseLesson) {
      const id = el.dataset.caseLesson,
        t = traceState[id];
      t.selected = Number(el.value);
      t.step = 0;
      $(".lab-panel").outerHTML = casePanel(id);
      $("#case-select").focus();
      updateLab();
    }
    if (el.dataset.neural) {
      neural[el.dataset.neural] = el.value;
      neural.state = {};
      neural.last = null;
      updateLab();
    }
    if (el.id === "experiment-subject") {
      experimentSubject = el.value;
      $("#main").innerHTML = experiments();
      $("#experiment-subject").focus();
    }
    if (el.id === "review-filter") {
      reviewFilter = el.value;
      reviewIndex = 0;
      reviewRevealed = false;
      $("#main").innerHTML = review();
    }
    if (el.id === "import-file") {
      const f = el.files[0];
      if (!f) return;
      try {
        const x = JSON.parse(await f.text());
        if (x.schema !== 1) throw Error("Unsupported backup format");
        state = restoreStudyData(x);
        save();
        $("#settings-dialog").close();
        render(false);
        toast("Backup imported");
      } catch (err) {
        toast("Import failed: " + err.message);
      }
      el.value = "";
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const dialog = e.target.closest?.("dialog[open]");
      if (dialog) {
        e.preventDefault();
        dialog.close();
        return;
      }
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (!$("#search-dialog").open) $("#search-dialog").showModal();
      search();
      $("#search-input").focus();
    }
    if (e.key === "Escape" && $("#sidebar").classList.contains("open")) {
      $("#sidebar").classList.remove("open");
      const b = $("[data-action=menu]");
      b?.setAttribute("aria-expanded", "false");
      b?.focus();
    }

  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
      const b = $('[data-action="owner-play"]');
      if (b) b.textContent = "Play";
    }
  });
  window.addEventListener("hashchange", () => {
    render();
    window.scrollTo(0, 0);
  });
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    if (state.theme === "system") applyTheme();
  });
  render();
})();
