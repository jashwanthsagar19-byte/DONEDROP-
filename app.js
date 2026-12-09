(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const STORAGE_KEY = "donedrop_framer_teamtick_v4";
  const THEME_KEY = "donedrop_framer_theme_v1";
  const RING_CIRCUMFERENCE = 2 * Math.PI * 56;
  const DAY = 86400000;

  // Hackathon Team Alpha (from DoneDrop: TeamTick Hack)
  const members = [
    { id: "priya", name: "Priya Patel", title: "Backend Lead", role: "Backend", initials: "PP", color: "#8b7cf6" },
    { id: "arjun", name: "Arjun Rao", title: "Frontend Lead", role: "Frontend", initials: "AR", color: "#35b8a5" },
    { id: "meera", name: "Meera Shah", title: "UI Designer", role: "Design", initials: "MS", color: "#f0a35b" },
    { id: "rahul", name: "Rahul Verma", title: "Content Lead", role: "Documentation", initials: "RV", color: "#e879a9" }
  ];

  const priorityRank = { Urgent: 4, High: 3, Medium: 2, Low: 1 };
  const priorityClass = { Urgent: "urgent", High: "high", Medium: "medium", Low: "low" };

  const dateAt = (offsetDays, hour = 18) => {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    d.setHours(hour, 0, 0, 0);
    return d.toISOString();
  };

  // 35 Preloaded Collaborative Sprint Tasks (16 original TeamTick Hack + 19 expanded sprint tasks)
  const seedDefinitions = [
    // Original 16 TeamTick Hack Tasks
    ["Design Landing Wireframe", "Create the first landing-page layout and share it for team review.", "High", "Design", "meera", 3, -2, true, ["Draft mobile wireframe", "Export Figma preview"]],
    ["Set Up GitHub Repository", "Create the repository, branch rules, and contribution guide.", "Medium", "Frontend", "arjun", 2, -3, true, ["Add branch protection", "Configure PR template"]],
    ["Build Express API", "Create the base Express server and RESTful task routes.", "Urgent", "Backend", "priya", 5, 1, false, ["Define /api/tasks routes", "Add validation middleware", "Test error handler"]],
    ["Create Brand Logo", "Prepare a crisp Framer-style SVG mark and app icon for DoneDrop.", "Low", "Design", "meera", 2, 3, true, ["Vectorize mark", "Export favicon"]],
    ["Implement Authentication", "Add sign-in validation, JWT cookies, and protected application routes.", "Urgent", "Backend", "priya", 6, 1, false, ["Hash passwords with bcrypt", "Issue HTTP-only JWT", "Protect write routes"]],
    ["Prepare Project Documentation", "Write setup steps, architecture overview, and usage notes.", "Medium", "Documentation", "rahul", 4, 2, false, ["Write quickstart", "Document API payloads"]],
    ["Build Task Card Component", "Create reusable glassmorphic task cards with priority and countdown badges.", "High", "Frontend", "arjun", 4, 0, false, ["Add checklist counter", "Bind click-to-inspect"]],
    ["Design Dashboard Icons", "Prepare consistent 1.75px stroke icons for dashboard actions.", "Low", "Design", "meera", 2, 4, true, ["Audit icon grid"]],
    ["Connect Local Storage", "Persist task changes, filters, and theme between browser sessions.", "High", "Frontend", "arjun", 3, 0, false, ["Handle quota errors", "Sync on update"]],
    ["Write API Test Cases", "Test create, update, delete, and list endpoints with edge cases.", "Medium", "Backend", "priya", 3, 3, true, ["Test 400 responses", "Verify cascade cleanup"]],
    ["Create Demo Script", "Prepare a 3-minute walkthrough for the hackathon judges presentation.", "Low", "Documentation", "rahul", 2, 5, true, ["Time live demo", "Add fallback slides"]],
    ["Responsive Mobile Layout", "Adjust the Bento grid, navbar, and task board for smaller screens.", "High", "Frontend", "arjun", 4, 2, false, ["Test 375px viewport", "Fix modal scroll"]],
    ["Add Activity Audit Log", "Record task creation, edits, checklist toggles, and completions.", "Urgent", "Backend", "priya", 4, 0, false, ["Store actor & timestamp", "Sort newest first"]],
    ["Review UI Accessibility", "Check ARIA labels, keyboard navigation, and color contrast ratios.", "Medium", "Design", "meera", 2, 4, true, ["Verify focus rings", "Check AA contrast"]],
    ["Export Sprint Summary", "Allow the team to download Markdown, CSV, or JSON sprint reports.", "Medium", "Documentation", "rahul", 3, 3, false, ["Format Markdown table", "Escape CSV quotes"]],
    ["Final Integration Testing", "Run a complete team workflow before the hackathon deadline.", "Urgent", "Frontend", "arjun", 4, 2, false, ["Test create-edit-delete", "Verify workload math"]],

    // 19 Additional Sprint Tasks (Total = 35 Tasks)
    ["Fix Checkout Validation on Mobile Safari", "Prevent viewport zoom on input focus and pin validation alerts.", "Urgent", "Frontend", "arjun", 3, -1, false, ["Set 16px input font", "Re-test iOS Safari"]],
    ["Renew Staging SSL Certificate", "Verify Cloudflare DNS challenge hook and HTTPS redirect rules.", "Urgent", "Backend", "priya", 2, -2, false, ["Verify cert expiry", "Reload reverse proxy"]],
    ["Publish Hackathon Pitch Deck", "Compile problem statement, live screenshots, and team impact metrics.", "High", "Documentation", "rahul", 4, -1, false, ["Insert Bento screenshot", "Proofread speaker notes"]],
    ["Polish Pointer-Tracking Spotlight Cards", "Fine-tune radial gradient opacity on obsidian dark and light surfaces.", "Medium", "Design", "meera", 2.5, 0, false, ["Test pointermove perf"]],
    ["Configure Rate Limiter for Public API", "Add sliding-window throttling with 429 Retry-After headers.", "High", "Backend", "priya", 3.5, 0, false, ["Set 100 req/min limit", "Add unit tests"]],
    ["Audit Lighthouse Performance Score", "Optimize font loading and asset compression to hit 95+ overall.", "Medium", "Frontend", "arjun", 2, 1, false, ["Preconnect Google Fonts", "Check CLS score"]],
    ["Design Empty State & Error Illustrations", "Create minimalist geometric glyphs for zero-result filters.", "Low", "Design", "meera", 2, 2, false, []],
    ["Write Onboarding Tooltip Copy", "Highlight keyboard shortcuts (N, /, Esc) and quick demo fill.", "Low", "Documentation", "rahul", 1.5, 2, false, []],
    ["Implement Subtask Drag Reordering", "Allow reordering checklist items inside the task creation modal.", "Medium", "Frontend", "arjun", 3, 3, false, ["Add keyboard reorder"]],
    ["Set Up Automated Nightly DB Snapshots", "Schedule daily backups with 14-day retention and alert webhook.", "High", "Backend", "priya", 3, 3, false, ["Test restore script"]],
    ["Create OpenGraph Social Preview Cards", "Export 1200x630 launch graphics for GitHub and hackathon portal.", "Medium", "Design", "meera", 2, 4, false, ["Dark variant", "Light variant"]],
    ["Document Webhook Event Payloads", "Add sample JSON payloads and signature verification snippets.", "Medium", "Documentation", "rahul", 3, 4, false, []],
    ["Optimize Confetti Canvas Frame Rate", "Ensure particle animation clears cleanly and skips reduced-motion.", "Low", "Frontend", "arjun", 1.5, 5, false, []],
    ["Benchmark Query Latency Under Load", "Simulate 200 concurrent sprint board updates and log p95 latency.", "High", "Backend", "priya", 4, 5, false, []],
    ["Build Dark & Light Theme Token Guide", "Document CSS custom properties for future contributors.", "Low", "Design", "meera", 2, 6, true, ["List surface tokens", "List priority colors"]],
    ["Draft Post-Hackathon Roadmap v2", "Outline real-time WebSocket sync, Slack alerts, and calendar export.", "Low", "Documentation", "rahul", 2.5, 6, false, []],
    ["Verify Keyboard Shortcuts Across Browsers", "Test N, /, and Escape bindings in Chrome, Firefox, and Edge.", "Medium", "Frontend", "arjun", 1.5, -1, true, ["Verify input guard"]],
    ["Configure CORS & Security Headers", "Add Helmet defaults and strict origin allowlist for production.", "High", "Backend", "priya", 2, -2, true, ["Enable HSTS", "Verify CSP"]],
    ["Compile Judge Q&A FAQ Sheet", "Prepare concise answers on architecture, scalability, and UX choices.", "Medium", "Documentation", "rahul", 2, 1, true, ["Review with team"]]
  ];

  function makeSeed() {
    const now = Date.now();
    return seedDefinitions.map((t, i) => ({
      id: `task-${i + 1}`,
      title: t[0],
      description: t[1],
      priority: t[2],
      role: t[3],
      assignee: t[4],
      hours: t[5],
      dueDate: dateAt(t[6]),
      completed: t[7],
      subtasks: (t[8] || []).map((st, idx) => ({
        id: `sub-${i + 1}-${idx + 1}`,
        title: st,
        done: t[7] ? true : idx === 0 && i % 3 === 0
      })),
      createdAt: new Date(now - (seedDefinitions.length - i) * 7200000).toISOString(),
      updatedAt: new Date(now - (seedDefinitions.length - i) * 3600000).toISOString(),
      logs: [
        ...(t[7] ? [{ action: "completed", by: getMember(t[4]).name, at: new Date(now - (seedDefinitions.length - i) * 1800000).toISOString() }] : []),
        { action: "created", by: "Team Admin", at: new Date(now - (seedDefinitions.length - i) * 7200000).toISOString() }
      ]
    }));
  }

  let tasks = loadTasks();
  let activeTab = "all";
  let currentTaskId = null;
  let editingSubtasks = [];
  let exportType = "markdown";
  let lastSnapshot = null;
  let toastTimer = null;

  function loadTasks() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return Array.isArray(saved) && saved.length ? saved : makeSeed();
    } catch {
      return makeSeed();
    }
  }

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (err) {
      console.warn("Storage write failed:", err);
    }
  }

  function escapeHTML(val = "") {
    return String(val).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[ch]));
  }

  function getMember(id) {
    return members.find((m) => m.id === id) || members[0];
  }

  function logAction(task, action) {
    task.logs = task.logs || [];
    task.logs.unshift({ action, by: "You", at: new Date().toISOString() });
    task.updatedAt = new Date().toISOString();
  }

  function dueInfo(task) {
    if (task.completed) return { label: "Completed", className: "done" };
    const diff = new Date(task.dueDate).getTime() - Date.now();
    if (Number.isNaN(diff)) return { label: "No deadline", className: "" };
    if (diff < 0) return { label: "Overdue", className: "overdue" };
    if (diff < DAY && new Date(task.dueDate).toDateString() === new Date().toDateString()) {
      return { label: "Due today", className: "today" };
    }
    if (diff < DAY) return { label: "Due soon", className: "today" };
    const days = Math.ceil(diff / DAY);
    return { label: `${days}d left`, className: "" };
  }

  function formatDate(val) {
    if (!val) return "Not set";
    const d = new Date(val);
    if (Number.isNaN(d.getTime())) return "Not set";
    return new Intl.DateTimeFormat(undefined, {
      month: "short", day: "numeric", year: "numeric",
      hour: "numeric", minute: "2-digit"
    }).format(d);
  }

  function toLocalInput(iso) {
    const d = new Date(iso);
    const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 16);
  }

  // Spotlight hover effect
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  // Confetti burst
  const canvas = $("confetti-canvas");
  const ctx = canvas.getContext("2d");
  let particles = [];
  let animating = false;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  function launchConfetti(x, y) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const palette = ["#0099ff", "#8b7cf6", "#35b8a5", "#f0a35b", "#e879a9"];
    for (let i = 0; i < 24; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.4 + Math.random() * 5;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.2,
        size: 3.5 + Math.random() * 3.8,
        color: palette[Math.floor(Math.random() * palette.length)],
        alpha: 1
      });
    }
    if (!animating) {
      animating = true;
      requestAnimationFrame(tickConfetti);
    }
  }

  function tickConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter((p) => p.alpha > 0.02);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.16;
      p.alpha -= 0.025;
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.size, p.size);
    }
    ctx.globalAlpha = 1;
    if (particles.length) requestAnimationFrame(tickConfetti);
    else animating = false;
  }

  // Toast with optional Undo
  function showToast(msg, allowUndo = false) {
    clearTimeout(toastTimer);
    $("toast-message").textContent = msg;
    $("toast-undo").classList.toggle("hidden", !allowUndo);
    $("toast").classList.remove("hidden");
    toastTimer = setTimeout(() => $("toast").classList.add("hidden"), 3800);
  }

  $("toast-undo").addEventListener("click", () => {
    if (!lastSnapshot) return;
    tasks = lastSnapshot;
    lastSnapshot = null;
    persist();
    renderAll();
    $("toast").classList.add("hidden");
  });

  // Team Strip (quick filter by member)
  function renderTeamStrip() {
    const selected = $("filter-assignee")?.value || "all";
    $("team-strip").innerHTML = members.map((m) => `
      <button type="button" class="team-pill ${selected === m.id ? "active" : ""}" data-team-filter="${m.id}" title="Filter tasks assigned to ${escapeHTML(m.name)}">
        <span class="member-avatar" style="--avatar-color:${m.color}">${m.initials}</span>
        <span class="team-pill-meta">
          <strong>${escapeHTML(m.name)}</strong>
          <small>${escapeHTML(m.title)}</small>
        </span>
      </button>
    `).join("");
  }

  function populateMemberSelects() {
    const options = members.map((m) => `<option value="${m.id}">${escapeHTML(m.name)} — ${escapeHTML(m.role)}</option>`).join("");
    $("form-assignee").innerHTML = options;
    $("filter-assignee").innerHTML = `<option value="all">All Team Members</option>${options}`;
  }

  function visibleTasks() {
    const query = ($("search-input")?.value || "").trim().toLowerCase();
    const priority = $("filter-priority")?.value || "all";
    const role = $("filter-role")?.value || "all";
    const assignee = $("filter-assignee")?.value || "all";
    const sort = $("sort-tasks")?.value || "priority";

    const result = tasks.filter((task) => {
      const member = getMember(task.assignee);
      const due = dueInfo(task);
      const matchesTab =
        activeTab === "all" ||
        (activeTab === "pending" && !task.completed) ||
        (activeTab === "completed" && task.completed) ||
        (activeTab === "high-priority" && !task.completed && ["Urgent", "High"].includes(task.priority)) ||
        (activeTab === "overdue" && !task.completed && due.className === "overdue");

      const hay = `${task.title} ${task.description} ${task.role} ${member.name} ${member.title}`.toLowerCase();
      return matchesTab &&
        (priority === "all" || task.priority === priority) &&
        (role === "all" || task.role === role) &&
        (assignee === "all" || task.assignee === assignee) &&
        (!query || hay.includes(query));
    });

    result.sort((a, b) => {
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
      if (sort === "dueDate") return new Date(a.dueDate) - new Date(b.dueDate);
      if (sort === "estimatedHours") return (b.hours || 0) - (a.hours || 0);
      if (sort === "title") return a.title.localeCompare(b.title);
      return (priorityRank[b.priority] - priorityRank[a.priority]) || (new Date(a.dueDate) - new Date(b.dueDate));
    });
    return result;
  }

  function updateAnalytics() {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    const pending = total - completed;
    const pct = total ? Math.round((completed / total) * 100) : 0;

    const invested = tasks.filter((t) => t.completed).reduce((s, t) => s + (Number(t.hours) || 0), 0);
    const totalHours = tasks.reduce((s, t) => s + (Number(t.hours) || 0), 0);
    const overdue = tasks.filter((t) => !t.completed && dueInfo(t).className === "overdue").length;
    const today = tasks.filter((t) => !t.completed && dueInfo(t).className === "today").length;
    const urgent = tasks.filter((t) => !t.completed && t.priority === "Urgent").length;
    const highPriority = tasks.filter((t) => !t.completed && ["Urgent", "High"].includes(t.priority)).length;

    $("progress-ring-fill").style.strokeDashoffset = RING_CIRCUMFERENCE - (pct / 100) * RING_CIRCUMFERENCE;
    $("ring-percent").textContent = `${pct}%`;
    $("ring-fraction").textContent = `${completed} / ${total}`;
    $("completion-badge").textContent = `${pct}% Done`;
    $("nav-summary-text").textContent = `Hackathon Team Alpha · ${pct}% shipped`;

    if (total === 0) {
      $("momentum-title").textContent = "Clean slate";
      $("momentum-sub").textContent = "Add sprint tasks to start tracking team velocity.";
    } else if (pct === 100) {
      $("momentum-title").textContent = "Sprint shipped!";
      $("momentum-sub").textContent = `All ${total} tasks (${totalHours}h) completed by Hackathon Team Alpha.`;
    } else if (overdue > 0) {
      $("momentum-title").textContent = "Blockers detected";
      $("momentum-sub").textContent = `${overdue} overdue & ${urgent} urgent task${urgent === 1 ? "" : "s"} need immediate team focus.`;
    } else {
      $("momentum-title").textContent = "Strong sprint pace";
      $("momentum-sub").textContent = `${completed} of ${total} tasks done · ${invested}h of ${totalHours}h logged.`;
    }

    $("stat-pending-count").textContent = `${pending} Tasks`;
    $("stat-hours-metric").textContent = `${invested}h / ${totalHours}h`;
    $("stat-alerts-metric").textContent = `${overdue} Overdue · ${today} Today`;
    $("stat-urgent-metric").textContent = `${urgent} Urgent`;

    $("tab-count-all").textContent = total;
    $("tab-count-pending").textContent = pending;
    $("tab-count-completed").textContent = completed;
    $("tab-count-urgent").textContent = highPriority;
    $("tab-count-overdue").textContent = overdue;

    ["Urgent", "High", "Medium", "Low"].forEach((level) => {
      const key = level.toLowerCase();
      const group = tasks.filter((t) => t.priority === level);
      const groupDone = group.filter((t) => t.completed).length;
      const ratio = group.length ? Math.round((groupDone / group.length) * 100) : 0;
      $(`count-${key}`).textContent = `${groupDone}/${group.length}`;
      $(`bar-${key}`).style.width = `${ratio}%`;
    });
  }

  function renderWorkload() {
    const totals = members.map((member) => {
      const assigned = tasks.filter((t) => t.assignee === member.id);
      const doneCount = assigned.filter((t) => t.completed).length;
      const hours = assigned.reduce((sum, t) => sum + (Number(t.hours) || 0), 0);
      return { member, count: assigned.length, doneCount, hours };
    });
    const maxHours = Math.max(1, ...totals.map((x) => x.hours));

    $("workload-bars-container").innerHTML = totals.map(({ member, count, doneCount, hours }) => `
      <div class="workload-member">
        <div class="workload-member-head">
          <span class="member-avatar" style="--avatar-color:${member.color}">${member.initials}</span>
          <div>
            <strong>${escapeHTML(member.name)}</strong>
            <small>${escapeHTML(member.title)}</small>
          </div>
        </div>
        <div class="workload-stats">
          <span>${doneCount}/${count} done</span>
          <b>${hours}h est.</b>
        </div>
        <div class="workload-track">
          <span style="width:${Math.round((hours / maxHours) * 100)}%;background:${member.color}"></span>
        </div>
      </div>
    `).join("");
  }

  function renderBoard() {
    const shown = visibleTasks();
    $("rendered-tasks-count").textContent = `Showing ${shown.length} of ${tasks.length} tasks`;
    $("empty-state").classList.toggle("hidden", shown.length !== 0);

    $("tasks-grid").innerHTML = shown.map((task) => {
      const member = getMember(task.assignee);
      const due = dueInfo(task);
      const subtasks = task.subtasks || [];
      const doneSubs = subtasks.filter((s) => s.done).length;
      const duePillClass = due.className ? `pill-${due.className}` : "";

      return `
        <article class="task-card ${task.completed ? "is-completed" : ""}" data-task-id="${escapeHTML(task.id)}">
          <div class="task-card-top">
            <button type="button" class="check-circle" data-toggle-id="${escapeHTML(task.id)}" aria-label="Toggle task complete">
              ${task.completed ? "✓" : ""}
            </button>
            <span class="pill-tag pill-${priorityClass[task.priority] || "medium"}">${escapeHTML(task.priority)}</span>
            <span class="pill-tag">${escapeHTML(task.role)}</span>
            <button type="button" class="task-more-btn" data-open-task="${escapeHTML(task.id)}" aria-label="Inspect task">•••</button>
          </div>

          <button type="button" class="task-title-btn" data-open-task="${escapeHTML(task.id)}">
            <h3 class="task-card-title">${escapeHTML(task.title)}</h3>
          </button>

          <p class="task-card-desc">${escapeHTML(task.description || "No description provided.")}</p>

          ${subtasks.length ? `
            <div class="subtask-mini">
              <span>Checklist</span>
              <strong>${doneSubs}/${subtasks.length}</strong>
            </div>` : ""}

          <div class="task-card-footer">
            <div class="task-assignee">
              <span class="member-avatar" style="--avatar-color:${member.color}">${member.initials}</span>
              <div>
                <strong>${escapeHTML(member.name)}</strong>
                <small>${Number(task.hours) || 0}h est.</small>
              </div>
            </div>
            <span class="pill-tag ${duePillClass}" data-countdown-badge>${escapeHTML(due.label)}</span>
          </div>
        </article>
      `;
    }).join("");

    const changed = activeTab !== "all" ||
      $("search-input").value ||
      $("filter-priority").value !== "all" ||
      $("filter-role").value !== "all" ||
      $("filter-assignee").value !== "all";
    $("btn-reset-filters").classList.toggle("hidden", !changed);
    renderTeamStrip();
  }

  function renderAll() {
    updateAnalytics();
    renderWorkload();
    renderBoard();
  }

  // Modals & Form Logic
  function showModal(id) { $(id)?.classList.remove("hidden"); }
  function hideModal(id) { $(id)?.classList.add("hidden"); }

  function renderFormSubtasks() {
    $("form-subtasks-list").innerHTML = editingSubtasks.map((s, idx) => `
      <div class="form-subtask-item">
        <span>${escapeHTML(s.title)}</span>
        <button type="button" data-remove-subtask="${idx}" aria-label="Remove subtask">×</button>
      </div>
    `).join("");
    $("form-subtasks-count").textContent = `${editingSubtasks.length} item${editingSubtasks.length === 1 ? "" : "s"}`;
  }

  function resetForm() {
    $("task-form").reset();
    $("form-task-id").value = "";
    $("form-hours").value = "3";
    $("form-priority").value = "Medium";
    $("form-role").value = "Backend";
    $("form-due-date").value = toLocalInput(dateAt(1));
    $("modal-task-form-title").textContent = "Create New Task";
    $("btn-submit-label").textContent = "Save Task";
    $("err-title").classList.add("hidden");
    $("err-due-date").classList.add("hidden");
    editingSubtasks = [];
    renderFormSubtasks();
  }

  function openCreate() {
    resetForm();
    showModal("modal-task-form");
    $("form-title").focus();
  }

  function openEdit(task) {
    resetForm();
    $("form-task-id").value = task.id;
    $("form-title").value = task.title;
    $("form-description").value = task.description || "";
    $("form-priority").value = task.priority;
    $("form-role").value = task.role;
    $("form-assignee").value = task.assignee;
    $("form-hours").value = task.hours;
    $("form-due-date").value = toLocalInput(task.dueDate);
    editingSubtasks = (task.subtasks || []).map((s) => ({ ...s }));
    renderFormSubtasks();
    $("modal-task-form-title").textContent = "Edit Task";
    $("btn-submit-label").textContent = "Update Task";
    hideModal("modal-task-detail");
    showModal("modal-task-form");
  }

  function openDetail(task) {
    currentTaskId = task.id;
    const member = getMember(task.assignee);
    const due = dueInfo(task);

    $("detail-priority-badge").textContent = task.priority;
    $("detail-priority-badge").className = `pill-tag pill-${priorityClass[task.priority] || "medium"}`;
    $("detail-role-badge").textContent = task.role;
    $("detail-countdown-badge").textContent = due.label;
    $("detail-countdown-badge").className = `pill-tag ${due.className ? `pill-${due.className}` : ""}`;

    $("detail-task-title").textContent = task.title;
    $("detail-task-description").textContent = task.description || "No description provided.";
    $("detail-member-avatar").textContent = member.initials;
    $("detail-member-avatar").style.setProperty("--avatar-color", member.color);
    $("detail-member-name").textContent = member.name;
    $("detail-member-role").textContent = member.title;
    $("detail-task-hours").textContent = `${task.hours} Hours`;
    $("detail-task-deadline").textContent = formatDate(task.dueDate);
    $("detail-task-status").textContent = task.completed ? "Completed" : "Pending";
    $("btn-toggle-complete-label").textContent = task.completed ? "Mark Active" : "Mark Complete";

    const subs = task.subtasks || [];
    $("detail-subtasks-progress").textContent = `${subs.filter((s) => s.done).length}/${subs.length}`;
    $("detail-subtasks-container").innerHTML = subs.length
      ? subs.map((s, i) => `
          <label class="detail-subtask-item">
            <input type="checkbox" data-detail-subtask="${i}" ${s.done ? "checked" : ""} />
            <span>${escapeHTML(s.title)}</span>
          </label>`).join("")
      : `<p class="muted-empty">No checklist items added.</p>`;

    $("detail-logs-container").innerHTML = (task.logs || []).map((log) => `
      <div class="detail-log-item">
        <strong>${escapeHTML(log.action)}</strong>
        <span>${escapeHTML(log.by)} · ${formatDate(log.at)}</span>
      </div>
    `).join("");

    showModal("modal-task-detail");
  }

  function saveTask(e) {
    e.preventDefault();
    const title = $("form-title").value.trim();
    const dueVal = $("form-due-date").value;
    const hours = Number($("form-hours").value);

    $("err-title").classList.toggle("hidden", Boolean(title));
    if (!title) { $("form-title").focus(); return; }
    const validDue = dueVal && !Number.isNaN(new Date(dueVal).getTime());
    $("err-due-date").classList.toggle("hidden", validDue);
    if (!validDue) return;
    if (!Number.isFinite(hours) || hours <= 0) {
      showToast("Enter a valid number of estimated hours.");
      return;
    }

    const id = $("form-task-id").value;
    const fields = {
      title,
      description: $("form-description").value.trim(),
      priority: $("form-priority").value,
      role: $("form-role").value,
      assignee: $("form-assignee").value,
      hours,
      dueDate: new Date(dueVal).toISOString(),
      subtasks: editingSubtasks
    };

    if (id) {
      const task = tasks.find((t) => t.id === id);
      if (!task) return;
      Object.assign(task, fields);
      logAction(task, "edited");
      showToast("Task updated");
    } else {
      tasks.unshift({
        id: `task-${Date.now()}`,
        ...fields,
        completed: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        logs: [{ action: "created", by: "You", at: new Date().toISOString() }]
      });
      showToast("Task added to Hackathon Team Alpha");
    }

    persist();
    hideModal("modal-task-form");
    renderAll();
  }

  function toggleComplete(id, clickEl = null) {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    task.completed = !task.completed;
    logAction(task, task.completed ? "completed" : "reopened");
    if (task.completed && clickEl) {
      const rect = clickEl.getBoundingClientRect();
      launchConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2);
    }
    persist();
    renderAll();
    showToast(task.completed ? "Dropped into done!" : "Task reopened");
    if (!$("modal-task-detail").classList.contains("hidden") && currentTaskId === id) {
      openDetail(task);
    }
  }

  function deleteCurrentTask() {
    const task = tasks.find((t) => t.id === currentTaskId);
    if (!task) return;
    lastSnapshot = JSON.parse(JSON.stringify(tasks));
    tasks = tasks.filter((t) => t.id !== currentTaskId);
    persist();
    hideModal("modal-task-detail");
    renderAll();
    showToast(`Deleted "${task.title}"`, true);
  }

  function renderAudit() {
    const entries = tasks
      .flatMap((task) => (task.logs || []).map((log) => ({ ...log, taskTitle: task.title })))
      .sort((a, b) => new Date(b.at) - new Date(a.at));

    $("audit-trail-list").innerHTML = entries.length
      ? entries.map((entry) => `
          <div class="audit-item">
            <span class="audit-dot"></span>
            <div>
              <strong>${escapeHTML(entry.action)}</strong>
              <p>${escapeHTML(entry.taskTitle)}</p>
              <small>${escapeHTML(entry.by)} · ${formatDate(entry.at)}</small>
            </div>
          </div>`).join("")
      : `<p class="muted-empty">No activity recorded yet.</p>`;
  }

  // Export Builders (Markdown, CSV, JSON)
  function makeMarkdown() {
    const completed = tasks.filter((t) => t.completed).length;
    const totalHours = tasks.reduce((s, t) => s + (Number(t.hours) || 0), 0);
    const lines = [
      "# DoneDrop: TeamTick Hack — Sprint Summary", "",
      `- Generated: ${new Date().toLocaleString()}`,
      `- Team: Hackathon Team Alpha (Priya Patel, Arjun Rao, Meera Shah, Rahul Verma)`,
      `- Total Tasks: ${tasks.length} (${completed} Completed · ${tasks.length - completed} Remaining)`,
      `- Progress: ${tasks.length ? Math.round((completed / tasks.length) * 100) : 0}%`,
      `- Total Estimated Effort: ${totalHours}h`, "",
      "| Task | Status | Priority | Role | Assignee | Due Date | Hours |",
      "|---|---|---|---|---|---|---:|"
    ];
    tasks.forEach((t) => {
      lines.push(`| ${t.title.replace(/\|/g, "\\|")} | ${t.completed ? "Completed" : "Active"} | ${t.priority} | ${t.role} | ${getMember(t.assignee).name} | ${formatDate(t.dueDate)} | ${t.hours} |`);
    });
    return lines.join("\n");
  }

  function makeCSV() {
    const rows = [["Task", "Description", "Status", "Priority", "Role", "Assignee", "Due Date", "Estimated Hours"]];
    tasks.forEach((t) => {
      rows.push([t.title, t.description, t.completed ? "Completed" : "Active", t.priority, t.role, getMember(t.assignee).name, formatDate(t.dueDate), t.hours]);
    });
    return rows.map((row) => row.map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`).join(",")).join("\r\n");
  }

  function getExportPayload() {
    if (exportType === "markdown") return { content: makeMarkdown(), mime: "text/markdown", ext: "md" };
    if (exportType === "csv") return { content: makeCSV(), mime: "text/csv", ext: "csv" };
    return { content: JSON.stringify(tasks, null, 2), mime: "application/json", ext: "json" };
  }

  function updateExportPreview() {
    const { content, ext } = getExportPayload();
    $("export-preview-content").textContent = content;
    $("btn-download-label").textContent = `Download .${ext}`;
  }

  function resetFilters() {
    activeTab = "all";
    document.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === "all"));
    $("search-input").value = "";
    $("btn-clear-search").classList.add("hidden");
    $("filter-priority").value = "all";
    $("filter-role").value = "all";
    $("filter-assignee").value = "all";
    $("sort-tasks").value = "priority";
    renderBoard();
  }

  // Theme
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    $("theme-icon").textContent = theme === "dark" ? "☀" : "☾";
    localStorage.setItem(THEME_KEY, theme);
  }

  function bindEvents() {
    $("btn-open-create-modal").addEventListener("click", openCreate);
    $("btn-close-task-form").addEventListener("click", () => hideModal("modal-task-form"));
    $("btn-cancel-task-form").addEventListener("click", () => hideModal("modal-task-form"));
    $("task-form").addEventListener("submit", saveTask);

    $("btn-close-task-detail").addEventListener("click", () => hideModal("modal-task-detail"));
    $("btn-delete-task").addEventListener("click", deleteCurrentTask);
    $("btn-edit-current-task").addEventListener("click", () => {
      const task = tasks.find((t) => t.id === currentTaskId);
      if (task) openEdit(task);
    });
    $("btn-toggle-complete-detail").addEventListener("click", (e) => toggleComplete(currentTaskId, e.currentTarget));

    // Team strip quick filter
    $("team-strip").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-team-filter]");
      if (!btn) return;
      const memberId = btn.dataset.teamFilter;
      $("filter-assignee").value = $("filter-assignee").value === memberId ? "all" : memberId;
      renderBoard();
    });

    // Tabs & Filters
    document.querySelectorAll(".seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.dataset.tab;
        document.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderBoard();
      });
    });

    ["search-input", "filter-priority", "filter-role", "filter-assignee", "sort-tasks"].forEach((id) => {
      $(id).addEventListener(id === "search-input" ? "input" : "change", () => {
        if (id === "search-input") $("btn-clear-search").classList.toggle("hidden", !$(id).value);
        renderBoard();
      });
    });

    $("btn-clear-search").addEventListener("click", () => {
      $("search-input").value = "";
      $("btn-clear-search").classList.add("hidden");
      renderBoard();
    });
    $("btn-reset-filters").addEventListener("click", resetFilters);
    $("btn-empty-reset").addEventListener("click", resetFilters);

    // Task grid interactions
    $("tasks-grid").addEventListener("click", (e) => {
      const toggleBtn = e.target.closest("[data-toggle-id]");
      if (toggleBtn) {
        toggleComplete(toggleBtn.dataset.toggleId, toggleBtn);
        return;
      }
      const openBtn = e.target.closest("[data-open-task]");
      if (openBtn) {
        const task = tasks.find((t) => t.id === openBtn.dataset.openTask);
        if (task) openDetail(task);
      }
    });

    // Form subtasks
    $("btn-add-subtask-item").addEventListener("click", () => {
      const input = $("input-new-subtask");
      const title = input.value.trim();
      if (!title) return;
      editingSubtasks.push({ id: `sub-${Date.now()}`, title, done: false });
      input.value = "";
      renderFormSubtasks();
    });
    $("input-new-subtask").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        $("btn-add-subtask-item").click();
      }
    });
    $("form-subtasks-list").addEventListener("click", (e) => {
      const rm = e.target.closest("[data-remove-subtask]");
      if (!rm) return;
      editingSubtasks.splice(Number(rm.dataset.removeSubtask), 1);
      renderFormSubtasks();
    });

    // Detail subtasks toggle
    $("detail-subtasks-container").addEventListener("change", (e) => {
      if (!e.target.matches("[data-detail-subtask]")) return;
      const task = tasks.find((t) => t.id === currentTaskId);
      if (!task) return;
      const sub = task.subtasks[Number(e.target.dataset.detailSubtask)];
      if (sub) {
        sub.done = e.target.checked;
        logAction(task, "updated checklist");
        persist();
        openDetail(task);
        renderBoard();
      }
    });

    // Workload, Audit, Export, Import, Reset
    $("btn-workload-toggle").addEventListener("click", () => $("workload-section").classList.toggle("hidden"));
    $("btn-close-workload").addEventListener("click", () => $("workload-section").classList.add("hidden"));

    $("btn-audit-drawer").addEventListener("click", () => {
      renderAudit();
      showModal("drawer-audit");
    });
    $("btn-close-audit-drawer").addEventListener("click", () => hideModal("drawer-audit"));

    $("btn-export-sprint").addEventListener("click", () => {
      exportType = "markdown";
      document.querySelectorAll(".export-tab").forEach((t) => t.classList.toggle("active", t.dataset.export === exportType));
      updateExportPreview();
      showModal("modal-export-sprint");
    });
    $("btn-close-export").addEventListener("click", () => hideModal("modal-export-sprint"));
    document.querySelectorAll(".export-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        exportType = tab.dataset.export;
        document.querySelectorAll(".export-tab").forEach((x) => x.classList.toggle("active", x === tab));
        updateExportPreview();
      });
    });

    $("btn-download-export").addEventListener("click", () => {
      const { content, mime, ext } = getExportPayload();
      const blob = new Blob([content], { type: `${mime};charset=utf-8` });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `donedrop-teamtick-sprint.${ext}`;
      a.click();
      URL.revokeObjectURL(url);
      showToast(`Downloaded .${ext} report`);
    });

    $("btn-copy-export").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText($("export-preview-content").textContent);
        showToast("Copied to clipboard");
      } catch {
        showToast("Clipboard unavailable");
      }
    });

    $("import-input").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!Array.isArray(parsed)) throw new Error("Invalid");
          tasks = parsed;
          persist();
          renderAll();
          showToast(`Imported ${tasks.length} tasks`);
        } catch {
          showToast("Invalid JSON file");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    $("btn-demo-quick-fill").addEventListener("click", () => {
      $("form-title").value = "Integrate Stripe Webhooks";
      $("form-description").value = "Connect webhook events, validate incoming signatures, and test the payment flow.";
      $("form-priority").value = "Urgent";
      $("form-role").value = "Backend";
      $("form-assignee").value = "priya";
      $("form-hours").value = "4";
      $("form-due-date").value = toLocalInput(dateAt(1));
      editingSubtasks = [
        { id: `sub-${Date.now()}-1`, title: "Verify Stripe webhook secret", done: false },
        { id: `sub-${Date.now()}-2`, title: "Handle checkout.session.completed", done: false }
      ];
      renderFormSubtasks();
      $("form-title").focus();
    });

    $("btn-reset-demo").addEventListener("click", () => {
      if (!window.confirm("Reset the board to the 35-task Hackathon Team Alpha demo?")) return;
      tasks = makeSeed();
      persist();
      resetFilters();
      renderAll();
      showToast("Demo board reset to 35 tasks");
    });

    $("theme-toggle").addEventListener("click", () => {
      const curr = document.documentElement.getAttribute("data-theme");
      applyTheme(curr === "dark" ? "light" : "dark");
    });

    document.querySelectorAll(".modal-backdrop, .drawer-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) backdrop.classList.add("hidden");
      });
    });

    // Keyboard shortcuts: N = new task, / = search, Esc = close overlays
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        ["modal-task-form", "modal-task-detail", "modal-export-sprint", "drawer-audit"].forEach(hideModal);
        return;
      }
      const tag = document.activeElement.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "/") {
        e.preventDefault();
        $("search-input").focus();
      } else if (e.key.toLowerCase() === "n") {
        e.preventDefault();
        openCreate();
      }
    });
  }

  function init() {
    applyTheme(localStorage.getItem(THEME_KEY) || "dark");
    populateMemberSelects();
    bindEvents();
    renderAll();
    persist();

    // Refresh live countdown badges every minute
    window.setInterval(() => {
      updateAnalytics();
      document.querySelectorAll("#tasks-grid [data-task-id]").forEach((card) => {
        const task = tasks.find((t) => t.id === card.dataset.taskId);
        const badge = card.querySelector("[data-countdown-badge]");
        if (task && badge) {
          const due = dueInfo(task);
          badge.textContent = due.label;
          badge.className = `pill-tag ${due.className ? `pill-${due.className}` : ""}`;
        }
      });
    }, 60000);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
