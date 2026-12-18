'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const { SmartStudyOSEngine } = require('./engine');

const PORT = Number(process.env.PORT) || 3847;
const PUBLIC_DIR = path.join(__dirname, 'public');
const TASKS_FILE = path.join(__dirname, '..', 'tasks.txt');

const engine = new SmartStudyOSEngine(TASKS_FILE);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 1024 * 1024) {
        reject(new Error('Request body too large.'));
        req.destroy();
      }
    });
    req.on('end', () => {
      if (!raw.trim()) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON payload.'));
      }
    });
    req.on('error', reject);
  });
}

function serveStatic(reqPath, res) {
  const safePath = reqPath === '/' ? '/index.html' : reqPath;
  const fullPath = path.normalize(path.join(PUBLIC_DIR, safePath));
  if (!fullPath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }
  fs.readFile(fullPath, (err, content) => {
    if (err) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': 'no-store',
    });
    res.end(content);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const pathname = url.pathname;

  try {
    // Health / State
    if (req.method === 'GET' && pathname === '/api/state') {
      const studyHours = url.searchParams.get('studyHours') || 6;
      const dailyStudyHours = url.searchParams.get('dailyStudyHours') || 4;
      return sendJson(res, 200, engine.getFullState({ studyHours, dailyStudyHours }));
    }

    // Raw tasks.txt viewer
    if (req.method === 'GET' && pathname === '/api/raw-tasks') {
      engine.syncIfModifiedExternally();
      return sendJson(res, 200, {
        ok: true,
        fileName: path.basename(TASKS_FILE),
        filePath: TASKS_FILE,
        content: engine.getRawTasksFile(),
      });
    }

    // Clear all completed tasks (undoable)
    if (req.method === 'POST' && pathname === '/api/tasks/clear-completed') {
      const body = await readJsonBody(req);
      const result = engine.clearCompleted();
      return sendJson(res, 200, {
        ok: true,
        removed: result.removed,
        message:
          result.removed > 0
            ? `Cleared ${result.removed} completed task${result.removed > 1 ? 's' : ''}.`
            : 'No completed tasks to clear.',
        state: engine.getFullState({
          studyHours: body.studyHours || 6,
          dailyStudyHours: body.dailyStudyHours || 4,
        }),
      });
    }

    // Force reload from tasks.txt
    if (req.method === 'POST' && pathname === '/api/reload') {
      const body = await readJsonBody(req);
      engine.reload();
      return sendJson(res, 200, {
        ok: true,
        message: 'Reloaded from tasks.txt',
        state: engine.getFullState({
          studyHours: body.studyHours || 6,
          dailyStudyHours: body.dailyStudyHours || 4,
        }),
      });
    }

    // Preview priority for a deadline
    if (req.method === 'GET' && pathname === '/api/preview-priority') {
      const deadline = url.searchParams.get('deadline') || '';
      const valid = engine.deadlineRisk.isValidDeadline(deadline);
      if (!valid) {
        return sendJson(res, 200, { valid: false });
      }
      const priority = engine.deadlineRisk.calculatePriority(deadline);
      const remainingSeconds = engine.deadlineRisk.secondsRemaining(deadline);
      return sendJson(res, 200, {
        valid: true,
        priority,
        priorityName: engine.deadlineRisk.priorityName(priority),
        remainingSeconds,
        overdue: remainingSeconds < 0,
      });
    }

    // Add task
    if (req.method === 'POST' && pathname === '/api/tasks') {
      const body = await readJsonBody(req);
      const task = engine.addTask(body);
      return sendJson(res, 201, {
        ok: true,
        message: `Task "${task.title}" added (${engine.deadlineRisk.priorityName(task.priority)} priority).`,
        task,
        state: engine.getFullState({
          studyHours: body.studyHours || 6,
          dailyStudyHours: body.dailyStudyHours || 4,
        }),
      });
    }

    // Update task
    const taskIdMatch = /^\/api\/tasks\/(\d+)$/.exec(pathname);
    if (taskIdMatch && req.method === 'PUT') {
      const body = await readJsonBody(req);
      const task = engine.updateTask(Number(taskIdMatch[1]), body);
      return sendJson(res, 200, {
        ok: true,
        message: `Task "${task.title}" updated.`,
        task,
        state: engine.getFullState({
          studyHours: body.studyHours || 6,
          dailyStudyHours: body.dailyStudyHours || 4,
        }),
      });
    }

    // Delete task
    if (taskIdMatch && req.method === 'DELETE') {
      const body = await readJsonBody(req);
      const task = engine.deleteTask(Number(taskIdMatch[1]));
      return sendJson(res, 200, {
        ok: true,
        message: `Deleted "${task.title}".`,
        task,
        state: engine.getFullState({
          studyHours: body.studyHours || url.searchParams.get('studyHours') || 6,
          dailyStudyHours: body.dailyStudyHours || url.searchParams.get('dailyStudyHours') || 4,
        }),
      });
    }

    // Toggle task completion
    const toggleMatch = /^\/api\/tasks\/(\d+)\/toggle$/.exec(pathname);
    if (toggleMatch && req.method === 'POST') {
      const body = await readJsonBody(req);
      const task = engine.toggleComplete(Number(toggleMatch[1]), body.completed);
      return sendJson(res, 200, {
        ok: true,
        message: task.completed
          ? `Marked "${task.title}" as completed!`
          : `Reopened "${task.title}".`,
        task,
        state: engine.getFullState({
          studyHours: body.studyHours || 6,
          dailyStudyHours: body.dailyStudyHours || 4,
        }),
      });
    }

    // Undo / Redo
    if (req.method === 'POST' && pathname === '/api/undo') {
      const body = await readJsonBody(req);
      const resUndo = engine.undo();
      return sendJson(res, 200, {
        ...resUndo,
        state: engine.getFullState({
          studyHours: body.studyHours || 6,
          dailyStudyHours: body.dailyStudyHours || 4,
        }),
      });
    }

    if (req.method === 'POST' && pathname === '/api/redo') {
      const body = await readJsonBody(req);
      const resRedo = engine.redo();
      return sendJson(res, 200, {
        ...resRedo,
        state: engine.getFullState({
          studyHours: body.studyHours || 6,
          dailyStudyHours: body.dailyStudyHours || 4,
        }),
      });
    }

    // Merge sort by deadline
    if (req.method === 'POST' && pathname === '/api/sort') {
      const body = await readJsonBody(req);
      const sortRes = engine.sortByDeadline();
      return sendJson(res, 200, {
        ok: true,
        message: `Sorted via Merge Sort (${sortRes.stats.comparisons} comparisons, ${sortRes.stats.merges} merges).`,
        stats: sortRes.stats,
        state: engine.getFullState({
          studyHours: body.studyHours || 6,
          dailyStudyHours: body.dailyStudyHours || 4,
        }),
      });
    }

    // Search (linear or binary)
    if (req.method === 'GET' && pathname === '/api/search') {
      engine.syncIfModifiedExternally();
      const q = url.searchParams.get('q') || '';
      const mode = url.searchParams.get('mode') || 'linear';
      const field = url.searchParams.get('field') || 'all';
      const result =
        mode === 'binary'
          ? engine.search.binarySearchByTitle(engine.tasks, q)
          : engine.search.linearSearch(engine.tasks, q, field);
      return sendJson(res, 200, result);
    }

    // Static assets
    if (req.method === 'GET' && !pathname.startsWith('/api/')) {
      return serveStatic(pathname, res);
    }

    return sendJson(res, 404, { ok: false, error: 'Endpoint not found.' });
  } catch (err) {
    return sendJson(res, 400, { ok: false, error: err.message || 'Unexpected error.' });
  }
});

const HOST = process.env.HOST || '127.0.0.1';

server.listen(PORT, HOST, () => {
  console.log('==============================================');
  console.log('   SMART STUDY OS — WEB COMMAND CENTER');
  console.log(`   URL:   http://localhost:${PORT}`);
  console.log(`   DATA:  ${TASKS_FILE}`);
  console.log('==============================================');
});
