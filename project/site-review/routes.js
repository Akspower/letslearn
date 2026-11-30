({from, to, controls}) => {
  const d = window.STUDIO_DATA, main = document.querySelector("#main"), problems = [], links = new Set(), videos = new Set(), notChanged = [], passive = [], overflow = [];
  const stats = {routes:0, lessons:0, depths:0, quizAnswers:0, labs:0, responsiveLabs:0, controls:0, controlEvents:0, traceSteps:0, disclosures:0};
  function go(route) {
    history.replaceState(null, "", "#/" + route);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    stats.routes++;
  }
  function check(v, id, message) { if (!v) problems.push([id, message]); }
  function layout(id) {
    const viewport = document.documentElement.clientWidth, width = document.documentElement.scrollWidth;
    if (width > viewport + 2) overflow.push([id, viewport, width]);
  }
  function local(root) {
    for (const a of root.querySelectorAll("a[href],img[src],source[src]")) {
      const raw = a.getAttribute("href") || a.getAttribute("src");
      if (raw && !/^(#|https?:|data:|blob:|mailto:)/i.test(raw)) links.add(raw);
    }
  }
  function inspectLab(id, lab) {
    const selectors = 'input[type="range"],input[type="number"],select,button';
    const inputs = () => [...lab.querySelectorAll(selectors)];
    const observed = () => lab.innerHTML;
    let changed = false;
    const dispatch = el => {
      el.dispatchEvent(new Event("input", {bubbles:true}));
      if (el.isConnected) el.dispatchEvent(new Event("change", {bubbles:true}));
      stats.controlEvents++;
    };
    for (let i = 0; i < inputs().length; i++) {
      let el = inputs()[i];
      if (el.disabled || el.type === "button" && !el.isConnected) continue;
      const label = el.dataset.action || el.id || el.getAttribute("aria-label") || el.type;
      if (el.tagName === "BUTTON") {
        if (!/^(trace-next|owner-step|neural-step)$/.test(label) && !el.hasAttribute("data-vision-action") && !el.hasAttribute("data-gpu-action")) continue;
        const before = observed(); el.click(); stats.controlEvents++; stats.controls++;
        if (before !== observed()) changed = true; else passive.push([id,label]);
        continue;
      }
      const values = el.tagName === "SELECT" ? [...el.options].filter(o=>!o.disabled).map(o=>o.value)
        : [el.min, el.max, el.defaultValue].filter(x=>x!=="");
      if (values.length < 2) continue;
      const initial = el.value;
      let responded = false;
      const visit = controls ? [...new Set([...values.filter(x=>x!==initial),initial])] : [values.find(x=>x!==initial)];
      for (const value of visit) {
        el = inputs()[i];
        if (!el || el.disabled || value === undefined || value === el.value) continue;
        const before = observed(); el.value = value; dispatch(el);
        if (observed() !== before) responded = true;
      }
      stats.controls++;
      if (responded) changed = true; else passive.push([id,label]);
    }
    if (changed) stats.responsiveLabs++; else notChanged.push(id);
    if (controls && lab.querySelector("#case-select")) {
      const lesson = d.lessons.find(l => l.id === id);
      for (const [n,scenario] of lesson.scenarios.entries()) {
        const select = lab.querySelector("#case-select");
        select.value = String(n);
        select.dispatchEvent(new Event("change", {bubbles:true}));
        for (const [i,step] of scenario.steps.entries()) {
          check(lab.querySelector(".trace-explanation p").textContent === step.detail,id,"trace mismatch "+n+"/"+i);
          stats.traceSteps++;
          if(i < scenario.steps.length-1) lab.querySelector('[data-action="trace-next"]').click();
        }
        check(lab.querySelector('[data-action="trace-next"]').disabled,id,"trace overrun");
        lab.querySelector('[data-action="trace-reset"]').click();
        check(lab.querySelector('[data-action="trace-prev"]').disabled,id,"trace reset");
      }
    }
    check(lab.innerText.trim().length > 30, id, "empty experiment result");
    layout(id+"/changed-lab");
  }
  if (from === 0) {
    for (const [name, list] of [["subject",STUDIO_SUBJECTS],["topic",STUDIO_COVERAGE],["path",d.paths]]) {
      for (const [n,item] of list.entries()) {
        const id=name+"/"+(name==="path" ? n : item.id); go(id);
        check(main.querySelector("h1")?.textContent.trim(),id,"missing heading");
        if(name==="topic") check(main.querySelectorAll(".sequence-row").length===item.lessons.length,id,"wrong linked lessons");
        layout(id); local(main);
      }
    }
    for (const id of ["learn","build","revise","experiment"]) {go(id);layout(id);local(main);}
  }
  for (const l of d.lessons.slice(from,to)) {
    go("learn/"+l.id); stats.lessons++;
    check(main.querySelector("h1")?.textContent===l.title,l.id,"wrong heading");
    check(main.querySelector("#code-editor")?.value===l.code,l.id,"wrong source");
    const depthTexts = new Set();
    for(const level of ["quick","understand","deep"]) {
      main.querySelector('[data-action="level"][data-value="'+level+'"]').click();
      const article = main.querySelector("#explanation"), clone=article.cloneNode(true);
      check(clone.querySelectorAll(".source-list a").length===l.sources.length,l.id,"missing sources");
      clone.querySelector(".source-list")?.remove(); const body=clone.textContent.trim();
      check(body.length>=60,l.id,level+" explanation too short");
      depthTexts.add(body); stats.depths++; layout(l.id+"/"+level); local(article);
      for(const item of article.querySelectorAll("details")) {
        item.open=true;check(item.innerText.trim().length>item.querySelector("summary").innerText.trim().length,l.id,"empty disclosure");
        stats.disclosures++;item.open=false;
      }
      for(const v of article.querySelectorAll("video source"))videos.add(l.id+" "+v.getAttribute("src"));
    }
    check(depthTexts.size===3,l.id,"duplicated depth");
    const lab=main.querySelector("#experiment-panel");stats.labs++;inspectLab(l.id,lab);
    const buttons=[...main.querySelectorAll('[data-action="quiz"]')];
    check(buttons.length===l.quiz.options.length,l.id,"missing answer choice");
    for(const [i,button] of buttons.entries()) {
      button.click();
      check(main.querySelector(".quiz-feedback").textContent===(i===l.quiz.answer?"Correct. ":"Not quite. ")+l.quiz.why,l.id,"incorrect answer feedback "+i);
      stats.quizAnswers++;
    }
    local(main);go("experiment/"+l.id);layout(l.id+"/experiment");
    check(main.querySelector("h1")?.textContent===l.title && main.querySelector(".lab-full")?.innerText.trim().length>30 && main.querySelector("#code-editor")?.value===l.code,l.id,"standalone experiment mismatch");local(main);
  }
  return {stats,problems,links:[...links],videos:[...videos],overflow,notChanged,passive};
}

