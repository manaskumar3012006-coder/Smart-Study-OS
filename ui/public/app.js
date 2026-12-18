/* =========================================================
   SMART STUDY OS — INTERACTIVE COMMAND CENTER (app.js)
   ========================================================= */

(() => {
  'use strict';

  // ---------- Inline SVG Icons ----------
  const ICONS = {
    grid: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/></svg>`,
    tasks: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/></svg>`,
    calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/></svg>`,
    radar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12l5-5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4M12 16h.01"/></svg>`,
    chart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M8 16v-5M13 16V8M18 16v-3"/></svg>`,
    heap: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2.5"/><circle cx="6" cy="17" r="2.5"/><circle cx="18" cy="17" r="2.5"/><path d="M10.8 7.2L7.2 14.8M13.2 7.2l3.6 7.6"/></svg>`,
    queue: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="5" height="12" rx="1"/><rect x="10" y="6" width="5" height="12" rx="1"/><path d="M17 12h4m-2-2l2 2-2 2"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>`,
    undo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14L4 9l5-5"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg>`,
    redo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14l5-5-5-5"/><path d="M4 20v-7a4 4 0 0 1 4-4h12"/></svg>`,
    sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`,
    x: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>`,
    edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>`,
    sort: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h13M3 12h9M3 18h5M17 6v12m0 0l-3-3m3 3l3-3"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
    refresh: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 4v6h-6M1 20v-6h6"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>`,
    menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`,
    alert: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/></svg>`,
    coffee: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8zM6 1v3M10 1v3M14 1v3"/></svg>`,
    list: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>`,
    kanban: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="5" height="16" rx="1"/><rect x="10" y="4" width="5" height="10" rx="1"/><rect x="17" y="4" width="4" height="13" rx="1"/></svg>`,
    flame: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
    layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  };

  function icon(name) {
    return ICONS[name] || '';
  }

  function hydrateIcons(root = document) {
    root.querySelectorAll('[data-icon]').forEach((el) => {
      el.innerHTML = icon(el.getAttribute('data-icon'));
    });
  }

  // ---------- View Metadata ----------
  const VIEW_META = {
    overview: { title: 'Overview', sub: 'Live academic intelligence & task orchestration' },
    tasks: { title: 'All Tasks', sub: 'Manage, filter, search & merge-sort your coursework' },
    planner: { title: 'Study Planner', sub: 'Greedy Priority-Queue session scheduler with break reminders' },
    radar: { title: 'Academic Crisis Radar', sub: 'Workload deficit, deadline collisions & recovery planning' },
    risk: { title: 'Deadline Risk Detector', sub: 'Real-time urgency countdowns & automatic priority grading' },
    analytics: { title: 'Productivity Analytics', sub: 'Completion velocity, subject workload & smart recommendations' },
    oops: { title: 'OOP Architecture', sub: '9 Object-Oriented concepts mapped directly to your C++ headers' },
    classes: { title: 'Class & Objects', sub: 'UML class cards, composition map & live encapsulated Task objects' },
    priority: { title: 'PriorityQueue Object', sub: 'Interactive CustomPriorityQueue encapsulation & ordering view' },
    queue: { title: 'PendingQueue Object', sub: 'FIFO PendingQueue object processing pipeline' },
  };

  // ---------- App State ----------
  const store = {
    view: 'overview',
    data: null,
    studyHours: Number(localStorage.getItem('ssos_studyHours')) || 6,
    dailyStudyHours: Number(localStorage.getItem('ssos_dailyHours')) || 4,
    taskLayout: localStorage.getItem('ssos_taskLayout') || 'list',
    statusFilter: 'all',
    subjectFilter: 'ALL',
    searchQuery: '',
    searchMode: 'linear', // 'linear' | 'binary'
    searchField: 'all',
    searchMeta: null,
    selectedHeapIndex: 0,
    selectedClassIdx: 0,
    pendingDeleteId: null,
    searchDebounceTimer: null,
    subjectColors: ['#6366f1', '#10b981', '#f59e0b', '#38bdf8', '#f43f5e', '#a78bfa', '#14b8a6', '#fb923c'],
  };

  // ---------- Helpers ----------
  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function priorityClass(p) {
    switch (Number(p)) {
      case 4: return 'critical';
      case 3: return 'high';
      case 2: return 'medium';
      default: return 'low';
    }
  }

  function priorityLabel(p) {
    switch (Number(p)) {
      case 4: return 'Critical';
      case 3: return 'High';
      case 2: return 'Medium';
      default: return 'Low';
    }
  }

  function riskColorVar(level) {
    const u = String(level || '').toUpperCase();
    if (u.includes('OVERDUE') || u.includes('CRITICAL')) return 'var(--critical)';
    if (u.includes('HIGH')) return 'var(--high)';
    if (u.includes('MODERATE') || u.includes('MEDIUM')) return 'var(--medium)';
    return 'var(--low)';
  }

  function subjectColor(subject) {
    if (!subject) return store.subjectColors[0];
    let hash = 0;
    for (let i = 0; i < subject.length; i++) hash = (hash * 31 + subject.charCodeAt(i)) >>> 0;
    return store.subjectColors[hash % store.subjectColors.length];
  }

  function formatCountdownParts(deadlineEpochMs) {
    if (deadlineEpochMs == null) return { overdue: false, d: '00', h: '00', m: '00', s: '00', text: 'No deadline' };
    const diffSec = Math.floor((deadlineEpochMs - Date.now()) / 1000);
    if (diffSec < 0) {
      const abs = Math.abs(diffSec);
      const d = Math.floor(abs / 86400);
      const h = Math.floor((abs % 86400) / 3600);
      const m = Math.floor((abs % 3600) / 60);
      return { overdue: true, d: '00', h: '00', m: '00', s: '00', text: `Overdue by ${d}d ${h}h ${m}m` };
    }
    const d = Math.floor(diffSec / 86400);
    const h = Math.floor((diffSec % 86400) / 3600);
    const m = Math.floor((diffSec % 3600) / 60);
    const s = diffSec % 60;
    const pad = (n) => String(n).padStart(2, '0');
    return {
      overdue: false,
      d: pad(d),
      h: pad(h),
      m: pad(m),
      s: pad(s),
      text: `${d}d ${h}h ${m}m ${pad(s)}s left`,
    };
  }

  function formatFriendlyDate(deadline) {
    if (!deadline) return '—';
    const [datePart, timePart] = deadline.split(/\s+/);
    const parts = (datePart || '').split('-').map(Number);
    if (parts.length !== 3) return deadline;
    const dt = new Date(parts[0], parts[1] - 1, parts[2]);
    const dateStr = dt.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    return timePart ? `${dateStr} • ${timePart}` : `${dateStr} • 23:59`;
  }

  function greetingText() {
    const hr = new Date().getHours();
    if (hr < 12) return 'Good morning';
    if (hr < 17) return 'Good afternoon';
    return 'Good evening';
  }

  function toast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.innerHTML = `<span class="dot" style="color:${type === 'success' ? 'var(--low)' : type === 'error' ? 'var(--critical)' : 'var(--accent)'}"></span><span>${esc(message)}</span>`;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateX(14px)';
      el.style.transition = 'all 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 3200);
  }

  // ---------- API ----------
  async function api(url, opts = {}) {
    const res = await fetch(url, {
      headers: { 'Content-Type': 'application/json' },
      ...opts,
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || 'Request failed');
    return json;
  }

  async function loadState(silent = false) {
    try {
      const qs = `studyHours=${encodeURIComponent(store.studyHours)}&dailyStudyHours=${encodeURIComponent(store.dailyStudyHours)}`;
      const prevSig = store.data ? JSON.stringify(store.data.tasks) : '';
      const next = await api(`/api/state?${qs}`);
      const nextSig = JSON.stringify(next.tasks);
      store.data = next;
      if (store.selectedHeapIndex >= next.priorityQueue.size) {
        store.selectedHeapIndex = Math.max(0, next.priorityQueue.size - 1);
      }
      updateChrome();
      if (!silent) {
        renderView();
      } else if (prevSig && prevSig !== nextSig && !isAnyModalOpen()) {
        renderView();
      }
    } catch (err) {
      if (!silent) toast(err.message, 'error');
    }
  }

  function isAnyModalOpen() {
    return (
      !document.getElementById('taskModalBackdrop').classList.contains('hidden') ||
      !document.getElementById('confirmModalBackdrop').classList.contains('hidden') ||
      !document.getElementById('rawModalBackdrop').classList.contains('hidden')
    );
  }

  function applyState(state) {
    store.data = state;
    if (store.selectedHeapIndex >= state.priorityQueue.size) {
      store.selectedHeapIndex = Math.max(0, state.priorityQueue.size - 1);
    }
    updateChrome();
    renderView();
  }

  // ---------- Theme ----------
  function initTheme() {
    const saved = localStorage.getItem('ssos_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', saved);
    updateThemeIcon();
  }

  function toggleTheme() {
    const cur = document.documentElement.getAttribute('data-theme');
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('ssos_theme', next);
    updateThemeIcon();
  }

  function updateThemeIcon() {
    const cur = document.documentElement.getAttribute('data-theme');
    const el = document.getElementById('themeIcon');
    if (el) el.innerHTML = icon(cur === 'dark' ? 'sun' : 'moon');
  }

  // ---------- Shell Chrome Updates ----------
  function updateChrome() {
    if (!store.data) return;
    const { analytics, crisisRadar, undoCount, redoCount, subjects, tasksFile, priorityQueue } = store.data;

    document.getElementById('badgeTasks').textContent = analytics.pendingTasks;
    const badgeHeap = document.getElementById('badgeHeap');
    if (badgeHeap) badgeHeap.textContent = priorityQueue.size;
    const badgeClasses = document.getElementById('badgeClasses');
    if (badgeClasses) badgeClasses.textContent = '12';

    const radarBadge = document.getElementById('badgeRadar');
    if (crisisRadar.riskScore >= 40 || crisisRadar.overdueTasks > 0 || crisisRadar.collisions.length > 0) {
      radarBadge.textContent = `${crisisRadar.riskScore}`;
      radarBadge.classList.remove('hidden');
    } else {
      radarBadge.classList.add('hidden');
    }

    document.getElementById('undoCount').textContent = undoCount;
    document.getElementById('redoCount').textContent = redoCount;
    document.getElementById('btnUndo').disabled = undoCount === 0;
    document.getElementById('btnRedo').disabled = redoCount === 0;

    document.getElementById('syncMeta').textContent = `${tasksFile} • ${analytics.totalTasks} tasks loaded`;

    // Subject datalist for modal
    const dl = document.getElementById('subjectSuggestions');
    if (dl) {
      dl.innerHTML = subjects.map((s) => `<option value="${esc(s)}"></option>`).join('');
    }
  }

  function switchView(view) {
    if (!VIEW_META[view]) return;
    if (store.searchDebounceTimer) {
      clearTimeout(store.searchDebounceTimer);
      store.searchDebounceTimer = null;
    }
    store.view = view;
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === view);
    });
    document.getElementById('pageTitle').textContent = VIEW_META[view].title;
    document.getElementById('pageSubtitle').textContent = VIEW_META[view].sub;
    closeMobileSidebar();
    renderView();
  }

  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarBackdrop').classList.remove('open');
  }

  // ---------- Actions ----------
  async function handleToggleComplete(id) {
    try {
      const res = await api(`/api/tasks/${id}/toggle`, {
        method: 'POST',
        body: JSON.stringify({ studyHours: store.studyHours, dailyStudyHours: store.dailyStudyHours }),
      });
      applyState(res.state);
      toast(res.message, 'success');
    } catch (err) {
      toast(err.message, 'error');
    }
  }

  async function handleUndo() {
    try {
      const res = await api('/api/undo', {
        method: 'POST',
        body: JSON.stringify({ studyHours: store.studyHours, dailyStudyHours: store.dailyStudyHours }),
      });
      applyState(res.state);
      toast(res.message, res.ok ? 'info' : 'error');
    } catch (err) {
      toast(err.message, 'error');
    }
  }

  async function handleRedo() {
    try {
      const res = await api('/api/redo', {
        method: 'POST',
        body: JSON.stringify({ studyHours: store.studyHours, dailyStudyHours: store.dailyStudyHours }),
      });
      applyState(res.state);
      toast(res.message, res.ok ? 'info' : 'error');
    } catch (err) {
      toast(err.message, 'error');
    }
  }

  async function handleSortByDeadline() {
    try {
      const res = await api('/api/sort', {
        method: 'POST',
        body: JSON.stringify({ studyHours: store.studyHours, dailyStudyHours: store.dailyStudyHours }),
      });
      applyState(res.state);
      toast(res.message, 'success');
    } catch (err) {
      toast(err.message, 'error');
    }
  }

  async function handleReload() {
    try {
      const res = await api('/api/reload', {
        method: 'POST',
        body: JSON.stringify({ studyHours: store.studyHours, dailyStudyHours: store.dailyStudyHours }),
      });
      applyState(res.state);
      toast('Synced with tasks.txt', 'success');
    } catch (err) {
      toast(err.message, 'error');
    }
  }

  async function handleClearCompleted() {
    try {
      const res = await api('/api/tasks/clear-completed', {
        method: 'POST',
        body: JSON.stringify({ studyHours: store.studyHours, dailyStudyHours: store.dailyStudyHours }),
      });
      applyState(res.state);
      toast(res.message, res.removed > 0 ? 'info' : 'error');
    } catch (err) {
      toast(err.message, 'error');
    }
  }

  async function openRawTasksModal() {
    const backdrop = document.getElementById('rawModalBackdrop');
    const pre = document.getElementById('rawTasksContent');
    const pathEl = document.getElementById('rawModalPath');
    backdrop.classList.remove('hidden');
    pre.textContent = 'Loading tasks.txt...';
    try {
      const res = await api('/api/raw-tasks');
      pathEl.textContent = res.filePath;
      pre.textContent = res.content || '(tasks.txt is currently empty)';
    } catch (err) {
      pre.textContent = `Error: ${err.message}`;
    }
  }

  function closeRawTasksModal() {
    document.getElementById('rawModalBackdrop').classList.add('hidden');
  }

  function openDeleteConfirm(task) {
    store.pendingDeleteId = task.id;
    document.getElementById('confirmTaskName').textContent = `${task.title} (${task.subject})`;
    document.getElementById('confirmModalBackdrop').classList.remove('hidden');
  }

  async function confirmDelete() {
    if (store.pendingDeleteId == null) return;
    const id = store.pendingDeleteId;
    store.pendingDeleteId = null;
    document.getElementById('confirmModalBackdrop').classList.add('hidden');
    try {
      const res = await api(`/api/tasks/${id}`, {
        method: 'DELETE',
        body: JSON.stringify({ studyHours: store.studyHours, dailyStudyHours: store.dailyStudyHours }),
      });
      applyState(res.state);
      toast(res.message, 'info');
    } catch (err) {
      toast(err.message, 'error');
    }
  }

  // ---------- Add/Edit Modal ----------
  function openTaskModal(task = null) {
    const backdrop = document.getElementById('taskModalBackdrop');
    const errorEl = document.getElementById('taskFormError');
    errorEl.classList.add('hidden');
    errorEl.textContent = '';

    const completedWrap = document.getElementById('fieldCompletedWrap');
    const completedCheck = document.getElementById('fieldCompleted');

    if (task) {
      document.getElementById('taskModalTitle').textContent = 'Edit Task';
      document.getElementById('btnSubmitTaskLabel').textContent = 'Update Task';
      document.getElementById('fieldTaskId').value = task.id;
      document.getElementById('fieldTitle').value = task.title;
      document.getElementById('fieldSubject').value = task.subject;
      document.getElementById('fieldDuration').value = task.duration;
      const [datePart, timePart] = (task.deadline || '').split(/\s+/);
      document.getElementById('fieldDate').value = datePart || '';
      document.getElementById('fieldTime').value = timePart || '';
      completedWrap.classList.remove('hidden');
      completedCheck.checked = Boolean(task.completed);
    } else {
      document.getElementById('taskModalTitle').textContent = 'Add New Task';
      document.getElementById('btnSubmitTaskLabel').textContent = 'Save Task';
      document.getElementById('fieldTaskId').value = '';
      document.getElementById('fieldTitle').value = '';
      document.getElementById('fieldSubject').value = '';
      document.getElementById('fieldDuration').value = 2;
      const target = new Date(Date.now() + 86400000 * 2);
      const y = target.getFullYear();
      const m = String(target.getMonth() + 1).padStart(2, '0');
      const d = String(target.getDate()).padStart(2, '0');
      document.getElementById('fieldDate').value = `${y}-${m}-${d}`;
      document.getElementById('fieldTime').value = '23:59';
      completedWrap.classList.add('hidden');
      completedCheck.checked = false;
    }

    backdrop.classList.remove('hidden');
    updatePriorityPreview();
    setTimeout(() => document.getElementById('fieldTitle').focus(), 40);
  }

  function closeTaskModal() {
    document.getElementById('taskModalBackdrop').classList.add('hidden');
  }

  async function updatePriorityPreview() {
    const dateVal = document.getElementById('fieldDate').value.trim();
    const timeVal = document.getElementById('fieldTime').value.trim();
    const ppValue = document.getElementById('ppValue');
    const ppBadge = document.getElementById('ppBadge');
    if (!dateVal) {
      ppValue.textContent = 'Select a deadline to preview';
      ppBadge.className = 'pill pill-subject';
      ppBadge.textContent = '—';
      return;
    }
    const deadline = timeVal ? `${dateVal} ${timeVal}` : dateVal;
    try {
      const info = await api(`/api/preview-priority?deadline=${encodeURIComponent(deadline)}`);
      if (!info.valid) {
        ppValue.textContent = 'Invalid date/time format';
        ppBadge.className = 'pill pill-critical';
        ppBadge.textContent = 'Invalid';
        return;
      }
      const cls = priorityClass(info.priority);
      ppBadge.className = `pill pill-${cls}`;
      ppBadge.innerHTML = `<span class="dot"></span>${esc(info.priorityName)}`;
      if (info.overdue) {
        ppValue.textContent = 'Past deadline — flagged as Overdue & Critical';
      } else {
        const totalMin = Math.floor(info.remainingSeconds / 60);
        const days = Math.floor(totalMin / 1440);
        const hrs = Math.floor((totalMin % 1440) / 60);
        ppValue.textContent = `Due in ${days}d ${hrs}h → auto-assigned ${info.priorityName}`;
      }
    } catch {
      // ignore transient
    }
  }

  async function handleTaskSubmit(e) {
    e.preventDefault();
    const errorEl = document.getElementById('taskFormError');
    errorEl.classList.add('hidden');

    const id = document.getElementById('fieldTaskId').value.trim();
    const title = document.getElementById('fieldTitle').value.trim();
    const subject = document.getElementById('fieldSubject').value.trim();
    const durationRaw = document.getElementById('fieldDuration').value;
    const duration = Number(durationRaw);
    const dateVal = document.getElementById('fieldDate').value.trim();
    const timeVal = document.getElementById('fieldTime').value.trim();
    const deadline = timeVal ? `${dateVal} ${timeVal}` : dateVal;
    const completed = document.getElementById('fieldCompleted').checked;

    if (!title || !subject || !dateVal) {
      errorEl.textContent = 'Please fill in title, subject, and deadline date.';
      errorEl.classList.remove('hidden');
      return;
    }
    if (!Number.isInteger(duration) || duration <= 0) {
      errorEl.textContent = 'Duration must be a positive whole number of hours (e.g. 1, 2, 3).';
      errorEl.classList.remove('hidden');
      return;
    }

    const payload = {
      title,
      subject,
      deadline,
      duration,
      studyHours: store.studyHours,
      dailyStudyHours: store.dailyStudyHours,
    };
    if (id) payload.completed = completed;

    try {
      const res = id
        ? await api(`/api/tasks/${id}`, { method: 'PUT', body: JSON.stringify(payload) })
        : await api('/api/tasks', { method: 'POST', body: JSON.stringify(payload) });
      closeTaskModal();
      applyState(res.state);
      toast(res.message, 'success');
    } catch (err) {
      errorEl.textContent = err.message;
      errorEl.classList.remove('hidden');
    }
  }

  // ---------- Reusable SVG Components ----------
  function svgRing(percent, size = 148, stroke = 13, color = 'var(--accent)', centerTop = '', centerSub = '') {
    const r = (size - stroke) / 2;
    const c = 2 * Math.PI * r;
    const clamped = Math.max(0, Math.min(100, Number(percent) || 0));
    const offset = c * (1 - clamped / 100);
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
        <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--surface-2)" stroke-width="${stroke}" />
        <circle
          cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none"
          stroke="${color}" stroke-width="${stroke}" stroke-linecap="round"
          stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}"
          transform="rotate(-90 ${size / 2} ${size / 2})"
          style="transition: stroke-dashoffset 0.7s var(--ease-out);"
        />
        <text x="50%" y="${centerSub ? '47%' : '52%'}" text-anchor="middle" dominant-baseline="middle" fill="var(--text)" font-size="${size > 120 ? 28 : 20}" font-weight="800" font-family="var(--font-mono)">${esc(centerTop || `${Math.round(clamped)}%`)}</text>
        ${centerSub ? `<text x="50%" y="62%" text-anchor="middle" dominant-baseline="middle" fill="var(--text-muted)" font-size="11" font-weight="700" letter-spacing="0.06em">${esc(centerSub)}</text>` : ''}
      </svg>
    `;
  }

  function svgDonut(segments, size = 176, stroke = 24, centerNum = '', centerLbl = '') {
    const r = (size - stroke) / 2;
    const c = 2 * Math.PI * r;
    const total = segments.reduce((sum, s) => sum + s.value, 0);
    if (total <= 0) {
      return svgRing(0, size, stroke, 'var(--border)', '0', centerLbl || 'EMPTY');
    }
    let acc = 0;
    const arcs = segments
      .filter((s) => s.value > 0)
      .map((s) => {
        const len = (s.value / total) * c;
        const dashOffset = -acc;
        acc += len;
        return `<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${s.color}" stroke-width="${stroke}" stroke-dasharray="${len.toFixed(2)} ${(c - len).toFixed(2)}" stroke-dashoffset="${dashOffset.toFixed(2)}" transform="rotate(-90 ${size / 2} ${size / 2})" />`;
      })
      .join('');
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
        <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--surface-2)" stroke-width="${stroke}" />
        ${arcs}
        <text x="50%" y="46%" text-anchor="middle" dominant-baseline="middle" fill="var(--text)" font-size="26" font-weight="800" font-family="var(--font-mono)">${esc(centerNum || String(total))}</text>
        <text x="50%" y="61%" text-anchor="middle" dominant-baseline="middle" fill="var(--text-muted)" font-size="10.5" font-weight="700" letter-spacing="0.08em">${esc(centerLbl)}</text>
      </svg>
    `;
  }

  function svgRadar(riskScore, riskLevel, blipsCount = 3) {
    const color =
      riskLevel === 'CRITICAL' ? '#f43f5e' : riskLevel === 'HIGH' ? '#f59e0b' : riskLevel === 'MODERATE' ? '#38bdf8' : '#10b981';
    const blips = [];
    const maxBlips = Math.min(blipsCount, 8);
    for (let i = 0; i < maxBlips; i++) {
      const angle = (i * 137.5 * Math.PI) / 180;
      const dist = 34 + ((i * 23) % 58);
      const bx = 120 + Math.cos(angle) * dist;
      const by = 120 + Math.sin(angle) * dist;
      blips.push(`<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="4.5" fill="${color}" opacity="0.92"><animate attributeName="r" values="3.5;5.5;3.5" dur="${(1.8 + (i % 3) * 0.4).toFixed(1)}s" repeatCount="indefinite"/></circle>`);
    }
    return `
      <svg class="radar-svg" viewBox="0 0 240 240">
        <defs>
          <radialGradient id="radarGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="${color}" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="${color}" stop-opacity="0.02"/>
          </radialGradient>
          <linearGradient id="sweepGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${color}" stop-opacity="0.5"/>
            <stop offset="100%" stop-color="${color}" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <circle cx="120" cy="120" r="106" fill="url(#radarGrad)" stroke="${color}" stroke-opacity="0.28" stroke-width="1.5"/>
        <circle cx="120" cy="120" r="76" fill="none" stroke="${color}" stroke-opacity="0.2" stroke-dasharray="4 4"/>
        <circle cx="120" cy="120" r="46" fill="none" stroke="${color}" stroke-opacity="0.22"/>
        <line x1="14" y1="120" x2="226" y2="120" stroke="${color}" stroke-opacity="0.16"/>
        <line x1="120" y1="14" x2="120" y2="226" stroke="${color}" stroke-opacity="0.16"/>
        <g class="radar-sweep">
          <path d="M120 120 L120 14 A106 106 0 0 1 206 58 Z" fill="url(#sweepGrad)"/>
          <line x1="120" y1="120" x2="120" y2="14" stroke="${color}" stroke-width="2" stroke-linecap="round"/>
        </g>
        ${blips.join('')}
        <circle cx="120" cy="120" r="32" fill="var(--surface-solid)" stroke="${color}" stroke-width="2"/>
        <text x="120" y="116" text-anchor="middle" dominant-baseline="middle" fill="var(--text)" font-family="var(--font-mono)" font-size="22" font-weight="800">${riskScore}</text>
        <text x="120" y="133" text-anchor="middle" dominant-baseline="middle" fill="${color}" font-size="9.5" font-weight="800" letter-spacing="0.08em">${esc(riskLevel)}</text>
      </svg>
    `;
  }

  // ---------- View Renderers ----------
  function renderView() {
    if (!store.data) return;
    const container = document.getElementById('mainContent');
    let html = '';

    switch (store.view) {
      case 'overview': html = renderOverview(); break;
      case 'tasks': html = renderTasksView(); break;
      case 'planner': html = renderPlannerView(); break;
      case 'radar': html = renderRadarView(); break;
      case 'risk': html = renderRiskView(); break;
      case 'analytics': html = renderAnalyticsView(); break;
      case 'oops': html = renderOopsView(); break;
      case 'classes': html = renderClassesView(); break;
      case 'priority': html = renderPriorityHeapView(); break;
      case 'queue': html = renderQueueView(); break;
      default: html = renderOverview();
    }

    container.innerHTML = `<div class="view-enter">${html}</div>`;
    hydrateIcons(container);
    bindViewEvents(container);
    tickLiveElements();
  }

  // 1. OVERVIEW
  function renderOverview() {
    const { analytics, priorityQueue, crisisRadar, tasks } = store.data;
    const topTaskRaw = priorityQueue.ranked[0]?.task || null;
    const topTask = topTaskRaw
      ? tasks.find((t) => t.id === topTaskRaw.id) || topTaskRaw
      : null;
    const upcoming = [...tasks]
      .filter((t) => !t.completed)
      .sort((a, b) => (a.deadline < b.deadline ? -1 : 1))
      .slice(0, 5);
    const maxSubHours = Math.max(1, ...analytics.subjectStats.map((s) => s.hours));

    return `
      <section class="welcome-banner">
        <div>
          <h2 class="welcome-title">${greetingText()} — ready to focus?</h2>
          <p class="welcome-sub">
            ${analytics.pendingTasks === 0
              ? 'All tasks are complete! Enjoy your clear schedule.'
              : `You have <strong>${analytics.pendingTasks}</strong> pending task${analytics.pendingTasks > 1 ? 's' : ''} totaling <strong>${analytics.pendingHours} hrs</strong>${crisisRadar.overdueTasks > 0 ? ` — <span style="color:var(--critical);font-weight:700">${crisisRadar.overdueTasks} overdue</span>` : ''}.`}
          </p>
        </div>
        <div class="live-clock-box">
          <div class="clock-time" id="liveClockTime">--:--:--</div>
          <div class="clock-date" id="liveClockDate">---</div>
        </div>
      </section>

      <section class="kpi-grid">
        <div class="card kpi-card hoverable" style="--kpi-color:var(--accent);--kpi-soft:var(--accent-soft)">
          <div class="kpi-top">
            <span class="kpi-label">Total Tasks</span>
            <span class="kpi-icon">${icon('tasks')}</span>
          </div>
          <div class="kpi-value">${analytics.totalTasks}</div>
          <div class="kpi-foot"><span>${analytics.pendingTasks} pending</span><span>${analytics.completedTasks} done</span></div>
        </div>

        <div class="card kpi-card hoverable" style="--kpi-color:var(--low);--kpi-soft:var(--low-soft)">
          <div class="kpi-top">
            <span class="kpi-label">Completion Rate</span>
            <span class="kpi-icon">${icon('check')}</span>
          </div>
          <div class="kpi-value">${analytics.completionRate.toFixed(0)}%</div>
          <div class="progress-track"><div class="progress-fill low" style="width:${analytics.completionRate}%"></div></div>
        </div>

        <div class="card kpi-card hoverable" style="--kpi-color:var(--medium);--kpi-soft:var(--medium-soft)">
          <div class="kpi-top">
            <span class="kpi-label">Pending Workload</span>
            <span class="kpi-icon">${icon('clock')}</span>
          </div>
          <div class="kpi-value">${analytics.pendingHours}<span style="font-size:16px;color:var(--text-muted);font-weight:600"> hrs</span></div>
          <div class="kpi-foot"><span>${analytics.completedHours} hrs completed</span><span>${analytics.totalHours} total</span></div>
        </div>

        <div class="card kpi-card hoverable" style="--kpi-color:${riskColorVar(crisisRadar.riskLevel)};--kpi-soft:${crisisRadar.riskScore >= 40 ? 'var(--critical-soft)' : 'var(--low-soft)'}">
          <div class="kpi-top">
            <span class="kpi-label">Crisis Risk Score</span>
            <span class="kpi-icon">${icon('radar')}</span>
          </div>
          <div class="kpi-value">${crisisRadar.riskScore}<span style="font-size:16px;color:var(--text-muted);font-weight:600">/100</span></div>
          <div class="kpi-foot">
            <span class="pill pill-${crisisRadar.riskLevel.toLowerCase()}"><span class="dot"></span>${crisisRadar.riskLevel}</span>
            <span>${crisisRadar.collisions.length} collision${crisisRadar.collisions.length === 1 ? '' : 's'}</span>
          </div>
        </div>
      </section>

      <section class="bento-2">
        ${topTask ? `
          <div class="card focus-hero hoverable">
            <div>
              <div class="focus-eyebrow">${icon('flame')} #1 Smart Priority Recommendation (PriorityQueue Object)</div>
              <h3 class="focus-title">${esc(topTask.title)}</h3>
              <div class="focus-meta">
                <span class="pill pill-subject">${esc(topTask.subject)}</span>
                <span class="pill pill-${priorityClass(topTask.priority)}"><span class="dot"></span>${priorityLabel(topTask.priority)}</span>
                <span class="pill pill-accent mono">${topTask.duration} hr${topTask.duration > 1 ? 's' : ''}</span>
                <span class="task-sub mono" style="margin:0">${formatFriendlyDate(topTask.deadline)}</span>
              </div>
              <div class="countdown-strip" data-countdown-epoch="${topTask.deadlineEpochMs ?? ''}">
                <div class="cd-cell"><div class="cd-num cd-d">00</div><div class="cd-lbl">Days</div></div>
                <div class="cd-cell"><div class="cd-num cd-h">00</div><div class="cd-lbl">Hours</div></div>
                <div class="cd-cell"><div class="cd-num cd-m">00</div><div class="cd-lbl">Mins</div></div>
                <div class="cd-cell"><div class="cd-num cd-s">00</div><div class="cd-lbl">Secs</div></div>
              </div>
            </div>
            <div class="focus-actions">
              <button class="btn-primary" data-action="toggle" data-id="${topTask.id}">${icon('check')} Mark Completed</button>
              <button class="btn-secondary" data-nav="planner">${icon('calendar')} Build Study Plan</button>
              <button class="btn-secondary" data-nav="classes">${icon('heap')} View Classes</button>
            </div>
          </div>
        ` : `
          <div class="card focus-hero">
            <div class="empty-state">
              <div class="empty-icon">${icon('check')}</div>
              <h3>All Caught Up!</h3>
              <p>You have no pending tasks in the Priority Queue.</p>
              <button class="btn-primary" data-action="open-add">${icon('plus')} Add New Task</button>
            </div>
          </div>
        `}

        <div class="card hoverable">
          <div class="card-header">
            <div>
              <h3 class="card-title">Crisis Radar</h3>
              <p class="card-sub">Based on ${crisisRadar.dailyStudyHours} hrs/day study pace</p>
            </div>
            <button class="btn-secondary" style="height:30px;padding:0 10px;font-size:12px" data-nav="radar">Full Radar</button>
          </div>
          <div class="radar-stage" style="padding:0">
            ${svgRadar(crisisRadar.riskScore, crisisRadar.riskLevel, crisisRadar.pendingCount)}
          </div>
          <div class="slider-wrap" style="margin-top:8px">
            <div class="slider-head">
              <span>Daily Available Study Hours</span>
              <span class="slider-val">${store.dailyStudyHours} hrs / day</span>
            </div>
            <input type="range" min="1" max="24" step="0.5" value="${Math.min(24, store.dailyStudyHours)}" data-slider="dailyStudyHours" />
          </div>
        </div>
      </section>

      <section class="bento-2">
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Upcoming Deadlines</h3>
              <p class="card-sub">Ordered chronologically by due date</p>
            </div>
            <button class="btn-secondary" style="height:30px;padding:0 10px;font-size:12px" data-nav="tasks">View All</button>
          </div>
          ${upcoming.length ? `
            <div class="task-list">
              ${upcoming.map((t) => `
                <div class="task-row">
                  <button class="check-btn" title="Mark completed" data-action="toggle" data-id="${t.id}"></button>
                  <div class="task-main">
                    <div class="task-title">${esc(t.title)}</div>
                    <div class="task-sub">
                      <span style="color:${subjectColor(t.subject)};font-weight:700">${esc(t.subject)}</span>
                      <span>•</span>
                      <span class="mono">${formatFriendlyDate(t.deadline)}</span>
                      <span>•</span>
                      <span class="mono">${t.duration}h</span>
                    </div>
                  </div>
                  <span class="pill pill-${priorityClass(t.priority)}"><span class="dot"></span>${priorityLabel(t.priority)}</span>
                  <div class="task-actions">
                    <button class="icon-btn sm" title="Edit" data-action="edit" data-id="${t.id}">${icon('edit')}</button>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : `<div class="empty-state"><p>No pending deadlines.</p></div>`}
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Subject Workload</h3>
              <p class="card-sub">Total study hours distributed by subject</p>
            </div>
            <button class="btn-secondary" style="height:30px;padding:0 10px;font-size:12px" data-nav="analytics">Analytics</button>
          </div>
          ${analytics.subjectStats.length ? `
            <div class="bar-list">
              ${analytics.subjectStats.map((s) => {
                const pct = Math.round((s.hours / maxSubHours) * 100);
                const col = subjectColor(s.subject);
                return `
                  <div class="bar-item">
                    <div class="bar-meta">
                      <span class="bar-name">${esc(s.subject)}</span>
                      <span class="bar-stat">${s.hours} hrs • ${s.tasks} task${s.tasks > 1 ? 's' : ''}</span>
                    </div>
                    <div class="progress-track">
                      <div class="progress-fill" style="width:${pct}%;background:${col}"></div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          ` : `<div class="empty-state"><p>No subject data yet.</p></div>`}
        </div>
      </section>
    `;
  }

  // 2. ALL TASKS
  function getFilteredTasks() {
    let list = [...store.data.tasks];
    const q = store.searchQuery.trim().toLowerCase();

    if (q && store.searchMode === 'binary' && store.searchMeta?.matches) {
      const ids = new Set(store.searchMeta.matches.map((m) => m.id));
      return list.filter((t) => ids.has(t.id));
    }

    if (store.statusFilter === 'pending') list = list.filter((t) => !t.completed);
    else if (store.statusFilter === 'completed') list = list.filter((t) => t.completed);
    else if (store.statusFilter === 'overdue') list = list.filter((t) => !t.completed && t.remainingSeconds < 0);

    if (store.subjectFilter !== 'ALL') {
      list = list.filter((t) => t.subject === store.subjectFilter);
    }

    if (q) {
      list = list.filter((t) => {
        if (store.searchField === 'title') return t.title.toLowerCase().includes(q);
        if (store.searchField === 'subject') return t.subject.toLowerCase().includes(q);
        return t.title.toLowerCase().includes(q) || t.subject.toLowerCase().includes(q);
      });
    }
    return list;
  }

  function renderTasksView() {
    const { subjects, lastSortStats } = store.data;
    const filtered = getFilteredTasks();

    return `
      <div class="card search-panel">
        <div class="global-search" style="flex:1;min-width:220px;width:auto">
          <span class="search-icon">${icon('search')}</span>
          <input type="text" id="viewSearchInput" value="${esc(store.searchQuery)}" placeholder="${store.searchMode === 'binary' ? 'Exact task title for Binary Search...' : 'Search by title or subject...'}" />
        </div>
        <select class="select-inline" id="searchModeSelect" title="Search Algorithm">
          <option value="linear" ${store.searchMode === 'linear' ? 'selected' : ''}>Linear Search O(n)</option>
          <option value="binary" ${store.searchMode === 'binary' ? 'selected' : ''}>Binary Search O(log n)</option>
        </select>
        ${store.searchMode === 'linear' ? `
          <select class="select-inline" id="searchFieldSelect">
            <option value="all" ${store.searchField === 'all' ? 'selected' : ''}>Title + Subject</option>
            <option value="title" ${store.searchField === 'title' ? 'selected' : ''}>Title Only</option>
            <option value="subject" ${store.searchField === 'subject' ? 'selected' : ''}>Subject Only</option>
          </select>
        ` : `<button class="btn-secondary" id="btnRunBinary">Run Binary Search</button>`}
        <button class="btn-secondary" id="btnMergeSort" title="Runs Merge Sort by deadline">${icon('sort')} Merge Sort</button>
        ${store.data.analytics.completedTasks > 0 ? `<button class="btn-secondary" id="btnClearCompleted" title="Remove completed tasks (undoable)">${icon('trash')} Clear Done (${store.data.analytics.completedTasks})</button>` : ''}
        ${lastSortStats ? `<span class="algo-badge">${lastSortStats.comparisons} cmp • ${lastSortStats.merges} merges</span>` : ''}
      </div>

      ${store.searchMeta && store.searchQuery.trim() ? `
        <div class="card" style="padding:12px 16px;margin-bottom:16px">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;font-size:12.5px">
            <span><strong>${esc(store.searchMeta.algorithm)}</strong> — <strong>${store.searchMeta.comparisons}</strong> comparison${store.searchMeta.comparisons === 1 ? '' : 's'} • ${store.searchMeta.matches.length} match${store.searchMeta.matches.length === 1 ? '' : 'es'}</span>
            <button class="btn-ghost" id="btnClearSearch" style="height:26px;font-size:11.5px">Clear search</button>
          </div>
          ${store.searchMeta.trace?.length ? `
            <div class="trace-list">
              ${store.searchMeta.trace.map((st) => `
                <span class="trace-step ${st.relation === 'MATCH' ? 'match' : ''}">
                  #${st.step} [${st.left}..${st.right}] mid=${st.mid} "${esc(st.midTitle)}" → ${st.relation}
                </span>
              `).join('')}
            </div>
          ` : ''}
        </div>
      ` : ''}

      <div class="toolbar">
        <div class="chip-row">
          ${['all', 'pending', 'completed', 'overdue'].map((st) => `
            <button class="chip ${store.statusFilter === st ? 'active' : ''}" data-status="${st}">
              ${st[0].toUpperCase() + st.slice(1)}
            </button>
          `).join('')}
          <div class="v-divider" style="margin:0 4px"></div>
          <button class="chip ${store.subjectFilter === 'ALL' ? 'active' : ''}" data-subject="ALL">All Subjects</button>
          ${subjects.map((sub) => `
            <button class="chip ${store.subjectFilter === sub ? 'active' : ''}" data-subject="${esc(sub)}">${esc(sub)}</button>
          `).join('')}
        </div>

        <div class="segmented" role="group" aria-label="Task Layout">
          <button class="seg-btn ${store.taskLayout === 'list' ? 'active' : ''}" data-layout="list">${icon('list')} Table</button>
          <button class="seg-btn ${store.taskLayout === 'grid' ? 'active' : ''}" data-layout="grid">${icon('grid')} Cards</button>
          <button class="seg-btn ${store.taskLayout === 'kanban' ? 'active' : ''}" data-layout="kanban">${icon('kanban')} Kanban</button>
        </div>
      </div>

      ${filtered.length === 0 ? `
        <div class="card empty-state">
          <div class="empty-icon">${icon('tasks')}</div>
          <h3>No matching tasks</h3>
          <p>Try clearing your filters or add a new study task.</p>
          <button class="btn-primary" data-action="open-add">${icon('plus')} Add Task</button>
        </div>
      ` : store.taskLayout === 'list' ? renderTaskTable(filtered) : store.taskLayout === 'grid' ? renderTaskGrid(filtered) : renderTaskKanban(filtered)}
    `;
  }

  function renderTaskTable(list) {
    return `
      <div class="card" style="padding:8px">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th style="width:42px"></th>
                <th>Task Title</th>
                <th>Subject</th>
                <th>Deadline</th>
                <th>Countdown</th>
                <th>Priority</th>
                <th>Duration</th>
                <th style="text-align:right">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${list.map((t) => {
                const cd = t.completed ? 'Completed' : formatCountdownParts(t.deadlineEpochMs).text;
                return `
                  <tr class="${t.completed ? 'row-done' : ''}">
                    <td><button class="check-btn ${t.completed ? 'done' : ''}" data-action="toggle" data-id="${t.id}" title="${t.completed ? 'Mark pending' : 'Mark completed'}">${t.completed ? icon('check') : ''}</button></td>
                    <td class="td-title"><strong>${esc(t.title)}</strong></td>
                    <td><span class="pill pill-subject"><span class="dot" style="color:${subjectColor(t.subject)}"></span>${esc(t.subject)}</span></td>
                    <td class="mono" style="color:var(--text-secondary)">${formatFriendlyDate(t.deadline)}</td>
                    <td class="mono" style="font-size:12px;color:${t.completed ? 'var(--low)' : (t.remainingSeconds < 0 ? 'var(--critical)' : 'var(--text-muted)')}" data-live-cd="${t.completed ? '' : (t.deadlineEpochMs ?? '')}">${cd}</td>
                    <td><span class="pill pill-${t.completed ? 'completed' : priorityClass(t.priority)}"><span class="dot"></span>${t.completed ? 'Done' : priorityLabel(t.priority)}</span></td>
                    <td class="mono">${t.duration}h</td>
                    <td>
                      <div class="task-actions" style="justify-content:flex-end">
                        <button class="icon-btn sm" title="Edit" data-action="edit" data-id="${t.id}">${icon('edit')}</button>
                        <button class="icon-btn sm danger" title="Delete" data-action="delete" data-id="${t.id}">${icon('trash')}</button>
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderTaskGrid(list) {
    return `
      <div class="task-card-grid">
        ${list.map((t) => {
          const pCls = t.completed ? 'completed' : priorityClass(t.priority);
          const col = t.completed ? 'var(--low)' : `var(--${priorityClass(t.priority)})`;
          return `
            <div class="task-card ${t.completed ? 'done' : ''}" style="--card-accent:${col}">
              <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px">
                <div style="display:flex;align-items:center;gap:10px;min-width:0">
                  <button class="check-btn ${t.completed ? 'done' : ''}" data-action="toggle" data-id="${t.id}">${t.completed ? icon('check') : ''}</button>
                  <strong style="font-size:14.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(t.title)}</strong>
                </div>
                <span class="pill pill-${pCls}"><span class="dot"></span>${t.completed ? 'Done' : priorityLabel(t.priority)}</span>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
                <span class="pill pill-subject"><span class="dot" style="color:${subjectColor(t.subject)}"></span>${esc(t.subject)}</span>
                <span class="pill pill-accent mono">${t.duration} hr${t.duration > 1 ? 's' : ''}</span>
              </div>
              <div style="font-size:12px;color:var(--text-secondary)" class="mono">Due: ${formatFriendlyDate(t.deadline)}</div>
              <div style="display:flex;align-items:center;justify-content:space-between;margin-top:auto;padding-top:8px;border-top:1px solid var(--border)">
                <span class="mono" style="font-size:11.5px;color:${t.completed ? 'var(--low)' : t.remainingSeconds < 0 ? 'var(--critical)' : 'var(--text-muted)'}" data-live-cd="${t.completed ? '' : (t.deadlineEpochMs ?? '')}">
                  ${t.completed ? 'Completed' : formatCountdownParts(t.deadlineEpochMs).text}
                </span>
                <div class="task-actions">
                  <button class="icon-btn sm" data-action="edit" data-id="${t.id}">${icon('edit')}</button>
                  <button class="icon-btn sm danger" data-action="delete" data-id="${t.id}">${icon('trash')}</button>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderTaskKanban(list) {
    const cols = [
      { key: 'critical', label: 'Critical / Overdue', pill: 'critical', items: list.filter((t) => !t.completed && t.priority === 4) },
      { key: 'high', label: 'High Priority', pill: 'high', items: list.filter((t) => !t.completed && t.priority === 3) },
      { key: 'medium', label: 'Medium / Low', pill: 'medium', items: list.filter((t) => !t.completed && t.priority <= 2) },
      { key: 'done', label: 'Completed', pill: 'completed', items: list.filter((t) => t.completed) },
    ];
    return `
      <div class="kanban-board">
        ${cols.map((col) => `
          <div class="kanban-col">
            <div class="kanban-head">
              <span class="pill pill-${col.pill}"><span class="dot"></span>${col.label}</span>
              <span class="nav-badge">${col.items.length}</span>
            </div>
            ${col.items.length === 0 ? `<div style="text-align:center;color:var(--text-muted);font-size:12px;padding:24px 8px">No tasks</div>` : col.items.map((t) => `
              <div class="kanban-card">
                <div style="display:flex;align-items:flex-start;gap:9px">
                  <button class="check-btn ${t.completed ? 'done' : ''}" data-action="toggle" data-id="${t.id}">${t.completed ? icon('check') : ''}</button>
                  <div class="kanban-card-title">${esc(t.title)}</div>
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:6px">
                  <span class="pill pill-subject">${esc(t.subject)}</span>
                  <span class="pill pill-accent mono">${t.duration}h</span>
                </div>
                <div style="display:flex;align-items:center;justify-content:space-between;font-size:11px;color:var(--text-muted)">
                  <span class="mono">${t.deadline}</span>
                  <div class="task-actions">
                    <button class="icon-btn tiny" data-action="edit" data-id="${t.id}">${icon('edit')}</button>
                    <button class="icon-btn tiny danger" data-action="delete" data-id="${t.id}">${icon('trash')}</button>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        `).join('')}
      </div>
    `;
  }

  // 3. STUDY PLANNER
  function renderPlannerView() {
    const plan = store.data.studyPlan;
    const donutSegs = plan.subjectAllocation.map((s) => ({
      label: s.subject,
      value: s.hours,
      color: subjectColor(s.subject),
    }));

    return `
      <div class="card" style="margin-bottom:20px">
        <div class="card-header">
          <div>
            <h3 class="card-title">Configure Study Session Budget</h3>
            <p class="card-sub">Extracts tasks from the Priority Queue greedily & inserts breaks every 2+ consecutive hours</p>
          </div>
          <span class="algo-badge">Utilization: ${plan.efficiency}%</span>
        </div>
        <div class="slider-wrap">
          <div class="slider-head">
            <span>Available Study Hours (1–168 hrs)</span>
            <div style="display:flex;align-items:center;gap:8px">
              <input type="number" class="slider-inline-num" min="1" max="168" step="1" value="${store.studyHours}" data-num="studyHours" aria-label="Available study hours" />
              <span class="slider-val">hrs</span>
            </div>
          </div>
          <input type="range" min="1" max="24" step="1" value="${Math.min(24, store.studyHours)}" data-slider="studyHours" />
        </div>
      </div>

      <section class="kpi-grid">
        <div class="card kpi-card" style="--kpi-color:var(--accent);--kpi-soft:var(--accent-soft)">
          <span class="kpi-label">Planned / Available</span>
          <div class="kpi-value">${plan.plannedHours}<span style="font-size:16px;color:var(--text-muted)"> / ${plan.availableHours}h</span></div>
          <div class="progress-track"><div class="progress-fill" style="width:${Math.min(100, plan.efficiency)}%"></div></div>
        </div>
        <div class="card kpi-card" style="--kpi-color:var(--low);--kpi-soft:var(--low-soft)">
          <span class="kpi-label">Tasks Included</span>
          <div class="kpi-value">${plan.plannedTasks}</div>
          <div class="kpi-foot"><span>of ${plan.totalPending} pending tasks</span></div>
        </div>
        <div class="card kpi-card" style="--kpi-color:var(--high);--kpi-soft:var(--high-soft)">
          <span class="kpi-label">Tasks Skipped</span>
          <div class="kpi-value">${plan.skippedTasks}</div>
          <div class="kpi-foot"><span>Insufficient hours</span></div>
        </div>
        <div class="card kpi-card" style="--kpi-color:var(--medium);--kpi-soft:var(--medium-soft)">
          <span class="kpi-label">Remaining Buffer</span>
          <div class="kpi-value">${plan.remainingHours}<span style="font-size:16px;color:var(--text-muted)"> hrs</span></div>
          <div class="kpi-foot"><span>Available for revision</span></div>
        </div>
      </section>

      <div class="bento-2">
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Smart Study Schedule Timeline</h3>
              <p class="card-sub">Sequential sessions in Priority Queue order</p>
            </div>
          </div>
          ${plan.sessions.length === 0 ? `
            <div class="empty-state">
              <div class="empty-icon">${icon('calendar')}</div>
              <h3>${plan.totalPending === 0 ? 'All tasks completed!' : 'No task fits in your selected hours'}</h3>
              <p>${plan.totalPending === 0 ? 'Nothing to schedule right now.' : 'Slide Available Study Hours higher to include pending tasks.'}</p>
            </div>
          ` : `
            <div class="timeline">
              ${plan.sessions.map((s) => `
                <div class="session-card" style="--s-color:var(--${priorityClass(s.task.priority)})">
                  <div class="session-num">S${s.sessionNumber}</div>
                  <div class="task-main">
                    <div class="task-title">${esc(s.task.title)}</div>
                    <div class="task-sub">
                      <span style="color:${subjectColor(s.task.subject)};font-weight:700">${esc(s.task.subject)}</span>
                      <span>•</span>
                      <span class="mono">Hour ${s.startHourOffset} → ${s.endHourOffset} (${s.task.duration}h)</span>
                      <span>•</span>
                      <span>${esc(s.timeRemaining)}</span>
                    </div>
                  </div>
                  <span class="pill pill-${priorityClass(s.task.priority)}"><span class="dot"></span>${esc(s.priorityName)}</span>
                  <button class="icon-btn sm" title="Complete task" data-action="toggle" data-id="${s.task.id}">${icon('check')}</button>
                </div>
                ${s.breakAfter ? `<div class="break-card">${icon('coffee')} BREAK REMINDER — ${esc(s.breakText)}</div>` : ''}
              `).join('')}
            </div>
          `}

          ${plan.skipped.length ? `
            <div style="margin-top:22px;padding-top:18px;border-top:1px solid var(--border)">
              <h4 style="margin:0 0 10px;font-size:13px;color:var(--text-secondary)">Not Included in This Session Budget (${plan.skipped.length})</h4>
              <div class="task-list">
                ${plan.skipped.map((sk) => `
                  <div class="task-row" style="opacity:0.75">
                    <div class="task-main">
                      <div class="task-title">${esc(sk.task.title)}</div>
                      <div class="task-sub">${esc(sk.task.subject)} • Requires ${sk.task.duration}h • ${esc(sk.reason)}</div>
                    </div>
                    <span class="pill pill-${priorityClass(sk.task.priority)}">${esc(sk.priorityName)}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>

        <div style="display:flex;flex-direction:column;gap:18px">
          <div class="card">
            <div class="card-header">
              <div>
                <h3 class="card-title">Subject Time Allocation</h3>
                <p class="card-sub">Hours planned per subject</p>
              </div>
            </div>
            <div class="ring-wrap">
              ${svgDonut(donutSegs, 170, 22, `${plan.plannedHours}h`, 'PLANNED')}
              <div class="ring-legend">
                ${donutSegs.length ? donutSegs.map((seg) => `
                  <div class="legend-item">
                    <span class="legend-label"><span class="legend-swatch" style="background:${seg.color}"></span>${esc(seg.label)}</span>
                    <span class="mono" style="font-weight:700">${seg.value}h</span>
                  </div>
                `).join('') : `<span style="color:var(--text-muted);font-size:12.5px">No hours allocated</span>`}
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="card-title">Smart Suggestions</h3>
            </div>
            <div class="task-list">
              ${plan.suggestions.map((msg) => `
                <div class="alert-banner info" style="margin:0">${icon('check')}<span>${esc(msg)}</span></div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // 4. ACADEMIC CRISIS RADAR
  function renderRadarView() {
    const r = store.data.crisisRadar;
    return `
      <div class="bento-2">
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Risk Gauge & Sweep Radar</h3>
              <p class="card-sub">Rule-based academic overload & overdue predictor</p>
            </div>
            <span class="pill pill-${r.riskLevel.toLowerCase()}"><span class="dot"></span>${r.riskLevel}</span>
          </div>
          <div class="radar-stage">
            ${svgRadar(r.riskScore, r.riskLevel, r.pendingCount)}
          </div>
          <div class="slider-wrap" style="margin-top:10px">
            <div class="slider-head">
              <span>Daily Available Study Hours (1–24 hrs)</span>
              <div style="display:flex;align-items:center;gap:8px">
                <input type="number" class="slider-inline-num" min="1" max="24" step="0.5" value="${store.dailyStudyHours}" data-num="dailyStudyHours" aria-label="Daily study hours" />
                <span class="slider-val">hrs/day</span>
              </div>
            </div>
            <input type="range" min="1" max="24" step="0.5" value="${Math.min(24, store.dailyStudyHours)}" data-slider="dailyStudyHours" />
          </div>
          <p style="margin:12px 0 0;font-size:11.5px;color:var(--text-muted)">${esc(r.note)}</p>
        </div>

        <div style="display:flex;flex-direction:column;gap:16px">
          <div class="bento-even" style="margin-bottom:0">
            <div class="card kpi-card" style="--kpi-color:var(--accent);--kpi-soft:var(--accent-soft)">
              <span class="kpi-label">Pending Workload</span>
              <div class="kpi-value">${r.totalWorkload}<span style="font-size:15px;color:var(--text-muted)"> hrs</span></div>
              <div class="kpi-foot"><span>${r.pendingCount} pending • ${r.completedCount} done</span></div>
            </div>
            <div class="card kpi-card" style="--kpi-color:var(--low);--kpi-soft:var(--low-soft)">
              <span class="kpi-label">Available Capacity</span>
              <div class="kpi-value">${r.totalAvailableHours.toFixed(1)}<span style="font-size:15px;color:var(--text-muted)"> hrs</span></div>
              <div class="kpi-foot"><span>Until furthest deadline</span></div>
            </div>
            <div class="card kpi-card" style="--kpi-color:${r.workloadDeficit > 0 ? 'var(--critical)' : 'var(--low)'};--kpi-soft:${r.workloadDeficit > 0 ? 'var(--critical-soft)' : 'var(--low-soft)'}">
              <span class="kpi-label">Workload Deficit</span>
              <div class="kpi-value">${r.workloadDeficit.toFixed(1)}<span style="font-size:15px;color:var(--text-muted)"> hrs</span></div>
              <div class="kpi-foot"><span>${r.workloadDeficit > 0 ? 'Overloaded!' : 'Within capacity'}</span></div>
            </div>
            <div class="card kpi-card" style="--kpi-color:${r.overdueTasks > 0 ? 'var(--critical)' : 'var(--medium)'};--kpi-soft:${r.overdueTasks > 0 ? 'var(--critical-soft)' : 'var(--medium-soft)'}">
              <span class="kpi-label">Overdue Tasks</span>
              <div class="kpi-value">${r.overdueTasks}</div>
              <div class="kpi-foot"><span>+15 risk pts each</span></div>
            </div>
          </div>

          <div class="card" style="flex:1">
            <h3 class="card-title" style="margin-bottom:12px">Smart Recovery Plan</h3>
            <div class="task-list">
              ${r.recoveryPlan.map((step, i) => `
                <div class="task-row" style="padding:11px 14px">
                  <span class="nav-badge accent">${i + 1}</span>
                  <span style="font-size:13px;font-weight:600">${esc(step)}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>

      ${r.collisions.length ? `
        <div class="alert-banner danger">
          ${icon('alert')}
          <div>
            <strong>Deadline Collision Alert!</strong> Multiple pending tasks share the same due date:
            <div style="margin-top:6px;display:flex;flex-wrap:wrap;gap:8px">
              ${r.collisions.map((c) => `
                <span class="pill pill-critical">${esc(c.date)}: "${esc(c.first)}" & "${esc(c.second)}"</span>
              `).join('')}
            </div>
          </div>
        </div>
      ` : `
        <div class="alert-banner success">${icon('check')}<span><strong>No Deadline Collisions Detected</strong> — all pending tasks fall on distinct dates.</span></div>
      `}

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Task-Wise Risk Breakdown</h3>
            <p class="card-sub">Sorted by earliest remaining hours</p>
          </div>
        </div>
        ${r.pendingTasks.length ? `
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Task</th>
                  <th>Subject</th>
                  <th>Required</th>
                  <th>Time Left</th>
                  <th>Available</th>
                  <th>Deficit</th>
                  <th>Risk Status</th>
                </tr>
              </thead>
              <tbody>
                ${r.pendingTasks.map((info, idx) => {
                  const riskCls = info.taskRisk.includes('OVERDUE') || info.taskRisk.includes('CRITICAL')
                    ? 'critical' : info.taskRisk.includes('HIGH') ? 'high' : 'manageable';
                  return `
                    <tr>
                      <td><span class="nav-badge accent">#${idx + 1}</span></td>
                      <td><strong>${esc(info.task.title)}</strong></td>
                      <td><span class="pill pill-subject">${esc(info.task.subject)}</span></td>
                      <td class="mono">${info.task.duration}h</td>
                      <td class="mono" style="color:${info.remainingHours < 0 ? 'var(--critical)' : 'var(--text-secondary)'}">${info.remainingHours < 0 ? 'OVERDUE' : `${info.remainingHours}h`}</td>
                      <td class="mono">${info.availableHours}h</td>
                      <td class="mono" style="color:${info.workloadDeficit > 0 ? 'var(--critical)' : 'var(--low)'}">${info.workloadDeficit}h</td>
                      <td><span class="pill pill-${riskCls}"><span class="dot"></span>${esc(info.taskRisk)}</span></td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        ` : `<div class="empty-state"><p>All tasks completed — zero crisis risk!</p></div>`}
      </div>
    `;
  }

  // 5. DEADLINE RISK DETECTOR
  function renderRiskView() {
    const { summary, items } = store.data.deadlineRisk;
    const stats = [
      { label: 'Overdue', value: summary.overdue, cls: 'critical' },
      { label: 'Critical ≤24h', value: summary.critical, cls: 'critical' },
      { label: 'High ≤72h', value: summary.high, cls: 'high' },
      { label: 'Medium ≤7d', value: summary.medium, cls: 'medium' },
      { label: 'Low >7d', value: summary.low, cls: 'low' },
      { label: 'Completed', value: summary.completed, cls: 'completed' },
    ];
    return `
      <div class="bento-3" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr));margin-bottom:20px">
        ${stats.map((s) => `
          <div class="card" style="padding:16px">
            <div style="display:flex;align-items:center;justify-content:space-between">
              <span class="kpi-label">${s.label}</span>
              <span class="pill pill-${s.cls}" style="padding:2px 8px">${s.value}</span>
            </div>
            <div class="kpi-value" style="font-size:26px;margin-top:8px">${s.value}</div>
          </div>
        `).join('')}
      </div>

      <div class="task-card-grid">
        ${items.length ? items.map((item) => {
          const t = item.task;
          const rCls = item.risk.toLowerCase();
          const urgencyPct = t.completed ? 100 : item.remainingSeconds < 0 ? 100 : Math.max(8, Math.min(100, Math.round(100 - (item.remainingSeconds / (14 * 86400)) * 100)));
          const barCls = rCls === 'overdue' || rCls === 'critical' ? 'critical' : rCls === 'high' ? 'high' : rCls === 'medium' ? 'medium' : 'low';
          return `
            <div class="task-card ${t.completed ? 'done' : ''}" style="--card-accent:${riskColorVar(item.risk)}">
              <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px">
                <div>
                  <strong style="font-size:15px">${esc(t.title)}</strong>
                  <div style="font-size:12px;color:var(--text-muted);margin-top:3px">${esc(t.subject)} • ${t.duration}h</div>
                </div>
                <span class="pill pill-${rCls}"><span class="dot"></span>${esc(item.risk)}</span>
              </div>
              <div class="mono" style="font-size:12.5px;font-weight:600;color:${t.completed ? 'var(--low)' : item.remainingSeconds < 0 ? 'var(--critical)' : 'var(--text)'}" data-live-cd="${t.completed ? '' : (item.deadlineEpochMs ?? '')}">
                ${t.completed ? 'Completed' : formatCountdownParts(item.deadlineEpochMs).text}
              </div>
              <div class="progress-track">
                <div class="progress-fill ${barCls}" style="width:${urgencyPct}%"></div>
              </div>
              <div style="font-size:12px;color:var(--text-secondary)">${esc(item.action)}</div>
              <div style="display:flex;align-items:center;justify-content:space-between;font-size:11.5px;color:var(--text-muted);padding-top:6px;border-top:1px solid var(--border)">
                <span class="mono">${formatFriendlyDate(t.deadline)}</span>
                <button class="btn-secondary" style="height:28px;padding:0 10px;font-size:11.5px" data-action="toggle" data-id="${t.id}">
                  ${t.completed ? 'Reopen' : 'Complete'}
                </button>
              </div>
            </div>
          `;
        }).join('') : `<div class="card empty-state"><p>No tasks available for risk detection.</p></div>`}
      </div>
    `;
  }

  // 6. PRODUCTIVITY ANALYTICS
  function renderAnalyticsView() {
    const a = store.data.analytics;
    const prioSegs = [
      { label: 'Critical', value: a.criticalTasks, color: 'var(--critical)' },
      { label: 'High', value: a.highTasks, color: 'var(--high)' },
      { label: 'Medium', value: a.mediumTasks, color: 'var(--medium)' },
      { label: 'Low', value: a.lowTasks, color: 'var(--low)' },
    ];
    const maxSubHours = Math.max(1, ...a.subjectStats.map((s) => s.hours));
    const scoreColor = a.productivityScore >= 70 ? 'var(--low)' : a.productivityScore >= 40 ? 'var(--high)' : 'var(--critical)';

    return `
      <section class="kpi-grid">
        <div class="card kpi-card" style="--kpi-color:var(--accent);--kpi-soft:var(--accent-soft)">
          <span class="kpi-label">Total Tasks</span>
          <div class="kpi-value">${a.totalTasks}</div>
          <div class="kpi-foot"><span>${a.completedTasks} done</span><span>${a.pendingTasks} pending</span></div>
        </div>
        <div class="card kpi-card" style="--kpi-color:var(--low);--kpi-soft:var(--low-soft)">
          <span class="kpi-label">Completed Hours</span>
          <div class="kpi-value">${a.completedHours}<span style="font-size:16px;color:var(--text-muted)"> hrs</span></div>
          <div class="kpi-foot"><span>of ${a.totalHours} total hrs</span></div>
        </div>
        <div class="card kpi-card" style="--kpi-color:var(--medium);--kpi-soft:var(--medium-soft)">
          <span class="kpi-label">Pending Hours</span>
          <div class="kpi-value">${a.pendingHours}<span style="font-size:16px;color:var(--text-muted)"> hrs</span></div>
          <div class="kpi-foot"><span>${a.pendingRate.toFixed(1)}% remaining</span></div>
        </div>
        <div class="card kpi-card" style="--kpi-color:${a.overdueTasks > 0 ? 'var(--critical)' : 'var(--low)'};--kpi-soft:${a.overdueTasks > 0 ? 'var(--critical-soft)' : 'var(--low-soft)'}">
          <span class="kpi-label">Overdue Tasks</span>
          <div class="kpi-value">${a.overdueTasks}</div>
          <div class="kpi-foot"><span>Performance: ${a.performanceLabel}</span></div>
        </div>
      </section>

      <div class="bento-even">
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Productivity Score</h3>
              <p class="card-sub">Completion-based performance index</p>
            </div>
            <span class="pill pill-${a.productivityScore >= 70 ? 'low' : a.productivityScore >= 40 ? 'high' : 'critical'}">${esc(a.performanceLabel)}</span>
          </div>
          <div class="ring-wrap">
            ${svgRing(a.productivityScore, 180, 16, scoreColor, `${a.productivityScore.toFixed(0)}%`, a.performanceLabel)}
            <div class="ring-legend">
              <div class="legend-item"><span class="legend-label"><span class="legend-swatch" style="background:var(--low)"></span>Completed</span><span class="mono" style="font-weight:700">${a.completionRate.toFixed(1)}%</span></div>
              <div class="legend-item"><span class="legend-label"><span class="legend-swatch" style="background:var(--accent)"></span>Pending</span><span class="mono" style="font-weight:700">${a.pendingRate.toFixed(1)}%</span></div>
              <div class="legend-item"><span class="legend-label"><span class="legend-swatch" style="background:var(--critical)"></span>Overdue</span><span class="mono" style="font-weight:700">${a.overdueTasks}</span></div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Pending Priority Distribution</h3>
              <p class="card-sub">Active workload breakdown by urgency</p>
            </div>
          </div>
          <div class="ring-wrap">
            ${svgDonut(prioSegs, 180, 24, String(a.pendingTasks), 'PENDING')}
            <div class="ring-legend">
              ${prioSegs.map((seg) => `
                <div class="legend-item">
                  <span class="legend-label"><span class="legend-swatch" style="background:${seg.color}"></span>${seg.label}</span>
                  <span class="mono" style="font-weight:700">${seg.value}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>

      <div class="bento-2">
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Subject-Wise Analysis</h3>
              <p class="card-sub">Task count & study hours per subject</p>
            </div>
            <div style="display:flex;align-items:center;gap:12px;font-size:11.5px;color:var(--text-secondary)">
              <span style="display:inline-flex;align-items:center;gap:5px"><span class="legend-swatch" style="background:var(--low)"></span>Done</span>
              <span style="display:inline-flex;align-items:center;gap:5px"><span class="legend-swatch" style="background:var(--accent)"></span>Pending</span>
            </div>
          </div>
          ${a.subjectStats.length ? `
            <div class="bar-list">
              ${a.subjectStats.map((s) => {
                const donePct = s.hours > 0 ? Math.round((s.completedHours / maxSubHours) * 100) : 0;
                const pendPct = s.hours > 0 ? Math.round((s.pendingHours / maxSubHours) * 100) : 0;
                return `
                  <div class="bar-item">
                    <div class="bar-meta">
                      <span class="bar-name">${esc(s.subject)}</span>
                      <span class="bar-stat">${s.tasks} tasks • ${s.completedHours}h done / ${s.pendingHours}h left</span>
                    </div>
                    <div class="progress-track" style="display:flex">
                      <div style="height:100%;width:${donePct}%;background:var(--low);transition:width 0.5s ease"></div>
                      <div style="height:100%;width:${pendPct}%;background:${subjectColor(s.subject)};transition:width 0.5s ease"></div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          ` : `<div class="empty-state"><p>No subjects yet.</p></div>`}
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Smart Recommendations</h3>
              <p class="card-sub">Generated from live analytics</p>
            </div>
          </div>
          <div class="task-list">
            ${a.recommendations.map((rec) => {
              const cls = rec.level === 'danger' ? 'danger' : rec.level === 'warn' ? 'warn' : rec.level === 'success' ? 'success' : 'info';
              return `<div class="alert-banner ${cls}" style="margin:0">${icon(cls === 'success' ? 'check' : cls === 'danger' || cls === 'warn' ? 'alert' : 'clock')}<span>${esc(rec.text)}</span></div>`;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // 6b. OOP ARCHITECTURE (Mapped to actual C++ .h files)
  const OOP_CONCEPTS = [
    {
      name: 'Encapsulation',
      file: 'Task.h, Persistence.h, PriorityQueue.h',
      accent: 'var(--accent)',
      pill: 'accent',
      desc: 'All data members are kept private and accessed strictly through public getters, setters, and controlled methods.',
      code: 'class Task {\nprivate:\n  int id, priority, duration;\n  string title, subject, deadline;\n  bool completed;\npublic:\n  string getTitle() const;\n  void markCompleted();\n};',
    },
    {
      name: 'Abstraction',
      file: 'DeadlineRisk.h, Sorting.h, AcademicCrisisRadar.h',
      accent: 'var(--medium)',
      pill: 'medium',
      desc: 'Complex internal helpers (calendar math, merge, heapify, risk formula) stay private behind clean public APIs.',
      code: 'class AcademicCrisisRadar {\nprivate:\n  void calculateRisk();\n  bool detectDeadlineCollision();\npublic:\n  void analyze(const vector<Task>&);\n};',
    },
    {
      name: 'Constructors & Destructors',
      file: 'All 12 C++ Classes',
      accent: 'var(--low)',
      pill: 'low',
      desc: 'Every class initializes objects cleanly via constructors and releases internal containers in destructors via clear().',
      code: '~CustomPriorityQueue() { clear(); }\n~PendingQueue() { clear(); }\n~CustomStack() { clear(); }\n~AcademicCrisisRadar() {\n  pendingTasks.clear();\n}',
    },
    {
      name: 'Constructor Overloading',
      file: 'Task.h, Persistence.h',
      accent: 'var(--violet)',
      pill: 'accent',
      desc: 'Same class supports both default initialization and parameterized construction for flexible object creation.',
      code: 'Task(); // Default\nTask(int id, string title,\n     string subject, string deadline,\n     int priority, int duration,\n     bool completed = false);',
    },
    {
      name: 'Class Templates (Generics)',
      file: 'UndoRedo.h',
      accent: 'var(--high)',
      pill: 'high',
      desc: 'CustomStack<T> works for any data type — reused in main.cpp as CustomStack<vector<Task>> for Undo & Redo.',
      code: 'template <typename T>\nclass CustomStack {\n  vector<T> data;\npublic:\n  void push(const T& value);\n  T pop();\n};',
    },
    {
      name: 'Composition (Has-A)',
      file: 'StudyPlanner.h, Analytics.h, AcademicCrisisRadar.h',
      accent: 'var(--critical)',
      pill: 'critical',
      desc: 'Higher-level modules contain objects of smaller classes instead of duplicating logic across files.',
      code: 'class StudyPlanner {\n  DeadlineRisk deadlineRisk; // Has-A\n  // Uses CustomPriorityQueue\n};\nclass TaskRiskInfo {\n  Task task; // Has-A\n};',
    },
    {
      name: 'Const-Correctness',
      file: 'Task.h, Search.h, DeadlineRisk.h',
      accent: 'var(--low)',
      pill: 'low',
      desc: 'Read-only methods are marked const and large vectors are passed by const reference (const vector<Task>&).',
      code: 'int getId() const;\nbool isCompleted() const;\nbool isValidDeadline(\n  const string& deadline) const;\nvoid showAnalytics(const vector<Task>&);',
    },
    {
      name: 'Exception Handling',
      file: 'PriorityQueue.h, PendingQueue.h, UndoRedo.h',
      accent: 'var(--high)',
      pill: 'high',
      desc: 'Invalid access on empty containers throws std::runtime_error to guard program state safely.',
      code: 'Task top() const {\n  if (empty())\n    throw runtime_error(\n      "Priority Queue is empty!");\n  return heap[0];\n}',
    },
    {
      name: 'File Handling (Stream I/O)',
      file: 'Persistence.h',
      accent: 'var(--medium)',
      pill: 'medium',
      desc: 'Uses ifstream, ofstream, and std::quoted to serialize and deserialize Task objects to tasks.txt safely.',
      code: 'file << t.getId() << "\\n"\n     << quoted(t.getTitle()) << "\\n"\n     << quoted(t.getSubject()) << "\\n"\n     << quoted(t.getDeadline()) << "\\n";',
    },
  ];

  const CPP_CLASSES = [
    {
      name: 'Task',
      file: 'Task.h',
      role: 'Core Entity',
      priv: ['int id', 'string title', 'string subject', 'string deadline', 'int priority, duration', 'bool completed'],
      pub: ['Task() / Task(...)', '~Task()', 'get*/set* () const', 'markCompleted()', 'updatePriority()', 'displayTask() const'],
      links: 'Composed inside TaskRiskInfo & stored in vector<Task>',
    },
    {
      name: 'CustomPriorityQueue',
      file: 'PriorityQueue.h',
      role: 'Ordered Container',
      priv: ['vector<Task> heap', 'higherPriority(a, b)', 'heapifyUp(idx)', 'heapifyDown(idx)'],
      pub: ['push(const Task&)', 'top() const', 'pop()', 'empty() / size() const', 'clear() / ~CustomPriorityQueue()'],
      links: 'Used by main.cpp & StudyPlanner',
    },
    {
      name: 'PendingQueue',
      file: 'PendingQueue.h',
      role: 'FIFO Container',
      priv: ['vector<Task> data', 'int frontIndex'],
      pub: ['PendingQueue()', 'enqueue(const Task&)', 'dequeue()', 'front() const', 'empty() / size() / clear()'],
      links: 'Processes pending Task objects in FIFO order',
    },
    {
      name: 'CustomStack<T>',
      file: 'UndoRedo.h',
      role: 'Template Class',
      priv: ['vector<T> data'],
      pub: ['CustomStack()', 'push(const T&)', 'pop() / top() const', 'empty() / size() const', 'clear() / ~CustomStack()'],
      links: 'Instantiated as undoStack & redoStack',
    },
    {
      name: 'Sorting',
      file: 'Sorting.h',
      role: 'Algorithm Class',
      priv: ['merge(tasks, l, m, r)'],
      pub: ['mergeSort(tasks, l, r)', 'sortByDeadline(tasks)', '~Sorting()'],
      links: 'Operates on vector<Task>& by deadline',
    },
    {
      name: 'Search',
      file: 'Search.h',
      role: 'Algorithm Class',
      priv: ['displayTask(const Task&)'],
      pub: ['linearSearch(tasks, id)', 'binarySearch(tasks, title)', 'searchBySubject(...)', 'searchByTitle(...)'],
      links: 'Read-only const query operations on Task objects',
    },
    {
      name: 'DeadlineRisk',
      file: 'DeadlineRisk.h',
      role: 'Risk Service',
      priv: ['convertDeadline(str, time_t&)'],
      pub: ['isValidDeadline() const', 'secondsRemaining() const', 'calculatePriority()', 'updateAllPriorities()', 'deadlineRiskDetector()'],
      links: 'Composed inside StudyPlanner, Analytics & CrisisRadar',
    },
    {
      name: 'StudyPlanner',
      file: 'StudyPlanner.h',
      role: 'Scheduler',
      priv: ['DeadlineRisk deadlineRisk', 'getRemainingTime()', 'displaySubjectAllocation()', 'displaySuggestions()'],
      pub: ['StudyPlanner()', 'createStudyPlan(tasks)', '~StudyPlanner()'],
      links: 'Has-A DeadlineRisk & uses CustomPriorityQueue',
    },
    {
      name: 'Analytics',
      file: 'Analytics.h',
      role: 'Metrics Service',
      priv: ['DeadlineRisk deadlineRisk', 'int totalTasks, pendingTasks...', 'map<string, int> subjectHours', 'resetAnalytics() / analyseTasks()'],
      pub: ['Analytics()', 'showAnalytics(tasks)', 'getProductivityScore() const', 'getCompletedTasks() const'],
      links: 'Has-A DeadlineRisk for overdue detection',
    },
    {
      name: 'Persistence',
      file: 'Persistence.h',
      role: 'Storage Class',
      priv: ['string fileName'],
      pub: ['Persistence() / Persistence(name)', 'saveTasks(const vector<Task>&)', 'loadTasks(tasks, nextId)', 'getFileName() / setFileName()'],
      links: 'Persists Task objects to tasks.txt',
    },
    {
      name: 'TaskRiskInfo',
      file: 'AcademicCrisisRadar.h',
      role: 'DTO / Wrapper',
      priv: ['Task task', 'double remainingHours', 'double availableHours', 'double workloadDeficit'],
      pub: ['TaskRiskInfo(t, rem, avail, def)', 'getTask() const', 'getRemainingHours() const', 'getWorkloadDeficit() const'],
      links: 'Has-A Task; stored in AcademicCrisisRadar',
    },
    {
      name: 'AcademicCrisisRadar',
      file: 'AcademicCrisisRadar.h',
      role: 'Predictor',
      priv: ['DeadlineRisk deadlineRisk', 'vector<TaskRiskInfo> pendingTasks', 'double totalWorkload, riskScore', 'calculateRisk()'],
      pub: ['AcademicCrisisRadar()', 'analyze(const vector<Task>&)', '~AcademicCrisisRadar()'],
      links: 'Has-A DeadlineRisk & vector<TaskRiskInfo>',
    },
  ];

  function renderOopsView() {
    const { analytics, undoCount, redoCount, tasks } = store.data;
    return `
      <section class="kpi-grid">
        <div class="card kpi-card hoverable" style="--kpi-color:var(--accent);--kpi-soft:var(--accent-soft)">
          <div class="kpi-top"><span class="kpi-label">C++ Classes</span><span class="kpi-icon">${icon('layers')}</span></div>
          <div class="kpi-value">12</div>
          <div class="kpi-foot"><span>11 modular .h headers</span><span>+ main.cpp</span></div>
        </div>
        <div class="card kpi-card hoverable" style="--kpi-color:var(--low);--kpi-soft:var(--low-soft)">
          <div class="kpi-top"><span class="kpi-label">OOP Concepts</span><span class="kpi-icon">${icon('check')}</span></div>
          <div class="kpi-value">9</div>
          <div class="kpi-foot"><span>Directly mapped to code</span><span>Viva ready</span></div>
        </div>
        <div class="card kpi-card hoverable" style="--kpi-color:var(--medium);--kpi-soft:var(--medium-soft)">
          <div class="kpi-top"><span class="kpi-label">Live Task Objects</span><span class="kpi-icon">${icon('tasks')}</span></div>
          <div class="kpi-value">${tasks.length}</div>
          <div class="kpi-foot"><span>${analytics.pendingTasks} pending</span><span>${analytics.completedTasks} done</span></div>
        </div>
        <div class="card kpi-card hoverable" style="--kpi-color:var(--high);--kpi-soft:var(--high-soft)">
          <div class="kpi-top"><span class="kpi-label">Template Stack Snapshots</span><span class="kpi-icon">${icon('undo')}</span></div>
          <div class="kpi-value">${undoCount + redoCount}</div>
          <div class="kpi-foot"><span>Undo: ${undoCount}</span><span>Redo: ${redoCount}</span></div>
        </div>
      </section>

      <div class="card" style="margin-bottom:20px;padding:16px 20px">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
          <div>
            <strong style="font-size:14px">Interactive Live Object Views</strong>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px">Inspect live encapsulated container objects directly using your current tasks</div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:8px">
            <button class="btn-secondary" data-nav="classes">${icon('heap')} Class & Object Inspector</button>
            <button class="btn-secondary" data-nav="priority">${icon('layers')} CustomPriorityQueue</button>
            <button class="btn-secondary" data-nav="queue">${icon('queue')} PendingQueue (FIFO)</button>
          </div>
        </div>
      </div>

      <section class="oop-grid">
        ${OOP_CONCEPTS.map((c) => `
          <article class="oop-card" style="--oop-accent:${c.accent}">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
              <h3 style="margin:0;font-size:15px;font-weight:800;letter-spacing:-0.015em">${esc(c.name)}</h3>
              <span class="pill pill-${c.pill}">OOP</span>
            </div>
            <div class="mono" style="font-size:11px;color:var(--text-muted)">${esc(c.file)}</div>
            <p style="margin:0;font-size:12.8px;color:var(--text-secondary);line-height:1.5">${esc(c.desc)}</p>
            <pre class="oop-code">${esc(c.code)}</pre>
          </article>
        `).join('')}
      </section>

      <div class="alert-banner info" style="margin-bottom:0">
        ${icon('alert')}
        <div>
          <strong>Future Scope — Inheritance & Runtime Polymorphism (Viva Tip):</strong>
          This project cleanly applies Encapsulation, Abstraction, Overloading, Templates, and Composition. To add Inheritance & Polymorphism, an abstract base class <code>Analyzer</code> with pure <code>virtual void analyze(const vector&lt;Task&gt;&amp;) = 0;</code> can be inherited by <code>Analytics</code>, <code>DeadlineRisk</code>, and <code>AcademicCrisisRadar</code>.
        </div>
      </div>
    `;
  }

  function renderClassesView() {
    const sel = CPP_CLASSES[Math.min(store.selectedClassIdx, CPP_CLASSES.length - 1)];
    const { tasks } = store.data;
    return `
      <div class="card" style="margin-bottom:20px">
        <div class="card-header">
          <div>
            <h3 class="card-title">UML Class Explorer (12 C++ Classes)</h3>
            <p class="card-sub">Click any class card to inspect its relationships and header role</p>
          </div>
          <span class="algo-badge">${esc(sel.file)}</span>
        </div>
        <div class="uml-grid">
          ${CPP_CLASSES.map((cls, i) => `
            <div class="uml-box ${i === store.selectedClassIdx ? 'active' : ''}" data-class-idx="${i}">
              <div class="uml-head">
                <span class="uml-name">${esc(cls.name)}</span>
                <span class="pill pill-subject" style="font-size:10px;padding:2px 7px">${esc(cls.role)}</span>
              </div>
              <div class="uml-sec">
                <span class="uml-tag">- Private</span>
                ${cls.priv.slice(0, 4).map((m) => `<div class="uml-member">- ${esc(m)}</div>`).join('')}
              </div>
              <div class="uml-sec">
                <span class="uml-tag">+ Public</span>
                ${cls.pub.slice(0, 4).map((m) => `<div class="uml-member">+ ${esc(m)}</div>`).join('')}
              </div>
            </div>
          `).join('')}
        </div>
        <div class="alert-banner info" style="margin-top:16px;margin-bottom:0">
          ${icon('heap')}
          <span><strong>${esc(sel.name)}</strong> (${esc(sel.file)}) — ${esc(sel.links)}</span>
        </div>
      </div>

      <div class="card" style="margin-bottom:20px">
        <div class="card-header">
          <div>
            <h3 class="card-title">Composition Relationship Map (Has-A)</h3>
            <p class="card-sub">How higher-level OOP modules reuse core classes</p>
          </div>
        </div>
        <div class="task-card-grid" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr))">
          <div class="task-row" style="justify-content:center;font-family:var(--font-mono);font-size:12px">
            <strong>StudyPlanner</strong> &nbsp;◆→&nbsp; DeadlineRisk + PriorityQueue
          </div>
          <div class="task-row" style="justify-content:center;font-family:var(--font-mono);font-size:12px">
            <strong>Analytics</strong> &nbsp;◆→&nbsp; DeadlineRisk
          </div>
          <div class="task-row" style="justify-content:center;font-family:var(--font-mono);font-size:12px">
            <strong>AcademicCrisisRadar</strong> &nbsp;◆→&nbsp; DeadlineRisk + TaskRiskInfo
          </div>
          <div class="task-row" style="justify-content:center;font-family:var(--font-mono);font-size:12px">
            <strong>TaskRiskInfo</strong> &nbsp;◆→&nbsp; Task
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Live Encapsulated Task Objects (${tasks.length})</h3>
            <p class="card-sub">Real instances loaded from tasks.txt showing private state accessed via public getters</p>
          </div>
          <button class="btn-secondary" style="height:30px;padding:0 10px;font-size:12px" data-nav="tasks">Manage Tasks</button>
        </div>
        ${tasks.length ? `
          <div class="uml-grid">
            ${tasks.map((t, i) => `
              <div class="uml-box" style="cursor:default">
                <div class="uml-head">
                  <span class="uml-name">task[${i}] : Task</span>
                  <span class="pill pill-${t.completed ? 'completed' : priorityClass(t.priority)}" style="font-size:10px;padding:2px 7px">${t.completed ? 'Done' : priorityLabel(t.priority)}</span>
                </div>
                <div class="uml-sec">
                  <span class="uml-tag">Private State (via getters)</span>
                  <div class="uml-member">id = ${t.id}</div>
                  <div class="uml-member">title = "${esc(t.title)}"</div>
                  <div class="uml-member">subject = "${esc(t.subject)}"</div>
                  <div class="uml-member">deadline = "${esc(t.deadline)}"</div>
                  <div class="uml-member">priority = ${t.priority} | duration = ${t.duration}h</div>
                  <div class="uml-member">completed = ${t.completed}</div>
                </div>
              </div>
            `).join('')}
          </div>
        ` : `<div class="empty-state"><p>No live Task objects available yet.</p></div>`}
      </div>
    `;
  }

  // 7. PRIORITY QUEUE & MAX-HEAP VISUALIZER
  function renderPriorityHeapView() {
    const pq = store.data.priorityQueue;
    const nodes = pq.heapArray;

    // Build SVG binary tree coordinates
    let heapSvg = '';
    if (nodes.length > 0) {
      const levels = Math.floor(Math.log2(nodes.length)) + 1;
      const svgW = Math.max(680, Math.pow(2, levels - 1) * 165);
      const svgH = levels * 116 + 24;
      const nodeW = 140;
      const nodeH = 62;

      const pos = nodes.map((_, i) => {
        const lvl = Math.floor(Math.log2(i + 1));
        const idxInLvl = i - (Math.pow(2, lvl) - 1);
        const countInLvl = Math.pow(2, lvl);
        const x = ((idxInLvl + 0.5) / countInLvl) * svgW;
        const y = 48 + lvl * 110;
        return { x, y };
      });

      const edges = nodes
        .map((n, i) => {
          const out = [];
          if (n.leftIndex != null) {
            out.push(`<line x1="${pos[i].x}" y1="${pos[i].y + nodeH / 2}" x2="${pos[n.leftIndex].x}" y2="${pos[n.leftIndex].y - nodeH / 2}" stroke="var(--border-strong)" stroke-width="2" />`);
          }
          if (n.rightIndex != null) {
            out.push(`<line x1="${pos[i].x}" y1="${pos[i].y + nodeH / 2}" x2="${pos[n.rightIndex].x}" y2="${pos[n.rightIndex].y - nodeH / 2}" stroke="var(--border-strong)" stroke-width="2" />`);
          }
          return out.join('');
        })
        .join('');

      const nodeEls = nodes
        .map((n, i) => {
          const p = pos[i];
          const pCls = priorityClass(n.task.priority);
          const strokeCol = `var(--${pCls})`;
          const isSel = store.selectedHeapIndex === i;
          const shortTitle = n.task.title.length > 16 ? n.task.title.slice(0, 15) + '…' : n.task.title;
          return `
            <g class="heap-node" data-heap-idx="${i}" transform="translate(${p.x - nodeW / 2}, ${p.y - nodeH / 2})">
              <rect width="${nodeW}" height="${nodeH}" rx="12" fill="var(--surface-solid)" stroke="${isSel ? 'var(--accent)' : strokeCol}" stroke-width="${isSel ? 2.8 : 1.6}" />
              <text x="12" y="18" fill="var(--accent)" font-size="10" font-weight="800" font-family="var(--font-mono)">[${i}] P${n.task.priority}</text>
              <text x="${nodeW - 10}" y="18" text-anchor="end" fill="var(--text-muted)" font-size="10" font-family="var(--font-mono)">#${n.task.id}</text>
              <text x="12" y="37" fill="var(--text)" font-size="12" font-weight="700">${esc(shortTitle)}</text>
              <text x="12" y="52" fill="var(--text-muted)" font-size="10" font-family="var(--font-mono)">${esc(n.task.deadline.slice(0, 10))}</text>
            </g>
          `;
        })
        .join('');

      heapSvg = `<svg class="heap-svg" viewBox="0 0 ${svgW} ${svgH}">${edges}${nodeEls}</svg>`;
    }

    const selNode = nodes[Math.min(store.selectedHeapIndex, Math.max(0, nodes.length - 1))];

    return `
      <div class="card" style="margin-bottom:20px">
        <div class="card-header">
          <div>
            <h3 class="card-title">Binary Max-Heap Structure (CustomPriorityQueue)</h3>
            <p class="card-sub">Comparator: Higher Priority → Earlier Deadline → Smaller ID</p>
          </div>
          <span class="algo-badge">Size: ${pq.size} • O(log n) push/pop</span>
        </div>

        ${nodes.length ? `
          <div class="heap-canvas-wrap">${heapSvg}</div>
          <div style="margin-top:10px;font-size:12px;color:var(--text-muted)">
            Heap Array Representation — click any node to inspect parent/child indices:
          </div>
          <div class="heap-array">
            ${nodes.map((n, i) => `
              <div class="array-cell ${store.selectedHeapIndex === i ? 'active' : ''}" data-heap-idx="${i}">
                <div class="array-idx">index [${i}]</div>
                <div style="font-size:12.5px;font-weight:700;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(n.task.title)}</div>
                <div class="mono" style="font-size:10.5px;color:var(--text-muted);margin-top:2px">P${n.task.priority} • ${esc(n.task.deadline.slice(5, 10))}</div>
              </div>
            `).join('')}
          </div>
          ${selNode ? `
            <div class="alert-banner info" style="margin-top:14px;margin-bottom:0">
              ${icon('heap')}
              <span class="mono" style="font-size:12px">
                <strong>[${selNode.index}] ${esc(selNode.task.title)}</strong> —
                parent: ${selNode.parentIndex != null ? `[${selNode.parentIndex}]` : 'ROOT'} •
                left(2i+1): ${selNode.leftIndex != null ? `[${selNode.leftIndex}]` : 'null'} •
                right(2i+2): ${selNode.rightIndex != null ? `[${selNode.rightIndex}]` : 'null'}
              </span>
            </div>
          ` : ''}
        ` : `<div class="empty-state"><div class="empty-icon">${icon('heap')}</div><h3>Heap is empty</h3><p>All tasks are completed!</p></div>`}
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Recommended Extraction Order</h3>
            <p class="card-sub">Sequential pop() order from Max-Heap</p>
          </div>
        </div>
        ${pq.ranked.length ? `
          <div class="task-list">
            ${pq.ranked.map((item) => `
              <div class="task-row">
                <div class="session-num" style="width:38px;height:38px;font-size:13px">#${item.rank}</div>
                <div class="task-main">
                  <div class="task-title">${esc(item.task.title)}</div>
                  <div class="task-sub">
                    <span>${esc(item.task.subject)}</span>
                    <span>•</span>
                    <span class="mono">${formatFriendlyDate(item.task.deadline)}</span>
                    <span>•</span>
                    <span class="mono">${item.task.duration}h</span>
                  </div>
                </div>
                <span class="pill pill-${priorityClass(item.task.priority)}"><span class="dot"></span>${esc(item.priorityName)}</span>
                <button class="btn-secondary" style="height:30px;padding:0 11px;font-size:12px" data-action="toggle" data-id="${item.task.id}">${icon('check')} Complete</button>
              </div>
            `).join('')}
          </div>
        ` : `<div class="empty-state"><p>No pending tasks to rank.</p></div>`}
      </div>
    `;
  }

  // 8. PENDING QUEUE (FIFO)
  function renderQueueView() {
    const q = store.data.pendingQueue;
    const front = q.items[0];
    return `
      <div class="card" style="margin-bottom:20px">
        <div class="card-header">
          <div>
            <h3 class="card-title">Pending Task FIFO Queue (PendingQueue)</h3>
            <p class="card-sub">First-In, First-Out processing pipeline for pending tasks</p>
          </div>
          <div style="display:flex;align-items:center;gap:10px">
            <span class="algo-badge">Queue Size: ${q.size} • O(1) enqueue/dequeue</span>
            ${front ? `<button class="btn-primary" data-action="toggle" data-id="${front.task.id}">${icon('check')} Dequeue & Complete Front</button>` : ''}
          </div>
        </div>

        ${q.items.length ? `
          <div class="queue-track">
            ${q.items.map((item, idx) => `
              ${idx > 0 ? `<div class="queue-arrow">→</div>` : ''}
              <div class="queue-node ${item.isFront ? 'is-front' : ''}">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                  <span class="mono" style="font-size:10.5px;font-weight:800;color:${item.isFront ? 'var(--accent)' : 'var(--text-muted)'}">
                    ${item.isFront ? 'FRONT' : item.isRear ? 'REAR' : `POS #${item.position}`}
                  </span>
                  <span class="pill pill-${priorityClass(item.task.priority)}" style="padding:2px 8px;font-size:10.5px">${esc(item.priorityName)}</span>
                </div>
                <div style="font-size:14.5px;font-weight:700">${esc(item.task.title)}</div>
                <div style="font-size:12px;color:var(--text-secondary)">${esc(item.task.subject)} • ${item.task.duration}h</div>
                <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:auto">${esc(item.task.deadline)}</div>
              </div>
            `).join('')}
          </div>
        ` : `
          <div class="empty-state">
            <div class="empty-icon">${icon('queue')}</div>
            <h3>Pending Queue is Empty</h3>
            <p>All tasks have been dequeued and completed!</p>
          </div>
        `}
      </div>
    `;
  }

  // ---------- Event Binding for Dynamic Views ----------
  function bindViewEvents(container) {
    // Internal navigation buttons
    container.querySelectorAll('[data-nav]').forEach((el) => {
      el.addEventListener('click', () => switchView(el.dataset.nav));
    });

    // Task actions
    container.querySelectorAll('[data-action="open-add"]').forEach((el) => {
      el.addEventListener('click', () => openTaskModal(null));
    });
    container.querySelectorAll('[data-action="toggle"]').forEach((el) => {
      el.addEventListener('click', () => handleToggleComplete(Number(el.dataset.id)));
    });
    container.querySelectorAll('[data-action="edit"]').forEach((el) => {
      el.addEventListener('click', () => {
        const task = store.data.tasks.find((t) => t.id === Number(el.dataset.id));
        if (task) openTaskModal(task);
      });
    });
    container.querySelectorAll('[data-action="delete"]').forEach((el) => {
      el.addEventListener('click', () => {
        const task = store.data.tasks.find((t) => t.id === Number(el.dataset.id));
        if (task) openDeleteConfirm(task);
      });
    });

    // Sliders & synced numeric inputs (live API recalculation)
    container.querySelectorAll('[data-slider="studyHours"]').forEach((sl) => {
      sl.addEventListener('change', async () => {
        store.studyHours = Math.max(1, Math.min(168, Number(sl.value) || 6));
        localStorage.setItem('ssos_studyHours', store.studyHours);
        await loadState();
      });
      sl.addEventListener('input', () => {
        const num = sl.closest('.slider-wrap')?.querySelector('[data-num="studyHours"]');
        if (num) num.value = sl.value;
      });
    });

    container.querySelectorAll('[data-num="studyHours"]').forEach((inp) => {
      inp.addEventListener('change', async () => {
        const v = Math.floor(Number(inp.value));
        store.studyHours = Number.isFinite(v) ? Math.max(1, Math.min(168, v)) : 6;
        localStorage.setItem('ssos_studyHours', store.studyHours);
        await loadState();
      });
    });

    container.querySelectorAll('[data-slider="dailyStudyHours"]').forEach((sl) => {
      sl.addEventListener('change', async () => {
        store.dailyStudyHours = Math.max(1, Math.min(24, Number(sl.value) || 4));
        localStorage.setItem('ssos_dailyHours', store.dailyStudyHours);
        await loadState();
      });
      sl.addEventListener('input', () => {
        const num = sl.closest('.slider-wrap')?.querySelector('[data-num="dailyStudyHours"]');
        if (num) num.value = sl.value;
        const lbl = sl.closest('.slider-wrap')?.querySelector('.slider-val');
        if (lbl && !num) lbl.textContent = `${sl.value} hrs / day`;
      });
    });

    container.querySelectorAll('[data-num="dailyStudyHours"]').forEach((inp) => {
      inp.addEventListener('change', async () => {
        const v = Number(inp.value);
        store.dailyStudyHours = Number.isFinite(v) ? Math.max(1, Math.min(24, v)) : 4;
        localStorage.setItem('ssos_dailyHours', store.dailyStudyHours);
        await loadState();
      });
    });

    // Heap node clicks
    container.querySelectorAll('[data-heap-idx]').forEach((el) => {
      el.addEventListener('click', () => {
        store.selectedHeapIndex = Number(el.dataset.heapIdx);
        renderView();
      });
    });

    // UML Class card clicks
    container.querySelectorAll('[data-class-idx]').forEach((el) => {
      el.addEventListener('click', () => {
        store.selectedClassIdx = Number(el.dataset.classIdx);
        renderView();
      });
    });

    // Tasks View Controls
    const searchInput = container.querySelector('#viewSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        store.searchQuery = searchInput.value;
        document.getElementById('globalSearchInput').value = store.searchQuery;
        if (store.searchMode === 'linear') {
          if (store.searchDebounceTimer) clearTimeout(store.searchDebounceTimer);
          store.searchDebounceTimer = setTimeout(async () => {
            if (store.view !== 'tasks') return;
            if (store.searchQuery.trim()) {
              store.searchMeta = await api(`/api/search?mode=linear&field=${store.searchField}&q=${encodeURIComponent(store.searchQuery)}`);
            } else {
              store.searchMeta = null;
            }
            if (store.view !== 'tasks') return;
            const caret = searchInput.selectionStart ?? store.searchQuery.length;
            renderView();
            const refreshed = document.getElementById('viewSearchInput');
            if (refreshed) {
              refreshed.focus();
              refreshed.setSelectionRange(caret, caret);
            }
          }, 160);
        }
      });
      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && store.searchMode === 'binary') runBinarySearch();
      });
    }

    const modeSel = container.querySelector('#searchModeSelect');
    if (modeSel) {
      modeSel.addEventListener('change', () => {
        store.searchMode = modeSel.value;
        store.searchMeta = null;
        renderView();
      });
    }

    const fieldSel = container.querySelector('#searchFieldSelect');
    if (fieldSel) {
      fieldSel.addEventListener('change', async () => {
        store.searchField = fieldSel.value;
        if (store.searchQuery.trim()) {
          store.searchMeta = await api(`/api/search?mode=linear&field=${store.searchField}&q=${encodeURIComponent(store.searchQuery)}`);
        }
        renderView();
      });
    }

    const btnBin = container.querySelector('#btnRunBinary');
    if (btnBin) btnBin.addEventListener('click', runBinarySearch);

    const btnClear = container.querySelector('#btnClearSearch');
    if (btnClear) {
      btnClear.addEventListener('click', () => {
        store.searchQuery = '';
        store.searchMeta = null;
        document.getElementById('globalSearchInput').value = '';
        renderView();
      });
    }

    const btnSort = container.querySelector('#btnMergeSort');
    if (btnSort) btnSort.addEventListener('click', handleSortByDeadline);

    const btnClearDone = container.querySelector('#btnClearCompleted');
    if (btnClearDone) btnClearDone.addEventListener('click', handleClearCompleted);

    container.querySelectorAll('[data-status]').forEach((btn) => {
      btn.addEventListener('click', () => {
        store.statusFilter = btn.dataset.status;
        renderView();
      });
    });

    container.querySelectorAll('[data-subject]').forEach((btn) => {
      btn.addEventListener('click', () => {
        store.subjectFilter = btn.dataset.subject;
        renderView();
      });
    });

    container.querySelectorAll('[data-layout]').forEach((btn) => {
      btn.addEventListener('click', () => {
        store.taskLayout = btn.dataset.layout;
        localStorage.setItem('ssos_taskLayout', store.taskLayout);
        renderView();
      });
    });
  }

  async function runBinarySearch() {
    if (!store.searchQuery.trim()) {
      toast('Enter an exact task title for Binary Search.', 'info');
      return;
    }
    try {
      store.searchMeta = await api(`/api/search?mode=binary&q=${encodeURIComponent(store.searchQuery)}`);
      renderView();
    } catch (err) {
      toast(err.message, 'error');
    }
  }

  // ---------- Live 1-Second Ticker ----------
  function tickLiveElements() {
    const now = new Date();
    const clockT = document.getElementById('liveClockTime');
    const clockD = document.getElementById('liveClockDate');
    if (clockT) {
      clockT.textContent = now.toLocaleTimeString('en-IN', { hour12: false });
    }
    if (clockD) {
      clockD.textContent = now.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
    }

    // Hero countdown strip
    document.querySelectorAll('[data-countdown-epoch]').forEach((strip) => {
      const ep = strip.getAttribute('data-countdown-epoch');
      if (!ep) return;
      const p = formatCountdownParts(Number(ep));
      const dEl = strip.querySelector('.cd-d');
      const hEl = strip.querySelector('.cd-h');
      const mEl = strip.querySelector('.cd-m');
      const sEl = strip.querySelector('.cd-s');
      if (dEl) dEl.textContent = p.d;
      if (hEl) hEl.textContent = p.h;
      if (mEl) mEl.textContent = p.m;
      if (sEl) sEl.textContent = p.s;
      strip.style.color = p.overdue ? 'var(--critical)' : '';
    });

    // Inline live countdown texts
    document.querySelectorAll('[data-live-cd]').forEach((el) => {
      const ep = el.getAttribute('data-live-cd');
      if (!ep) return;
      el.textContent = formatCountdownParts(Number(ep)).text;
    });
  }

  // ---------- Bootstrap ----------
  function init() {
    hydrateIcons();
    initTheme();

    // Sidebar nav
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    // Mobile drawer
    document.getElementById('btnMobileMenu').addEventListener('click', () => {
      document.getElementById('sidebar').classList.toggle('open');
      document.getElementById('sidebarBackdrop').classList.toggle('open');
    });
    document.getElementById('sidebarBackdrop').addEventListener('click', closeMobileSidebar);

    // Topbar buttons
    document.getElementById('btnTheme').addEventListener('click', toggleTheme);
    document.getElementById('btnAddTask').addEventListener('click', () => openTaskModal(null));
    document.getElementById('btnUndo').addEventListener('click', handleUndo);
    document.getElementById('btnRedo').addEventListener('click', handleRedo);
    document.getElementById('btnReload').addEventListener('click', handleReload);
    document.getElementById('btnViewRaw').addEventListener('click', openRawTasksModal);

    // Raw tasks.txt modal events
    document.getElementById('btnCloseRaw').addEventListener('click', closeRawTasksModal);
    document.getElementById('btnDoneRaw').addEventListener('click', closeRawTasksModal);
    document.getElementById('rawModalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'rawModalBackdrop') closeRawTasksModal();
    });
    document.getElementById('btnCopyRaw').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(document.getElementById('rawTasksContent').textContent || '');
        toast('Copied tasks.txt to clipboard', 'success');
      } catch {
        toast('Unable to copy automatically', 'error');
      }
    });

    // Quick date presets in Task modal
    document.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const offset = Number(btn.dataset.preset) || 0;
        const dt = new Date(Date.now() + offset * 86400000);
        const y = dt.getFullYear();
        const m = String(dt.getMonth() + 1).padStart(2, '0');
        const d = String(dt.getDate()).padStart(2, '0');
        document.getElementById('fieldDate').value = `${y}-${m}-${d}`;
        document.getElementById('fieldTime').value = '23:59';
        updatePriorityPreview();
      });
    });

    // Global search jumps to Tasks view
    const globalSearch = document.getElementById('globalSearchInput');
    globalSearch.addEventListener('input', () => {
      store.searchQuery = globalSearch.value;
      store.searchMode = 'linear';
      store.searchMeta = null;
      if (store.view !== 'tasks' && store.searchQuery.trim()) {
        switchView('tasks');
      } else if (store.view === 'tasks') {
        renderView();
        const vi = document.getElementById('viewSearchInput');
        if (vi) { vi.value = store.searchQuery; }
      }
    });

    // Task modal events
    document.getElementById('btnCloseTaskModal').addEventListener('click', closeTaskModal);
    document.getElementById('btnCancelTask').addEventListener('click', closeTaskModal);
    document.getElementById('taskModalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'taskModalBackdrop') closeTaskModal();
    });
    document.getElementById('fieldDate').addEventListener('change', updatePriorityPreview);
    document.getElementById('fieldTime').addEventListener('change', updatePriorityPreview);
    document.getElementById('taskForm').addEventListener('submit', handleTaskSubmit);

    // Confirm modal events
    document.getElementById('btnCloseConfirm').addEventListener('click', () => document.getElementById('confirmModalBackdrop').classList.add('hidden'));
    document.getElementById('btnCancelConfirm').addEventListener('click', () => document.getElementById('confirmModalBackdrop').classList.add('hidden'));
    document.getElementById('confirmModalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'confirmModalBackdrop') document.getElementById('confirmModalBackdrop').classList.add('hidden');
    });
    document.getElementById('btnConfirmDelete').addEventListener('click', confirmDelete);

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      const tag = document.activeElement?.tagName;
      const inInput = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        globalSearch.focus();
        globalSearch.select();
        return;
      }
      if (e.key === 'Escape') {
        closeTaskModal();
        closeRawTasksModal();
        document.getElementById('confirmModalBackdrop').classList.add('hidden');
        closeMobileSidebar();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !inInput) {
        e.preventDefault();
        if (e.shiftKey) handleRedo();
        else handleUndo();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y' && !inInput) {
        e.preventDefault();
        handleRedo();
        return;
      }
      if (!inInput && e.key.toLowerCase() === 'n') {
        e.preventDefault();
        openTaskModal(null);
        return;
      }
      if (!inInput && e.key === '/') {
        e.preventDefault();
        globalSearch.focus();
      }
    });

    // Load initial data + live ticker
    loadState();
    setInterval(tickLiveElements, 1000);
    // Periodically check external tasks.txt changes (e.g. if C++ console app runs)
    setInterval(() => loadState(true), 15000);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
