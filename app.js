(() => {
  const STORAGE_KEY = "yash-fde-roadmap-v1";
  const days = window.ROADMAP_DAYS || [];

  const defaultState = {
    activeDay: 1,
    completedDays: {},
    checkedTasks: {},
    notes: {}
  };

  let state;
  try {
    state = Object.assign({}, defaultState, JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"));
  } catch {
    state = { ...defaultState };
  }

  const save = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  };

  const $ = (id) => document.getElementById(id);
  let currentView = "today";
  let phaseFilter = "all";

  function getFilteredDays() {
    if (phaseFilter === "all") return days;
    return days.filter((d) => d.phase === phaseFilter);
  }

  function findFirstIncompleteDay() {
    const first = days.find((d) => !state.completedDays[d.day]);
    return first ? first.day : 1;
  }

  function updateGlobalStats() {
    const totalDays = days.length;
    const doneDays = days.filter((d) => state.completedDays[d.day]).length;

    let totalTasks = 0;
    let doneTasks = 0;
    days.forEach((d) => {
      d.tasks.forEach((_, idx) => {
        totalTasks += 1;
        if (state.checkedTasks[`${d.day}-${idx}`]) doneTasks += 1;
      });
    });

    const pct = totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0;
    $("overallCount").textContent = `${doneDays} / ${totalDays} Days`;
    $("tasksCount").textContent = `${pct}%`;
    $("currentDayBadge").textContent = `Day ${state.activeDay}`;
    $("overallProgressBar").style.width = `${pct}%`;
  }

  function renderTodayCard() {
    const filtered = getFilteredDays();
    let dayObj = filtered.find((d) => d.day === state.activeDay);
    if (!dayObj && filtered.length) {
      dayObj = filtered[0];
      state.activeDay = dayObj.day;
      save();
    }
    if (!dayObj) return;

    const idxInFiltered = filtered.findIndex((d) => d.day === dayObj.day);
    $("cuePositionLabel").textContent = `Day ${dayObj.day} of ${days.length}`;
    $("prevDayBtn").disabled = idxInFiltered <= 0;
    $("nextDayBtn").disabled = idxInFiltered >= filtered.length - 1;

    const isDayDone = !!state.completedDays[dayObj.day];
    const card = $("activeCueCard");
    card.classList.toggle("completed", isDayDone);

    const toggleBtn = $("toggleDayDoneBtn");
    toggleBtn.classList.toggle("done", isDayDone);
    toggleBtn.innerHTML = isDayDone
      ? `<span class="check-icon">&#10003;</span> Day Completed`
      : `<span class="check-icon">&#10003;</span> Mark Day Complete`;

    $("cardPhase").textContent = dayObj.phase;
    $("cardStep").textContent = dayObj.step;
    $("cardTitle").textContent = `Day ${dayObj.day}: ${dayObj.title}`;
    $("cardPrereq").textContent = dayObj.prereq;
    $("cardSummary").textContent = dayObj.summary;
    $("cardResources").textContent = dayObj.resources;
    $("cardGate").textContent = dayObj.gate;
    $("dayNotes").value = state.notes[dayObj.day] || "";

    const checklist = $("cardChecklist");
    checklist.replaceChildren();
    let checkedCount = 0;

    dayObj.tasks.forEach((task, idx) => {
      const key = `${dayObj.day}-${idx}`;
      const isChecked = !!state.checkedTasks[key];
      if (isChecked) checkedCount += 1;

      const label = document.createElement("label");
      label.className = "check-item" + (isChecked ? " checked" : "");

      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = isChecked;
      cb.addEventListener("change", () => {
        state.checkedTasks[key] = cb.checked;
        // Auto-mark day complete if all tasks are ticked
        const allChecked = dayObj.tasks.every((_, i) => !!state.checkedTasks[`${dayObj.day}-${i}`]);
        if (allChecked) state.completedDays[dayObj.day] = true;
        save();
        renderAll();
      });

      const body = document.createElement("div");
      const badge = document.createElement("span");
      badge.className = "check-badge";
      badge.textContent = task.kind;

      const text = document.createElement("div");
      text.className = "check-text";
      text.textContent = task.text;

      body.append(badge, text);
      label.append(cb, body);
      checklist.append(label);
    });

    $("dayMiniProgress").textContent = `${checkedCount} / ${dayObj.tasks.length} done`;
  }

  function renderMapGrid() {
    const grid = $("daysGrid");
    grid.replaceChildren();
    const filtered = getFilteredDays();

    filtered.forEach((d) => {
      const isDone = !!state.completedDays[d.day];
      const doneTasks = d.tasks.filter((_, idx) => !!state.checkedTasks[`${d.day}-${idx}`]).length;

      const btn = document.createElement("button");
      btn.className = "mini-card" + (isDone ? " done" : "") + (d.day === state.activeDay ? " active" : "");
      btn.innerHTML = `
        <div class="mini-top">
          <span>DAY ${d.day} · ${d.step}</span>
          <span>${isDone ? "✓ DONE" : `${doneTasks}/${d.tasks.length}`}</span>
        </div>
        <div class="mini-title">${d.title}</div>
        <div class="mini-foot">${d.phase}</div>
      `;
      btn.addEventListener("click", () => {
        state.activeDay = d.day;
        save();
        switchView("today");
      });
      grid.append(btn);
    });
  }

  function switchView(view) {
    currentView = view;
    $("tabToday").classList.toggle("active", view === "today");
    $("tabMap").classList.toggle("active", view === "map");
    $("todayView").classList.toggle("hidden", view !== "today");
    $("mapView").classList.toggle("hidden", view !== "map");
    renderAll();
  }

  function renderAll() {
    updateGlobalStats();
    if (currentView === "today") renderTodayCard();
    else renderMapGrid();
  }

  // Event Listeners
  $("tabToday").addEventListener("click", () => switchView("today"));
  $("tabMap").addEventListener("click", () => switchView("map"));

  $("phaseFilter").addEventListener("change", (e) => {
    phaseFilter = e.target.value;
    renderAll();
  });

  $("prevDayBtn").addEventListener("click", () => {
    const filtered = getFilteredDays();
    const idx = filtered.findIndex((d) => d.day === state.activeDay);
    if (idx > 0) {
      state.activeDay = filtered[idx - 1].day;
      save();
      renderAll();
    }
  });

  $("nextDayBtn").addEventListener("click", () => {
    const filtered = getFilteredDays();
    const idx = filtered.findIndex((d) => d.day === state.activeDay);
    if (idx >= 0 && idx < filtered.length - 1) {
      state.activeDay = filtered[idx + 1].day;
      save();
      renderAll();
    }
  });

  $("toggleDayDoneBtn").addEventListener("click", () => {
    const day = state.activeDay;
    state.completedDays[day] = !state.completedDays[day];
    save();
    renderAll();
  });

  $("jumpTodayBtn").addEventListener("click", () => {
    phaseFilter = "all";
    $("phaseFilter").value = "all";
    state.activeDay = findFirstIncompleteDay();
    save();
    switchView("today");
  });

  $("dayNotes").addEventListener("input", (e) => {
    state.notes[state.activeDay] = e.target.value;
    save();
  });

  $("exportBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "yash-fde-roadmap-progress.json";
    a.click();
    URL.revokeObjectURL(url);
  });

  $("importInput").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        state = Object.assign({}, defaultState, parsed);
        save();
        renderAll();
      } catch {
        alert("Invalid progress JSON file.");
      }
    };
    reader.readAsText(file);
  });

  // Initial load: land on current activeDay
  renderAll();
})();
