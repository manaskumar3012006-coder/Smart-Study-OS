'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'vercel_dist');

fs.mkdirSync(OUT_DIR, { recursive: true });

const htmlRaw = fs.readFileSync(path.join(ROOT, 'ui', 'public', 'index.html'), 'utf8');
const cssRaw = fs.readFileSync(path.join(ROOT, 'ui', 'public', 'styles.css'), 'utf8');
const appJsRaw = fs.readFileSync(path.join(ROOT, 'ui', 'public', 'app.js'), 'utf8');
const engineRaw = fs.readFileSync(path.join(ROOT, 'ui', 'engine.js'), 'utf8');
const tasksRaw = fs.readFileSync(path.join(ROOT, 'tasks.txt'), 'utf8');

// Convert Node engine.js to browser-compatible engine using localStorage
let browserEngine = engineRaw
  .replace(/const fs = require\('fs'\);/, '')
  .replace(/const path = require\('path'\);/, '')
  .replace(/module\.exports\s*=\s*\{[\s\S]*?\};/, '');

browserEngine = browserEngine.replace(
  /class Persistence \{[\s\S]*?\n\}\n\n\/\/ ==========================================\n\/\/ 12\. SMART STUDY OS ENGINE FACADE/,
  `const INITIAL_TASKS_TXT = ${JSON.stringify(tasksRaw)};
const LS_KEY = 'smart_study_os_tasks_txt_v1';

class Persistence {
  constructor(filePath) {
    this.filePath = filePath || 'tasks.txt (Browser Storage)';
    this.lastMtimeMs = Date.now();
  }

  quote(str) {
    const escaped = String(str).replace(/\\\\/g, '\\\\\\\\').replace(/"/g, '\\\\"');
    return '"' + escaped + '"';
  }

  formatTasks(tasks) {
    const lines = [];
    for (const t of tasks) {
      lines.push(String(t.id));
      lines.push(this.quote(t.title));
      lines.push(this.quote(t.subject));
      lines.push(this.quote(t.deadline));
      lines.push(String(t.priority));
      lines.push(String(t.duration));
      lines.push(t.completed ? '1' : '0');
    }
    return lines.join('\\n') + (lines.length ? '\\n' : '');
  }

  tokenize(content) {
    const tokens = [];
    let i = 0;
    const len = content.length;
    while (i < len) {
      while (i < len && /\\s/.test(content[i])) i++;
      if (i >= len) break;
      if (content[i] === '"') {
        i++;
        let val = '';
        while (i < len && content[i] !== '"') {
          if (content[i] === '\\\\' && i + 1 < len) {
            i++;
            val += content[i++];
          } else {
            val += content[i++];
          }
        }
        if (i < len && content[i] === '"') i++;
        tokens.push(val);
      } else {
        let val = '';
        while (i < len && !/\\s/.test(content[i])) val += content[i++];
        tokens.push(val);
      }
    }
    return tokens;
  }

  loadTasks() {
    let content = null;
    try {
      content = localStorage.getItem(LS_KEY);
    } catch {}
    if (!content) {
      content = INITIAL_TASKS_TXT;
      try { localStorage.setItem(LS_KEY, content); } catch {}
    }
    const tokens = this.tokenize(content);
    const tasks = [];
    let maxId = 0;
    for (let i = 0; i + 6 < tokens.length; i += 7) {
      const id = Number.parseInt(tokens[i], 10);
      if (!Number.isFinite(id)) break;
      const title = tokens[i + 1];
      const subject = tokens[i + 2];
      const deadline = tokens[i + 3];
      const priority = Number.parseInt(tokens[i + 4], 10);
      const duration = Number.parseInt(tokens[i + 5], 10);
      const completed = tokens[i + 6] === '1' || tokens[i + 6] === 'true';
      tasks.push(
        new Task(
          id,
          title,
          subject,
          deadline,
          Number.isFinite(priority) ? priority : 1,
          Number.isFinite(duration) ? duration : 1,
          completed
        )
      );
      if (id > maxId) maxId = id;
    }
    return { tasks, nextId: maxId + 1, existed: true };
  }

  saveTasks(tasks) {
    try {
      localStorage.setItem(LS_KEY, this.formatTasks(tasks));
    } catch {}
    this.lastMtimeMs = Date.now();
  }

  hasExternalChange() {
    return false;
  }
}

// ==========================================
// 12. SMART STUDY OS ENGINE FACADE`
);

browserEngine = browserEngine
  .replace(
    /getRawTasksFile\(\) \{[\s\S]*?\}/,
    `getRawTasksFile() {
    return this.persistence.formatTasks(this.tasks);
  }`
  )
  .replace(
    /tasksFile:\s*path\.basename\(this\.persistence\.filePath\),/,
    `tasksFile: 'tasks.txt (local)',`
  );

const shimJs = `
(() => {
  'use strict';
  const engine = new SmartStudyOSEngine('tasks.txt (Browser Storage)');
  const origFetch = window.fetch ? window.fetch.bind(window) : null;

  function makeResponse(status, obj) {
    return Promise.resolve({
      ok: status >= 200 && status < 300,
      status,
      headers: { get: (k) => (k.toLowerCase() === 'content-type' ? 'application/json' : null) },
      json: () => Promise.resolve(obj),
      text: () => Promise.resolve(JSON.stringify(obj)),
    });
  }

  window.fetch = function(input, opts = {}) {
    const rawUrl = typeof input === 'string' ? input : input.url;
    if (!rawUrl || !rawUrl.startsWith('/api/')) {
      return origFetch ? origFetch(input, opts) : Promise.reject(new Error('Network unavailable'));
    }

    try {
      const url = new URL(rawUrl, window.location.origin || 'https://smart-study-os.vercel.app');
      const pathname = url.pathname;
      const method = (opts.method || 'GET').toUpperCase();
      const body = opts.body ? (typeof opts.body === 'string' ? JSON.parse(opts.body) : opts.body) : {};
      const studyHours = body.studyHours || url.searchParams.get('studyHours') || 6;
      const dailyStudyHours = body.dailyStudyHours || url.searchParams.get('dailyStudyHours') || 4;

      if (method === 'GET' && pathname === '/api/state') {
        return makeResponse(200, engine.getFullState({ studyHours, dailyStudyHours }));
      }
      if (method === 'GET' && pathname === '/api/raw-tasks') {
        return makeResponse(200, {
          ok: true,
          fileName: 'tasks.txt',
          filePath: 'Browser localStorage (C++ std::quoted compatible)',
          content: engine.getRawTasksFile(),
        });
      }
      if (method === 'POST' && pathname === '/api/tasks/clear-completed') {
        const result = engine.clearCompleted();
        return makeResponse(200, {
          ok: true,
          removed: result.removed,
          message: result.removed > 0 ? 'Cleared ' + result.removed + ' completed task' + (result.removed > 1 ? 's' : '') + '.' : 'No completed tasks to clear.',
          state: engine.getFullState({ studyHours, dailyStudyHours }),
        });
      }
      if (method === 'POST' && pathname === '/api/reload') {
        engine.reload();
        return makeResponse(200, {
          ok: true,
          message: 'Reloaded saved tasks',
          state: engine.getFullState({ studyHours, dailyStudyHours }),
        });
      }
      if (method === 'GET' && pathname === '/api/preview-priority') {
        const deadline = url.searchParams.get('deadline') || '';
        if (!engine.deadlineRisk.isValidDeadline(deadline)) return makeResponse(200, { valid: false });
        const priority = engine.deadlineRisk.calculatePriority(deadline);
        const remainingSeconds = engine.deadlineRisk.secondsRemaining(deadline);
        return makeResponse(200, {
          valid: true,
          priority,
          priorityName: engine.deadlineRisk.priorityName(priority),
          remainingSeconds,
          overdue: remainingSeconds < 0,
        });
      }
      if (method === 'POST' && pathname === '/api/tasks') {
        const task = engine.addTask(body);
        return makeResponse(201, {
          ok: true,
          message: 'Task "' + task.title + '" added (' + engine.deadlineRisk.priorityName(task.priority) + ' priority).',
          task,
          state: engine.getFullState({ studyHours, dailyStudyHours }),
        });
      }
      const idMatch = /^\\/api\\/tasks\\/(\\d+)$/.exec(pathname);
      if (idMatch && method === 'PUT') {
        const task = engine.updateTask(Number(idMatch[1]), body);
        return makeResponse(200, {
          ok: true,
          message: 'Task "' + task.title + '" updated.',
          task,
          state: engine.getFullState({ studyHours, dailyStudyHours }),
        });
      }
      if (idMatch && method === 'DELETE') {
        const task = engine.deleteTask(Number(idMatch[1]));
        return makeResponse(200, {
          ok: true,
          message: 'Deleted "' + task.title + '".',
          task,
          state: engine.getFullState({ studyHours, dailyStudyHours }),
        });
      }
      const toggleMatch = /^\\/api\\/tasks\\/(\\d+)\\/toggle$/.exec(pathname);
      if (toggleMatch && method === 'POST') {
        const task = engine.toggleComplete(Number(toggleMatch[1]), body.completed);
        return makeResponse(200, {
          ok: true,
          message: task.completed ? 'Marked "' + task.title + '" as completed!' : 'Reopened "' + task.title + '".',
          task,
          state: engine.getFullState({ studyHours, dailyStudyHours }),
        });
      }
      if (method === 'POST' && pathname === '/api/undo') {
        const res = engine.undo();
        return makeResponse(200, { ...res, state: engine.getFullState({ studyHours, dailyStudyHours }) });
      }
      if (method === 'POST' && pathname === '/api/redo') {
        const res = engine.redo();
        return makeResponse(200, { ...res, state: engine.getFullState({ studyHours, dailyStudyHours }) });
      }
      if (method === 'POST' && pathname === '/api/sort') {
        const sortRes = engine.sortByDeadline();
        return makeResponse(200, {
          ok: true,
          message: 'Sorted via Merge Sort (' + sortRes.stats.comparisons + ' comparisons, ' + sortRes.stats.merges + ' merges).',
          stats: sortRes.stats,
          state: engine.getFullState({ studyHours, dailyStudyHours }),
        });
      }
      if (method === 'GET' && pathname === '/api/search') {
        const q = url.searchParams.get('q') || '';
        const mode = url.searchParams.get('mode') || 'linear';
        const field = url.searchParams.get('field') || 'all';
        const result = mode === 'binary'
          ? engine.search.binarySearchByTitle(engine.tasks, q)
          : engine.search.linearSearch(engine.tasks, q, field);
        return makeResponse(200, result);
      }
      return makeResponse(404, { ok: false, error: 'Endpoint not found.' });
    } catch (err) {
      return makeResponse(400, { ok: false, error: err.message || 'Unexpected error.' });
    }
  };
})();
`;

const faviconTag =
  '<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 28 28%27%3E%3Crect x=%272%27 y=%272%27 width=%2724%27 height=%2724%27 rx=%277%27 fill=%27%236366F1%27/%3E%3Cpath d=%27M9.5 17.5L14 8.5L18.5 17.5M11 15h6%27 stroke=%27%23fff%27 stroke-width=%272.2%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27 fill=%27none%27/%3E%3C/svg%3E" />';

const indexOut = htmlRaw
  .replace('</head>', `  ${faviconTag}\n  <meta name="description" content="Smart Study OS — OOPs (C++) Academic Command Center with Crisis Radar, Study Planner, Analytics & UML Explorer." />\n</head>`)
  .replace('<span class="sync-title">tasks.txt Synced</span>', '<span class="sync-title">Cloud Ready (Local)</span>')
  .replace('<div class="sync-meta" id="syncMeta">Ready • C++ compatible format</div>', '<div class="sync-meta" id="syncMeta">Saved in browser • C++ format</div>')
  .replace('<script src="app.js"></script>', '<script src="engine-browser.js"></script>\n  <script src="app.js"></script>');

fs.writeFileSync(path.join(OUT_DIR, 'index.html'), indexOut, 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'styles.css'), cssRaw, 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'engine-browser.js'), browserEngine + '\n' + shimJs, 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'app.js'), appJsRaw, 'utf8');

console.log('VERCEL_DIST_BUILT_OK:', OUT_DIR);
for (const f of ['index.html', 'styles.css', 'engine-browser.js', 'app.js']) {
  const sz = fs.statSync(path.join(OUT_DIR, f)).size;
  console.log(`  - ${f}: ${sz} bytes`);
}
