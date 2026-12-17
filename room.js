"use strict";

const room = (() => {
  const pair = (ar, en) => ({ ar, en });
  const words = {
    name: pair("غرفة المحاكاة الإكلينيكية", "Clinical simulation room"),
    title: pair("اشتباه إنتان · تدهور حاد", "Suspected sepsis · Acute deterioration"),
    patient: pair("نادر", "Nader"),
    brief: pair("أبلغ زميلك أن نادر تحت التقييم بسبب عدوى محتملة. لاحظ قبل قليل ارتباكًا جديدًا وهبوطًا في الضغط. أنت طالب تمريض في القسم والمشرف متاح.", "Your colleague reports that Nader is being assessed for a possible infection. They just noticed new confusion and falling blood pressure. You are the student nurse on the ward and your supervisor is available."),
    ready: pair("راجع البلاغ والقراءات، ثم ابدأ المحاولة.", "Review the handover and readings, then start your attempt."),
    prompt: pair("اسأل نادر عن الأعراض واستكمل المعلومات المتاحة دون تأخير طلب المساعدة.", "Ask Nader about his symptoms and gather the available history without delaying escalation."),
    initial: pair("حاسس إني دايخ أوي ومش قادر أركّز. هو أنا فين؟", "I feel really dizzy and can't focus. Where am I?"),
    history: pair("حوار المريض", "Patient conversation"),
    reply: pair("أنت", "You"),
    tools: pair("إجراءات المحاكاة", "Simulation actions"),
    exam: pair("الفحص", "Examination"),
    labs: pair("التحاليل", "Investigations"),
    actions: pair("التدخلات", "Interventions"),
    log: pair("السجل", "Timeline"),
    time: pair("وقت المحاكاة", "Simulation time"),
    start: pair("ابدأ المحاولة", "Start attempt"),
    pause: pair("إيقاف مؤقت", "Pause"),
    resume: pair("استئناف", "Resume"),
    finish: pair("إنهاء وتقييم", "Finish and review"),
    running: pair("المحاكاة جارية", "Session running"),
    paused: pair("متوقفة مؤقتًا", "Paused"),
    notStarted: pair("قبل البدء", "Pre-brief"),
    ended: pair("انتهت المحاولة", "Attempt completed"),
    started: pair("استلام الحالة وبدء المحاولة.", "Case received and attempt started."),
    situation: pair("بلاغ بداية الحالة", "Initial handover"),
    monitoring: pair("قراءات وتمثيل موجات افتراضية. زمن المحاكاة مختصر.", "Fictional values and illustrative waveforms. Simulation time is compressed."),
    before: pair("القراءات الأولى", "Initial readings"),
    after: pair("القراءات الأخيرة", "Final readings"),
    trend: pair("تغير الضغط والنبض قبل وصول الفريق.", "Blood pressure and pulse changed while awaiting the team."),
    arrival: pair("وصل الفريق وبدأ التقييم والدعم وفق بروتوكول القسم. تُظهر الشاشة القراءات بعد بدء الاستجابة.", "The team arrived and began assessment and support under ward protocol. The monitor shows values after that response began."),
    sample: pair("جهّز المشرف العينة الافتراضية. النتيجة قيد المعالجة.", "The supervisor prepared the simulated sample. The result is pending."),
    resultDue: pair("ظهر تقرير اللاكتات الافتراضي. راجعه في تبويب التحاليل.", "The simulated lactate result is available in Investigations."),
    sampleFirst: pair("اطلب تقييمًا عاجلًا أولًا. التحاليل تُنسّق مع الفريق ولا تؤخر التصعيد.", "Escalate for urgent review first. Investigations are coordinated with the team and should not delay escalation."),
    recheckFirst: pair("سجّلنا القراءات الحالية. أعد التقييم بعد وصول الفريق لتقارن الاستجابة.", "Current readings were recorded. Reassess after the team arrives to compare the response."),
    rechecked: pair("أعدت قياس العلامات، وبلّغت الفريق بالاتجاه وتغيّر الوعي.", "You repeated observations and reported the trend and mental status to the team."),
    repeat: pair("أعد فحص القراءات والوعي", "Recheck observations and mental status"),
    pending: pair("قيد المعالجة", "Pending"),
    available: pair("النتيجة الافتراضية", "Simulated result"),
    collected: pair("تم", "Done"),
    noEvents: pair("يظهر هنا سجل المحاولة بعد البدء.", "The timeline appears when you start the attempt."),
    outcomes: pair("بنود التقييم", "Assessment criteria"),
    result: pair("تقرير أداء المحاكاة", "Simulation performance report"),
    earned: pair("تحقّق", "Met"),
    missed: pair("راجع الخطوة", "Review"),
    noCall: pair("لم يتم استدعاء الفريق في هذه المحاولة.", "The team was not called during this attempt."),
    calledAt: pair("تم التصعيد عند", "Escalation at"),
    marks: pair("الدرجة التدريبية", "Training score"),
    short: pair("جرّب نسخة الأسئلة المختصرة", "Try the short question-based case"),
    sampleRule: pair("الدرجات توضّح تنفيذ خطوات هذا التمرين. توقيتات المحاكاة وأرقامها للتدريب.", "The score reflects the steps completed in this exercise. Simulation times and values are illustrative."),
  };
  const questions = {
    symptoms: {
      label: pair("إيه اللي تعبك وإمتى بدأ؟", "What brought you in, and when did it start?"),
      answer: pair("من يومين عندي حرقان وأنا بدخل الحمام. بالليل جتلي سخونية ورعشة، والنهارده بدأت أحس بدوخة.", "It started two days ago with burning when I passed urine. Last night I had a fever and chills, and today I started feeling dizzy."),
    },
    allergy: {
      label: pair("عندك حساسية من دواء؟", "Do you have any medication allergies?"),
      answer: pair("مرة خدت مضاد حيوي وطلع لي طفح، بس مش فاكر اسمه. ممكن تسألوا بنتي؟", "An antibiotic once gave me a rash, but I can't remember its name. Could you ask my daughter?"),
    },
    history: {
      label: pair("عندك أمراض مزمنة أو أدوية مستمرة؟", "Any long-term conditions or regular medication?"),
      answer: pair("عندي سكر وضغط. بنتي معاها الأدوية، أنا مش فاكر أسماءها دلوقتي.", "I have diabetes and high blood pressure. My daughter has my medicines. I can't remember their names right now."),
    },
  };
  const exams = {
    abcde: {
      label: pair("أقيّم المريض بطريقة ABCDE", "Assess the patient using ABCDE"),
      answer: pair("المريض يتكلم، تنفّسه سريع، أطرافه باردة، والارتباك جديد حسب بلاغ الفريق. راجع القراءات الحالية على الشاشة.", "He can speak, is breathing rapidly, has cool extremities and is newly confused per handover. Check the current values on the monitor."),
    },
    perfusion: {
      label: pair("أفحص الدورة الدموية الطرفية", "Check peripheral perfusion"),
      answer: pair("اليدان باردتان وعودة اللون بعد الضغط على الظفر أبطأ من المتوقع. النتيجة تُضاف إلى بلاغ التدهور.", "His hands are cool and color returns slowly after pressure to a nail bed. Include the finding in the escalation."),
    },
  };
  const call = {
    label: pair("أبلّغ الفريق فورًا بطريقة SBAR", "Escalate immediately using SBAR"),
    answer: pair("أبلغتَ باحتمال عدوى، وهبوط الضغط والارتباك الجديد، وطلبت مراجعة عاجلة. الفريق في الطريق.", "You reported possible infection, falling blood pressure and new confusion and requested urgent review. The team is on its way."),
  };
  const lab = {
    label: pair("أنسّق قياس اللاكتات مع المشرف", "Coordinate a lactate check with the supervisor"),
    answer: pair("اللاكتات الوريدي ٣٫٦ مليمول/لتر. القراءة الافتراضية تستدعي نقلها للفريق في سياق التدهور.", "Venous lactate: 3.6 mmol/L. Report this simulated result to the team in the context of the deterioration."),
  };
  const criteria = [
    [pair("التصعيد قبل انتظار التحاليل", "Escalation without waiting for tests"),
      r => r.callAt !== null && !r.triedLabsBeforeCall,
      pair("ابدأ البلاغ عند ظهور التدهور، دون انتظار نتيجة التحاليل.", "Escalate when deterioration is recognized without waiting for test results.")],
    [pair("التقييم المنظم للمريض", "Structured initial assessment"),
      r => r.exam.has("abcde"),
      pair("استخدم ABCDE وشارك القراءات والتغيرات المهمة مع الفريق.", "Use ABCDE and share key observations and changes with the team.")],
    [pair("استكمال الأعراض والحساسية", "Symptoms and allergy history"),
      r => r.history.has("symptoms") && r.history.has("allergy"),
      pair("استوضح الأعراض وأبلغ بأي حساسية محتملة تحتاج تحققًا.", "Clarify symptoms and flag any possible allergy that needs verification.")],
    [pair("تنسيق التحاليل مع الفريق", "Coordinate investigations with the team"),
      r => r.resultAt !== null && r.elapsed >= r.resultAt,
      pair("نسّق القياس مع المشرف وتابع النتيجة بعد التصعيد.", "Coordinate the test with the supervisor and follow the result after escalation.")],
    [pair("إعادة التقييم بعد استجابة الفريق", "Reassessment after the team responds"),
      r => r.rechecked,
      pair("أعد القياس بعد بدء دعم الفريق وانقل اتجاه القراءات.", "Repeat observations after the team's response starts and report the trend.")],
  ];
  const tabs = ["exam", "labs", "actions", "log"];
  const originalCase = nursingContent.cases.find(item => item.id === "sepsis");
  const initial = originalCase.vitals;
  const w = key => local(words[key]);
  let state = null;
  let loop = null;

  function fresh() {
    return {
      phase: "ready", tab: "actions", vitals: { ...initial }, elapsed: 0, base: 0, from: 0, drift: 0,
      history: new Set(), exam: new Set(), events: [], callAt: null, resultAt: null,
      teamArrived: false, resultReady: false, triedLabsBeforeCall: false, rechecked: false, notice: null,
    };
  }

  function record(message, notify = true, at = state.elapsed) {
    state.events.push({ time: at, message });
    if (notify) state.notice = message;
  }

  function stop() {
    window.clearInterval(loop);
    loop = null;
  }

  function start() {
    const started = state.phase === "ready";
    state.phase = "running";
    state.base = state.elapsed;
    state.from = performance.now();
    if (started) record(words.started);
    render(true);
    loop = window.setInterval(sync, 125);
  }

  function sync() {
    if (state.phase !== "running") return;
    const time = state.base + (performance.now() - state.from) / 1000;
    state.elapsed = Math.floor(time);
    const drift = Math.min(3, Math.floor(Math.min(time, state.callAt === null ? time : state.callAt + 7) / 22));
    if (!state.teamArrived && drift > state.drift) {
      const difference = drift - state.drift;
      state.drift = drift;
      state.vitals.hr += 3 * difference;
      state.vitals.sys -= 3 * difference;
      state.vitals.dia -= 2 * difference;
      state.vitals.rr += difference;
      record(words.trend, false, drift * 22);
      updateVitals();
      if (state.tab === "log") updateTools();
    }
    if (!state.teamArrived && state.callAt !== null && time >= state.callAt + 8) {
      state.teamArrived = true;
      state.vitals.sys += 7;
      state.vitals.dia += 4;
      state.vitals.hr -= 5;
      state.vitals.rr -= 2;
      record(words.arrival, true, state.callAt + 8);
      updateVitals();
      updateTools();
    }
    if (!state.resultReady && state.resultAt !== null && time >= state.resultAt) {
      state.resultReady = true;
      record(words.resultDue, true, state.resultAt);
      updateTools();
    }
    const timer = select("#room-time");
    if (timer) timer.textContent = stamp(state.elapsed);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) draw(time * 55);
    const notice = select("#room-notice");
    if (notice && state.notice && notice.textContent !== local(state.notice)) notice.textContent = local(state.notice);
  }

  function updateVitals() {
    const { vitals } = state;
    const data = { ...vitals, bp: `${vitals.sys}/${vitals.dia}` };
    simulation.querySelectorAll("[data-value]").forEach(node => { node.textContent = data[node.dataset.value]; });
    draw();
  }

  function draw(offset = 0) {
    drawMonitor(simulation, state.vitals, offset);
  }

  function traceLog() {
    if (!state.events.length) return `<p class="room-muted">${w("noEvents")}</p>`;
    return `<ol class="room-log">${[...state.events].sort((a, b) => a.time - b.time).map(event => `
      <li><bdi>${stamp(event.time)}</bdi><span>${local(event.message)}</span></li>
    `).join("")}</ol>`;
  }

  function chat() {
    return `<div class="room-thread" id="room-thread" aria-live="polite">
      <p class="room-bubble"><strong>${w("patient")}</strong>${w("initial")}</p>
      ${[...state.history].map(key => `
        <p class="room-bubble your-turn"><strong>${w("reply")}</strong>${local(questions[key].label)}</p>
        <p class="room-bubble"><strong>${w("patient")}</strong>${local(questions[key].answer)}</p>`).join("")}
    </div>`;
  }

  function toolButton(key, label, done = false, detail = "") {
    return `<div class="room-tool">
      <button type="button" data-tool="${key}" ${done ? 'aria-disabled="true"' : ""}>
        <span>${label}</span><span class="room-tool-mark" aria-hidden="true">${done ? "✓" : "+"}</span>
      </button>
      ${detail ? `<p>${detail}</p>` : ""}
    </div>`;
  }

  function tools() {
    const { tab } = state;
    if (tab === "log") return traceLog();
    if (tab === "exam") return Object.entries(exams).map(([key, step]) =>
      toolButton(key, local(step.label), state.exam.has(key), state.exam.has(key) ? local(step.answer) : ""),
    ).join("");
    if (tab === "labs") {
      const detail = state.resultReady ? `${w("available")} · ${local(lab.answer)}` : state.resultAt === null ? "" : w("pending");
      return toolButton("lactate", local(lab.label), state.resultAt !== null, detail);
    }
    return toolButton("call", local(call.label), state.callAt !== null, state.callAt === null ? "" : local(state.teamArrived ? words.arrival : call.answer)) +
      toolButton("recheck", w("repeat"), state.rechecked, state.rechecked ? w("rechecked") : "");
  }

  function updateTools() {
    const panel = select("#room-tool-list");
    if (!panel) return;
    const activeTool = document.activeElement?.dataset.tool;
    panel.innerHTML = tools();
    if (activeTool) panel.querySelector(`[data-tool="${activeTool}"]`)?.focus();
  }

  function openTab(tab) {
    state.tab = tab;
    simulation.querySelectorAll("[data-room-tab]").forEach(button => {
      button.setAttribute("aria-pressed", button.dataset.roomTab === tab);
    });
    updateTools();
  }

  function decide(key) {
    if (state.phase !== "running") return;
    sync();
    if (Object.hasOwn(exams, key) && !state.exam.has(key)) {
      state.exam.add(key);
      record(exams[key].answer);
    } else if (key === "call" && state.callAt === null) {
      state.callAt = state.elapsed;
      record(call.answer);
    } else if (key === "lactate" && state.resultAt === null) {
      if (state.callAt === null) {
        if (!state.triedLabsBeforeCall) record(words.sampleFirst);
        state.triedLabsBeforeCall = true;
      } else {
        state.resultAt = state.elapsed + 5;
        record(words.sample);
      }
    } else if (key === "recheck" && !state.rechecked) {
      if (state.teamArrived) {
        state.rechecked = true;
        record(words.rechecked);
      } else {
        record(words.recheckFirst);
      }
    }
    const notice = select("#room-notice");
    if (state.notice) notice.textContent = local(state.notice);
    updateTools();
  }

  function ask(key) {
    if (state.phase !== "running" || !Object.hasOwn(questions, key) || state.history.has(key)) return;
    sync();
    state.history.add(key);
    record(questions[key].label, false);
    const section = select("#room-chat");
    const thread = select("#room-thread");
    thread.insertAdjacentHTML("beforeend", `
      <p class="room-bubble your-turn"><strong>${w("reply")}</strong>${local(questions[key].label)}</p>
      <p class="room-bubble"><strong>${w("patient")}</strong>${local(questions[key].answer)}</p>`);
    section.querySelector(`[data-question="${key}"]`).setAttribute("aria-disabled", "true");
    thread.scrollTop = thread.scrollHeight;
  }

  function overview(vitals) {
    return `<bdi>${vitals.sys}/${vitals.dia}</bdi> <span>${t("mmHg")}</span> · <bdi>${vitals.hr}</bdi> <span>${t("bpm")}</span>`;
  }

  function report() {
    const score = criteria.filter(([, achieved]) => achieved(state)).length * 20;
    return `
      <div class="room-report">
        <section class="room-panel" aria-labelledby="room-focus">
          <h2 id="room-focus" tabindex="-1">${w("result")}</h2>
          <div class="room-score"><bdi>${number(score)} / ${number(100)}</bdi><span>${w("marks")}</span></div>
          <p>${w("sampleRule")}</p>
          <h3>${w("outcomes")}</h3>
          <ul class="room-criteria">${criteria.map(([title, achieved, note]) => `
            <li><div><strong>${local(title)}</strong><span class="${achieved(state) ? "positive-mark" : "review-mark"}">${w(achieved(state) ? "earned" : "missed")}</span></div>
              ${achieved(state) ? "" : `<p>${local(note)}</p>`}
            </li>`).join("")}</ul>
          <button class="button primary" type="button" data-room="retry">${t("again")}</button>
        </section>
        <section class="room-panel">
          <h2>${w("log")}</h2>
          <div class="room-end-readings">
            <p><span>${w("before")}</span>${overview(initial)}</p>
            <p><span>${w("after")}</span>${overview(state.vitals)}</p>
          </div>
          <p class="room-muted">${state.callAt === null ? w("noCall") : `${w("calledAt")} <bdi>${stamp(state.callAt)}</bdi>`}</p>
          ${traceLog()}
          <details class="references"><summary>${t("referencesForCase")}</summary><ul>
            ${sourceLinks(originalCase.references)}
            <li><a href="https://www.nice.org.uk/guidance/ng253/chapter/Managing-suspected-sepsis" target="_blank" rel="noopener noreferrer">${local(pair("التعامل مع الاشتباه في الإنتان", "Managing suspected sepsis"))} <bdi lang="en">NICE</bdi></a></li>
          </ul></details>
        </section>
      </div>`;
  }

  function activeRoom() {
    const ready = state.phase === "ready";
    const disabled = state.phase === "running" ? "" : "disabled";
    return `
      <div class="room-grid">
        <aside class="room-bedside" aria-label="${t("monitor")}">
          ${monitorMarkup(state.vitals)}
          <p class="room-muted room-monitor-note">${w("monitoring")}</p>
        </aside>
        <section class="room-panel room-history" id="room-chat">
          <h2>${ready ? w("situation") : w("history")}</h2>
          <p class="room-patient">${local(originalCase.patient)}</p>
          ${ready ? `<p>${w("brief")}</p><p class="room-muted">${w("ready")}</p>` : `
            <p class="room-muted">${w("prompt")}</p>
            ${chat()}
            <div class="room-questions">${Object.entries(questions).map(([key, question]) => `
              <button type="button" data-question="${key}" ${disabled} ${state.history.has(key) ? 'aria-disabled="true"' : ""}>${local(question.label)}</button>
            `).join("")}</div>`}
        </section>
        <section class="room-panel room-actions">
          <h2 id="room-tools-title">${w("tools")}</h2>
          <div class="room-tabs" role="group" aria-label="${w("tools")}">${tabs.map(tab => `
            <button type="button" data-room-tab="${tab}" aria-pressed="${state.tab === tab}">${w(tab)}</button>
          `).join("")}</div>
          <fieldset class="room-tool-list" id="room-tool-list" aria-labelledby="room-tools-title" ${state.tab === "log" ? "" : disabled}>${tools()}</fieldset>
          <p class="room-notice" id="room-notice" role="status">${state.notice ? local(state.notice) : ""}</p>
        </section>
      </div>`;
  }

  function render(focus = false) {
    const { phase } = state;
    simulation.innerHTML = `
      <div class="room">
        <nav class="room-nav">
          <a class="back-link" href="#cases">${t("back")}</a>
          <a class="text-link" href="#case/sepsis">${w("short")}</a>
        </nav>
        <header class="room-title">
          <div><p class="eyebrow">${w("name")}</p><h1 id="session-title" tabindex="-1">${w("title")}</h1></div>
          <span class="room-state ${phase}">${w({ ready: "notStarted", running: "running", paused: "paused", report: "ended" }[phase])}</span>
        </header>
        <div class="room-bar">
          <div>${w("time")} <bdi id="room-time">${stamp(state.elapsed)}</bdi></div>
          <div class="room-controls">
            ${phase === "ready" ? `<button class="button primary arrow" type="button" data-room="start">${w("start")}</button>` : ""}
            ${phase === "running" || phase === "paused" ? `
              <button class="room-control" type="button" data-room="${phase === "running" ? "pause" : "start"}">${w(phase === "running" ? "pause" : "resume")}</button>
              <button class="button primary" type="button" data-room="finish">${w("finish")}</button>` : ""}
          </div>
        </div>
        ${phase === "report" ? report() : activeRoom()}
      </div>`;
    draw();
    const thread = select("#room-thread");
    if (thread) thread.scrollTop = thread.scrollHeight;
    if (focus) {
      const target = select(phase === "report" ? "#room-focus" : phase === "ready" ? "#session-title" : ".room-controls button");
      target?.focus();
    }
  }

  function handle(event) {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.dataset.roomTab) {
      openTab(button.dataset.roomTab);
      select("#room-tool-list").disabled = state.phase !== "running" && state.tab !== "log";
      return;
    }
    if (button.getAttribute("aria-disabled") === "true") return;
    if (button.dataset.tool) decide(button.dataset.tool);
    if (button.dataset.question) ask(button.dataset.question);
    const command = button.dataset.room;
    if (command === "start" && (state.phase === "ready" || state.phase === "paused")) start();
    if (command === "pause" && state.phase === "running") {
      sync();
      stop();
      state.phase = "paused";
      render(true);
    }
    if (command === "finish" && (state.phase === "running" || state.phase === "paused")) {
      sync();
      stop();
      state.phase = "report";
      completed.add(originalCase.id);
      saveStorage("nursing-completed", JSON.stringify([...completed]));
      window.scrollTo(0, 0);
      render(true);
    }
    if (command === "retry" && state.phase === "report") {
      state = fresh();
      window.scrollTo(0, 0);
      render(true);
    }
  }

  return {
    get active() { return state !== null; },
    enter() {
      if (state) return;
      state = fresh();
      window.scrollTo(0, 0);
      render(true);
    },
    leave() {
      if (!state) return;
      stop();
      state = null;
    },
    render, handle, draw,
  };
})();
