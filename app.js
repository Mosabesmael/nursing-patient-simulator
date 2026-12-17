"use strict";

const copy = {
  ar: {
    skip: "انتقل إلى المحتوى", navigation: "التنقّل الرئيسي", brand: "محاكي المريض",
    faculty: "كلية التمريض · جامعة المنيا", library: "السيناريوهات", about: "عن المشروع",
    eyebrow: "مختبر التدريب الإكلينيكي", titleFirst: "محاكي مريض افتراضي", titleSecond: "لطلاب التمريض",
    intro: "اقرأ ملف المريض وراقب علاماته الحيوية. اتخذ القرار التمريضي، وشاهد كيف تتغير الحالة، ثم راجع أداءك خطوة بخطوة.",
    tryRoom: "ادخل غرفة المحاكاة", browseAll: "كل السيناريوهات", training: "التدريب التفاعلي",
    choose: "اختر سيناريو التدريب", filterLabel: "تصفية السيناريوهات",
    proposal: "منظومة التوأم الرقمي لتطوير التعليم والتدريب الإكلينيكي بكلية التمريض",
    aboutBody: "هذا الموقع هو النموذج الأولي التدريبي للمشروع. الحالات وقراءات الشاشة افتراضية، وتُستخدم للتعلّم تحت إشراف مدرّسي التمريض.",
    credit: "إعداد أحمد ضاحي خلف أحمد · كلية التمريض، جامعة المنيا",
    references: "المراجع التعليمية", disclaimer: "محاكاة تعليمية. اتبع بروتوكول المنشأة وإشراف المدرّب في التدريب السريري.",
    all: "الكل", urgent: "الحالات الحرجة", safety: "سلامة المريض", communication: "التواصل السريري",
    casesCount: n => `${n} سيناريو`, completedCount: (n, total) => `أكملت ${n} من ${total}`,
    done: "مكتمل", startCase: "ابدأ المحاكاة", again: "أعد المحاكاة", back: "إلى السيناريوهات",
    preview: "معاينة مباشرة", monitor: "شاشة العلامات الحيوية", simulated: "قراءات محاكاة",
    fictional: "مريض افتراضي", heroPatient: "معاينة حالة ضيق التنفّس", heartRate: "النبض",
    oxygen: "تشبع الأكسجين", pressure: "ضغط الدم", breaths: "التنفّس", temperature: "الحرارة", glucose: "سكر الدم",
    bpm: "نبضة/د", rpm: "نفس/د", mmHg: "ملم زئبق", mgdL: "ملغم/دل",
    profile: "ملف المريض", reviewFirst: "راجع ملف المريض ثم ابدأ المحاكاة. يبدأ حساب وقت القرارات عند الضغط على زر البدء.",
    timeNote: "في هذه الحالة تتغير القراءات مع التأخر أثناء اتخاذ القرار. زمن التمرين مختصر لأغراض التدريب.",
    elapsed: "وقت التفكير", decision: "القرار", of: "من", next: "القرار التالي", showReport: "اعرض تقرير الأداء",
    correct: "اختيار مناسب", reconsider: "خطوة تحتاج مراجعة", chosen: "اختيارك", preferred: "التصرّف المناسب",
    report: "تقرير الأداء", decisionsCorrect: "القرارات المناسبة", timeSpent: "وقت التفكير الكلي",
    simulationOver: "انتهت المحاكاة", scoreNote: "النتيجة مبنية على الاختيارات في هذه الحالة التدريبية.",
    seconds: n => `${n} ثانية`, referencesForCase: "مراجع هذه الحالة", continue: "اختر حالة أخرى",
  },
  en: {
    skip: "Skip to content", navigation: "Main navigation", brand: "Patient Simulator",
    faculty: "Faculty of Nursing · Minia University", library: "Scenarios", about: "About",
    eyebrow: "Clinical training lab", titleFirst: "Virtual Patient Simulator", titleSecond: "for Nursing Students",
    intro: "Read the patient file and monitor their vitals. Make a nursing decision, see how the case develops, and review each step of your attempt.",
    tryRoom: "Enter the simulation room", browseAll: "Browse all scenarios", training: "Interactive training",
    choose: "Choose a training scenario", filterLabel: "Filter scenarios",
    proposal: "Digital Twin System for Clinical Education and Training in the Faculty of Nursing",
    aboutBody: "This site is the project's training prototype. The patient cases and readings are fictional and designed for learning under nursing faculty supervision.",
    credit: "Prepared by Ahmed Dahy Khalaf Ahmed · Faculty of Nursing, Minia University",
    references: "Learning references", disclaimer: "Educational simulation. Follow your facility protocol and instructor supervision in clinical practice.",
    all: "All", urgent: "Critical care", safety: "Patient safety", communication: "Clinical communication",
    casesCount: n => `${n} scenarios`, completedCount: (n, total) => `${n} of ${total} completed`,
    done: "Completed", startCase: "Start simulation", again: "Retry simulation", back: "Back to scenarios",
    preview: "Monitor preview", monitor: "Vital signs monitor", simulated: "SIMULATED READINGS",
    fictional: "Virtual patient", heroPatient: "Acute breathlessness preview", heartRate: "Heart rate",
    oxygen: "Oxygen saturation", pressure: "Blood pressure", breaths: "Resp. rate", temperature: "Temperature", glucose: "Blood glucose",
    bpm: "bpm", rpm: "breaths/min", mmHg: "mmHg", mgdL: "mg/dL",
    profile: "Patient file", reviewFirst: "Read the patient file, then start the simulation. Decision timing starts when you press Start.",
    timeNote: "In this case readings change while decisions are pending. Simulation time is compressed for training.",
    elapsed: "Decision time", decision: "Decision", of: "of", next: "Next decision", showReport: "View performance report",
    correct: "Appropriate choice", reconsider: "Step to review", chosen: "Your choice", preferred: "Appropriate action",
    report: "Performance report", decisionsCorrect: "Appropriate decisions", timeSpent: "Total decision time",
    simulationOver: "Simulation complete", scoreNote: "The result reflects the choices you made in this training case.",
    seconds: n => `${n} sec`, referencesForCase: "Case references", continue: "Choose another case",
  },
};

const { cases, sources } = nursingContent;
const select = selector => document.querySelector(selector);
const home = select("#home-view");
const simulation = select("#simulation");
const languageButton = select("#language");
const categories = ["all", "urgent", "safety", "communication"];
const completed = readCompleted();
let language = readStorage("nursing-language") === "en" ? "en" : "ar";
let category = "all";
let session = null;
let clockId = null;

function readStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The current session still works when browser storage is unavailable.
  }
}

function readCompleted() {
  try {
    const entries = JSON.parse(readStorage("nursing-completed") ?? "[]");
    return new Set(Array.isArray(entries) ? entries.filter(id => cases.some(item => item.id === id)) : []);
  } catch {
    return new Set();
  }
}

const t = key => copy[language][key];
const local = value => value[language];
const number = value => new Intl.NumberFormat(language, { useGrouping: false }).format(value);
const stamp = seconds => [Math.floor(seconds / 60), seconds % 60].map(value => String(value).padStart(2, "0")).join(":");

function startLanguage() {
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.title = `${t("titleFirst")} ${t("titleSecond")}`;
  document.querySelectorAll("[data-copy]").forEach(element => { element.textContent = t(element.dataset.copy); });
  document.querySelectorAll("[data-label]").forEach(element => { element.setAttribute("aria-label", t(element.dataset.label)); });
  languageButton.textContent = language === "ar" ? "English" : "العربية";
  languageButton.lang = language === "ar" ? "en" : "ar";
  select("#hero-monitor").innerHTML = monitorMarkup(cases[0].vitals, true);
  select("#references").innerHTML = sourceLinks(Object.keys(sources));
  renderLibrary();
  if (room.active) {
    room.render();
  } else if (session) {
    renderSession();
  } else {
    drawMonitor(select("#hero-monitor"), cases[0].vitals);
  }
}

function sourceLinks(keys) {
  return keys.map(key => {
    const [label, organization, url] = sources[key];
    return `<li><a href="${url}" target="_blank" rel="noopener noreferrer">${local(label)} <bdi lang="en">${organization}</bdi></a></li>`;
  }).join("");
}

function renderLibrary() {
  const visibleCases = category === "all" ? cases : cases.filter(item => item.category === category);
  select("#library-summary").textContent = completed.size
    ? `${t("casesCount")(number(visibleCases.length))} · ${t("completedCount")(number(completed.size), number(cases.length))}`
    : t("casesCount")(number(visibleCases.length));
  select("#filters").innerHTML = categories.map(key => `
    <button type="button" class="filter" data-category="${key}" aria-pressed="${category === key}">${t(key)}</button>
  `).join("");
  select("#case-list").innerHTML = visibleCases.map(item => `
    <article class="case-card ${item.category}">
      <div class="card-top">
        <span class="case-icon" data-mark="${item.mark}" aria-hidden="true"></span>
        <span class="case-category">${t(item.category)}</span>
      </div>
      <h3>${local(item.title)}</h3>
      <p>${local(item.intro)}</p>
      <div class="card-bottom">
        <a class="text-link arrow" href="${item.id === "sepsis" ? "#room" : `#case/${item.id}`}" aria-label="${t("startCase")} · ${local(item.title)}">${t("startCase")}</a>
        ${completed.has(item.id) ? `<span class="done">${t("done")}</span>` : ""}
      </div>
    </article>
  `).join("");
}

function metricMarkup(key, name, value, unit) {
  return `<div class="metric">
    <span>${t(name)}</span>
    <div class="metric-value"><bdi data-value="${key}">${value}</bdi> <small>${unit}</small></div>
  </div>`;
}

function monitorMarkup(vitals, preview = false) {
  return `
    <div class="monitor">
      <div class="monitor-head">
        <div><span class="signal-dot" aria-hidden="true"></span><strong>${t(preview ? "preview" : "monitor")}</strong></div>
        <span class="monitor-mode">${t("simulated")}</span>
      </div>
      ${preview ? `<div class="monitor-patient">${t("heroPatient")}</div>` : ""}
      <div class="scope">
        <div class="wave-row pulse-wave">
          <div class="wave-chart"><div class="wave-label" lang="en">ECG</div><canvas class="ecg" aria-hidden="true"></canvas></div>
          ${metricMarkup("hr", "heartRate", vitals.hr, t("bpm"))}
        </div>
        <div class="wave-row oxygen-wave">
          <div class="wave-chart"><div class="wave-label" lang="en">SpO₂</div><canvas class="pleth" aria-hidden="true"></canvas></div>
          ${metricMarkup("spo2", "oxygen", vitals.spo2, "%")}
        </div>
      </div>
      <div class="monitor-stats">
        ${metricMarkup("bp", "pressure", `${vitals.sys}/${vitals.dia}`, t("mmHg"))}
        ${metricMarkup("rr", "breaths", vitals.rr, t("rpm"))}
        ${vitals.glucose === undefined ? metricMarkup("temp", "temperature", vitals.temp, "°C") : metricMarkup("glucose", "glucose", vitals.glucose, t("mgdL"))}
      </div>
    </div>`;
}

function trace(canvas, period, color, point, offset) {
  const { width, height } = canvas.getBoundingClientRect();
  if (!width || !height) return;
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  const pixelWidth = Math.round(width * scale);
  const pixelHeight = Math.round(height * scale);
  if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
  if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
  const context = canvas.getContext("2d");
  if (!context) return;
  context.setTransform(scale, 0, 0, scale, 0, 0);
  context.clearRect(0, 0, width, height);
  context.strokeStyle = color;
  context.lineWidth = 1.6;
  context.lineJoin = "round";
  context.beginPath();
  for (let x = 0; x <= width; x += 1) {
    const y = height * point(((x + 9 + offset) % period) / period);
    if (x === 0) context.moveTo(x, y);
    else context.lineTo(x, y);
  }
  context.stroke();
}

const ecgPoints = [[0, .65], [.09, .65], [.15, .55], [.21, .65], [.28, .65], [.33, .75], [.37, .11], [.42, .93], [.49, .65], [.62, .65], [.69, .49], [.76, .47], [.87, .65], [1, .65]];

function drawMonitor(container, vitals, offset = 0) {
  const ecg = container.querySelector(".ecg");
  const pleth = container.querySelector(".pleth");
  if (!ecg || !pleth) return;
  const period = Math.min(100, 7300 / vitals.hr);
  trace(ecg, period, "#69f0bb", phase => {
    const right = ecgPoints.findIndex(([x]) => x > phase);
    const [x1, y1] = ecgPoints[right - 1];
    const [x2, y2] = ecgPoints[right];
    return y1 + (y2 - y1) * (phase - x1) / (x2 - x1);
  }, offset);
  trace(pleth, period, "#98a8ff", phase =>
    .79 - .59 * Math.exp(-Math.pow((phase - .29) / .15, 2)) - .19 * Math.exp(-Math.pow((phase - .58) / .16, 2)),
    offset,
  );
}

function updateMonitor() {
  const vitals = session.vitals;
  const values = { ...vitals, bp: `${vitals.sys}/${vitals.dia}` };
  simulation.querySelectorAll("[data-value]").forEach(element => {
    element.textContent = values[element.dataset.value];
  });
  drawMonitor(simulation, vitals);
}

function applyVitals(change) {
  // Bounds keep the fictional monitor legible in every available branch.
  const limits = { hr: [45, 180], spo2: [72, 100], rr: [6, 44], sys: [62, 180], dia: [38, 110], glucose: [40, 130] };
  for (const [key, delta] of Object.entries(change)) {
    const [min, max] = limits[key];
    session.vitals[key] = Math.max(min, Math.min(max, session.vitals[key] + delta));
  }
}

function createSession(item) {
  return { item, phase: "ready", step: 0, replies: [], vitals: { ...item.vitals }, elapsed: 0, ticks: 0, started: 0 };
}

function currentStep() {
  return session.item.steps[session.step];
}

function syncClock() {
  const elapsed = Math.floor((Date.now() - session.started) / 1000);
  session.elapsed = Math.max(0, elapsed);
  const targetTicks = Math.min(3, Math.floor(session.elapsed / 20));
  if (session.item.drift && targetTicks > session.ticks) {
    for (let i = session.ticks; i < targetTicks; i += 1) applyVitals(session.item.drift);
    session.ticks = targetTicks;
    updateMonitor();
  }
  const timer = select("#decision-timer");
  if (timer) timer.textContent = stamp(session.elapsed);
}

function beginDecision() {
  session.phase = "decision";
  session.started = Date.now();
  session.elapsed = 0;
  session.ticks = 0;
  renderSession(true);
  clockId = window.setInterval(syncClock, 250);
}

function stopClock() {
  window.clearInterval(clockId);
  clockId = null;
}

function answer(index) {
  const choice = currentStep().choices[index];
  if (session.phase !== "decision" || !choice) return;
  syncClock();
  stopClock();
  const before = { ...session.vitals };
  applyVitals(choice.change);
  session.replies.push({ choice, elapsed: session.elapsed, before, after: { ...session.vitals } });
  session.phase = "feedback";
  renderSession(true);
}

function reportMarkup() {
  const total = session.item.steps.length;
  const points = session.replies.filter(reply => reply.choice.correct).length;
  const elapsed = session.replies.reduce((sum, reply) => sum + reply.elapsed, 0);
  return `
    <section class="training-panel report-panel" aria-labelledby="decision-title">
      <p class="eyebrow">${t("simulationOver")}</p>
      <h2 id="decision-title" tabindex="-1">${t("report")}</h2>
      <div class="report-metrics">
        <div><bdi>${number(points)} / ${number(total)}</bdi><span>${t("decisionsCorrect")}</span></div>
        <div><bdi>${stamp(elapsed)}</bdi><span>${t("timeSpent")}</span></div>
      </div>
      <p class="report-note">${t("scoreNote")}</p>
      <ol class="review-list">
        ${session.replies.map(({ choice, elapsed, before, after }, index) => {
          const step = session.item.steps[index];
          return `
            <li class="review ${choice.correct ? "positive" : "needs-review"}">
              <div class="review-head"><strong>${t(choice.correct ? "correct" : "reconsider")}</strong><span>${t("seconds")(number(elapsed))}</span></div>
              <h3>${local(step.prompt)}</h3>
              <p><strong>${t("chosen")}</strong> · ${local(choice.label)}</p>
              <p>${local(choice.feedback)}</p>
              ${changesMarkup(before, after)}
              ${choice.correct ? "" : `<p class="preferred"><strong>${t("preferred")}</strong> · ${local(step.choices.find(option => option.correct).label)}</p>`}
            </li>`;
        }).join("")}
      </ol>
      <details class="references"><summary>${t("referencesForCase")}</summary><ul>${sourceLinks(session.item.references)}</ul></details>
      <div class="report-actions">
        <button type="button" class="button primary" data-action="retry">${t("again")}</button>
        <a class="text-link arrow" href="#cases">${t("continue")}</a>
      </div>
    </section>`;
}

function changesMarkup(before, after) {
  const labels = { hr: "heartRate", spo2: "oxygen", rr: "breaths", bp: "pressure", glucose: "glucose" };
  const start = { ...before, bp: `${before.sys}/${before.dia}` };
  const end = { ...after, bp: `${after.sys}/${after.dia}` };
  const changes = Object.keys(labels).filter(key => start[key] !== end[key]).map(key =>
    `<span>${t(labels[key])} <bdi>${start[key]} → ${end[key]}</bdi></span>`,
  );
  return changes.length ? `<div class="reading-changes">${changes.join("")}</div>` : "";
}

function decisionMarkup() {
  const { item, phase, step, elapsed } = session;
  const progress = `<div class="decision-progress">
    <span>${t("decision")} ${number(step + 1)} ${t("of")} ${number(item.steps.length)}</span>
    <span class="clock">${t("elapsed")} <bdi id="decision-timer">${stamp(elapsed)}</bdi></span>
  </div>`;
  const title = `<h2 id="decision-title" tabindex="-1">${local(currentStep().prompt)}</h2>`;
  if (phase === "feedback") {
    const { choice, before, after } = session.replies.at(-1);
    const last = step === item.steps.length - 1;
    return `<section class="training-panel" aria-labelledby="decision-title">
      ${progress}${title}
      <div class="feedback ${choice.correct ? "positive" : "needs-review"}">
        <strong>${t(choice.correct ? "correct" : "reconsider")}</strong>
        <p class="selected-choice">${local(choice.label)}</p>
        <p>${local(choice.feedback)}</p>
        ${changesMarkup(before, after)}
      </div>
      <button type="button" class="button primary arrow" data-action="next">${t(last ? "showReport" : "next")}</button>
    </section>`;
  }
  return `<section class="training-panel" aria-labelledby="decision-title">
    ${progress}${title}
    <div class="choices">${currentStep().choices.map((choice, index) => `
      <button type="button" data-answer="${index}" class="choice">
        <span class="choice-number" aria-hidden="true">${number(index + 1)}</span><span>${local(choice.label)}</span>
      </button>`).join("")}
    </div>
  </section>`;
}

function renderSession(focus = false) {
  const { item, phase, vitals } = session;
  const ready = phase === "ready";
  const profile = `
    <section class="training-panel profile" aria-labelledby="profile-title">
      <h2 id="profile-title">${t("profile")}</h2>
      <p class="patient-name">${local(item.patient)}</p>
      <p>${local(item.profile)}</p>
      ${ready ? `
        <p class="session-instruction">${t("reviewFirst")}</p>
        ${item.drift ? `<p class="session-instruction">${t("timeNote")}</p>` : ""}
        <button type="button" class="button primary arrow" data-action="start">${t("startCase")}</button>
      ` : ""}
    </section>`;
  simulation.innerHTML = `
    <a class="back-link" href="#cases">${t("back")}</a>
    <div class="session-heading">
      <p class="eyebrow">${t(item.category)} · ${t("fictional")}</p>
      <h1 id="session-title" tabindex="-1">${local(item.title)}</h1>
    </div>
    <div class="workbench">
      <div class="work-controls">
        ${ready ? "" : phase === "report" ? reportMarkup() : decisionMarkup()}
        ${profile}
      </div>
      <aside class="session-monitor" aria-label="${t("monitor")}">${monitorMarkup(vitals)}</aside>
    </div>`;
  drawMonitor(simulation, vitals);
  if (focus) {
    const target = select(ready ? "#session-title" : "#decision-title");
    target.focus({ preventScroll: true });
    if (target.getBoundingClientRect().top < 0) target.scrollIntoView({ block: "start" });
  }
}

function route() {
  const hash = window.location.hash;
  if (hash === "#room") {
    stopClock();
    session = null;
    home.hidden = true;
    simulation.hidden = false;
    room.enter();
    return;
  }
  room.leave();
  const item = hash.startsWith("#case/") && cases.find(entry => hash === `#case/${entry.id}`);
  if (item) {
    if (session?.item.id !== item.id) {
      stopClock();
      session = createSession(item);
      home.hidden = true;
      simulation.hidden = false;
      window.scrollTo(0, 0);
      renderSession(true);
    }
    return;
  }
  stopClock();
  session = null;
  simulation.hidden = true;
  simulation.replaceChildren();
  home.hidden = false;
  renderLibrary();
  drawMonitor(select("#hero-monitor"), cases[0].vitals);
  if (hash === "#cases" || hash === "#about") {
    const target = select(hash);
    target.scrollIntoView();
    target.querySelector("h2").focus({ preventScroll: true });
  } else if (hash) {
    window.scrollTo(0, 0);
  }
}

languageButton.addEventListener("click", () => {
  language = language === "ar" ? "en" : "ar";
  saveStorage("nursing-language", language);
  startLanguage();
});

select("#filters").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  category = button.dataset.category;
  renderLibrary();
  select(`[data-category="${category}"]`).focus();
});

simulation.addEventListener("click", event => {
  if (room.active) return room.handle(event);
  const option = event.target.closest("[data-answer]");
  if (option) return answer(Number(option.dataset.answer));

  const action = event.target.closest("[data-action]")?.dataset.action;
  if (action === "start" && session.phase === "ready") beginDecision();
  if (action === "next" && session.phase === "feedback") {
    if (session.step + 1 < session.item.steps.length) {
      session.step += 1;
      beginDecision();
    } else {
      session.phase = "report";
      completed.add(session.item.id);
      saveStorage("nursing-completed", JSON.stringify([...completed]));
      renderSession(true);
    }
  }
  if (action === "retry" && session.phase === "report") {
    session = createSession(session.item);
    window.scrollTo(0, 0);
    renderSession(true);
  }
});

window.addEventListener("hashchange", route);
select(".skip").addEventListener("click", event => {
  event.preventDefault();
  select("#main").focus();
});
window.addEventListener("resize", () => {
  if (room.active) room.draw();
  else if (session) drawMonitor(simulation, session.vitals);
  else drawMonitor(select("#hero-monitor"), cases[0].vitals);
});

startLanguage();
route();
