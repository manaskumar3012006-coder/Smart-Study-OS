'use strict';




// ==========================================
// 1. TASK MODEL (mirrors Task.h)
// ==========================================
class Task {
  constructor(id = 0, title = '', subject = '', deadline = '', priority = 1, duration = 0, completed = false) {
    this.id = Number(id);
    this.title = String(title);
    this.subject = String(subject);
    this.deadline = String(deadline);
    this.priority = Number(priority);
    this.duration = Number(duration);
    this.completed = Boolean(completed);
  }

  clone() {
    return new Task(this.id, this.title, this.subject, this.deadline, this.priority, this.duration, this.completed);
  }
}

// ==========================================
// 2. CUSTOM STACK (mirrors UndoRedo.h)
// ==========================================
class CustomStack {
  constructor(maxDepth = 100) {
    this.data = [];
    this.maxDepth = maxDepth;
  }

  push(value) {
    this.data.push(value);
    if (this.data.length > this.maxDepth) {
      this.data.shift();
    }
  }

  pop() {
    if (this.empty()) throw new Error('Stack is empty!');
    return this.data.pop();
  }

  top() {
    if (this.empty()) throw new Error('Stack is empty!');
    return this.data[this.data.length - 1];
  }

  empty() {
    return this.data.length === 0;
  }

  size() {
    return this.data.length;
  }

  clear() {
    this.data = [];
  }
}

// ==========================================
// 3. CUSTOM PRIORITY QUEUE (mirrors PriorityQueue.h)
//    Binary Max-Heap: Priority desc, Deadline asc, ID asc
// ==========================================
class CustomPriorityQueue {
  constructor() {
    this.heap = [];
  }

  higherPriority(a, b) {
    if (a.priority !== b.priority) return a.priority > b.priority;
    if (a.deadline !== b.deadline) return a.deadline < b.deadline;
    return a.id < b.id;
  }

  heapifyUp(index) {
    while (index > 0) {
      const parent = Math.floor((index - 1) / 2);
      if (this.higherPriority(this.heap[index], this.heap[parent])) {
        const tmp = this.heap[index];
        this.heap[index] = this.heap[parent];
        this.heap[parent] = tmp;
        index = parent;
      } else {
        break;
      }
    }
  }

  heapifyDown(index) {
    const size = this.heap.length;
    while (true) {
      let largest = index;
      const left = 2 * index + 1;
      const right = 2 * index + 2;

      if (left < size && this.higherPriority(this.heap[left], this.heap[largest])) {
        largest = left;
      }
      if (right < size && this.higherPriority(this.heap[right], this.heap[largest])) {
        largest = right;
      }
      if (largest !== index) {
        const tmp = this.heap[index];
        this.heap[index] = this.heap[largest];
        this.heap[largest] = tmp;
        index = largest;
      } else {
        break;
      }
    }
  }

  push(task) {
    this.heap.push(task.clone());
    this.heapifyUp(this.heap.length - 1);
  }

  empty() {
    return this.heap.length === 0;
  }

  size() {
    return this.heap.length;
  }

  top() {
    if (this.empty()) throw new Error('Priority Queue is empty!');
    return this.heap[0];
  }

  pop() {
    if (this.empty()) throw new Error('Priority Queue is empty!');
    const result = this.heap[0];
    if (this.heap.length === 1) {
      this.heap.pop();
      return result;
    }
    this.heap[0] = this.heap.pop();
    this.heapifyDown(0);
    return result;
  }

  snapshotArray() {
    return this.heap.map((t, index) => ({
      index,
      parentIndex: index === 0 ? null : Math.floor((index - 1) / 2),
      leftIndex: 2 * index + 1 < this.heap.length ? 2 * index + 1 : null,
      rightIndex: 2 * index + 2 < this.heap.length ? 2 * index + 2 : null,
      task: t.clone(),
    }));
  }

  clear() {
    this.heap = [];
  }
}

// ==========================================
// 4. PENDING QUEUE - FIFO (mirrors PendingQueue.h)
// ==========================================
class PendingQueue {
  constructor() {
    this.data = [];
    this.frontIndex = 0;
  }

  enqueue(task) {
    this.data.push(task.clone());
  }

  dequeue() {
    if (!this.empty()) this.frontIndex++;
  }

  front() {
    if (this.empty()) throw new Error('Queue is empty!');
    return this.data[this.frontIndex];
  }

  empty() {
    return this.frontIndex >= this.data.length;
  }

  size() {
    return this.data.length - this.frontIndex;
  }

  toArray() {
    return this.data.slice(this.frontIndex);
  }

  clear() {
    this.data = [];
    this.frontIndex = 0;
  }
}

// ==========================================
// 5. DEADLINE RISK (mirrors DeadlineRisk.h)
// ==========================================
class DeadlineRisk {
  parseDeadline(deadline) {
    if (typeof deadline !== 'string') return null;
    const trimmed = deadline.trim();
    if (!trimmed) return null;

    let match = /^(\d{4})-(\d{1,2})-(\d{1,2})\s+(\d{1,2}):(\d{1,2})$/.exec(trimmed);
    let year, month, day, hour, minute;

    if (match) {
      year = Number(match[1]);
      month = Number(match[2]);
      day = Number(match[3]);
      hour = Number(match[4]);
      minute = Number(match[5]);
    } else {
      match = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(trimmed);
      if (!match) return null;
      year = Number(match[1]);
      month = Number(match[2]);
      day = Number(match[3]);
      hour = 23;
      minute = 59;
    }

    if (month < 1 || month > 12 || day < 1 || day > 31 || hour < 0 || hour > 23 || minute < 0 || minute > 59) {
      return null;
    }

    const dt = new Date(year, month - 1, day, hour, minute, 0, 0);
    if (
      dt.getFullYear() !== year ||
      dt.getMonth() !== month - 1 ||
      dt.getDate() !== day ||
      dt.getHours() !== hour ||
      dt.getMinutes() !== minute
    ) {
      return null;
    }

    return dt;
  }

  isValidDeadline(deadline) {
    return this.parseDeadline(deadline) !== null;
  }

  secondsRemaining(deadline, nowMs = Date.now()) {
    const dt = this.parseDeadline(deadline);
    if (!dt) return -1;
    return (dt.getTime() - nowMs) / 1000.0;
  }

  daysRemaining(deadline, nowMs = Date.now()) {
    const seconds = this.secondsRemaining(deadline, nowMs);
    if (seconds < 0) return -1;
    return Math.floor(seconds / 86400);
  }

  calculatePriority(deadline, nowMs = Date.now()) {
    const remaining = this.secondsRemaining(deadline, nowMs);
    if (remaining <= 0) return 4;
    if (remaining <= 24 * 3600) return 4;
    if (remaining <= 72 * 3600) return 3;
    if (remaining <= 168 * 3600) return 2;
    return 1;
  }

  priorityName(priority) {
    switch (Number(priority)) {
      case 4:
        return 'Critical';
      case 3:
        return 'High';
      case 2:
        return 'Medium';
      default:
        return 'Low';
    }
  }

  updateAllPriorities(tasks, nowMs = Date.now()) {
    let changed = false;
    for (const task of tasks) {
      if (!task.completed && this.isValidDeadline(task.deadline)) {
        const newPriority = this.calculatePriority(task.deadline, nowMs);
        if (task.priority !== newPriority) {
          task.priority = newPriority;
          changed = true;
        }
      }
    }
    return changed;
  }

  detectAll(tasks, nowMs = Date.now()) {
    const summary = {
      overdue: 0,
      critical: 0,
      high: 0,
      medium: 0,
      low: 0,
      completed: 0,
    };

    const items = tasks.map((task) => {
      if (task.completed) {
        summary.completed++;
        return {
          task: task.clone(),
          valid: this.isValidDeadline(task.deadline),
          remainingSeconds: null,
          risk: 'COMPLETED',
          action: 'Task completed — great job!',
          timeText: 'Done',
          priorityName: this.priorityName(task.priority),
          deadlineEpochMs: this.parseDeadline(task.deadline)?.getTime() ?? null,
        };
      }

      const dt = this.parseDeadline(task.deadline);
      const remaining = dt ? (dt.getTime() - nowMs) / 1000.0 : -1;
      let risk = 'LOW';
      let action = 'You have sufficient time!';

      if (remaining < 0) {
        risk = 'OVERDUE';
        action = 'Complete this task as soon as possible!';
        summary.overdue++;
      } else if (remaining <= 24 * 3600) {
        risk = 'CRITICAL';
        action = 'Give this task immediate attention!';
        summary.critical++;
      } else if (remaining <= 72 * 3600) {
        risk = 'HIGH';
        action = 'Prioritise this task!';
        summary.high++;
      } else if (remaining <= 168 * 3600) {
        risk = 'MEDIUM';
        action = 'Plan your study time carefully!';
        summary.medium++;
      } else {
        risk = 'LOW';
        action = 'You have sufficient time!';
        summary.low++;
      }

      let timeText = 'OVERDUE';
      if (remaining >= 0) {
        const totalMinutes = Math.floor(remaining / 60);
        const days = Math.floor(totalMinutes / 1440);
        const hours = Math.floor((totalMinutes % 1440) / 60);
        const minutes = totalMinutes % 60;
        timeText = `${days} days, ${hours} hours, ${minutes} minutes`;
      }

      return {
        task: task.clone(),
        valid: dt !== null,
        remainingSeconds: remaining,
        risk,
        action,
        timeText,
        priorityName: this.priorityName(task.priority),
        deadlineEpochMs: dt ? dt.getTime() : null,
      };
    });

    return { summary, items };
  }
}

// ==========================================
// 6. SORTING - MERGE SORT (mirrors Sorting.h)
// ==========================================
class Sorting {
  sortByDeadline(tasks) {
    const arr = tasks.map((t) => t.clone());
    const stats = { comparisons: 0, merges: 0, algorithm: 'Merge Sort (O(n log n))' };

    const merge = (left, mid, right) => {
      const temp = [];
      let i = left;
      let j = mid + 1;

      while (i <= mid && j <= right) {
        stats.comparisons++;
        if (arr[i].deadline <= arr[j].deadline) {
          temp.push(arr[i++]);
        } else {
          temp.push(arr[j++]);
        }
      }
      while (i <= mid) temp.push(arr[i++]);
      while (j <= right) temp.push(arr[j++]);

      for (let k = 0; k < temp.length; k++) {
        arr[left + k] = temp[k];
      }
      stats.merges++;
    };

    const mergeSort = (left, right) => {
      if (left >= right) return;
      const mid = left + Math.floor((right - left) / 2);
      mergeSort(left, mid);
      mergeSort(mid + 1, right);
      merge(left, mid, right);
    };

    if (arr.length > 0) {
      mergeSort(0, arr.length - 1);
    }

    return { tasks: arr, stats };
  }
}

// ==========================================
// 7. SEARCH (mirrors Search.h & main.cpp)
// ==========================================
class Search {
  linearSearch(tasks, query, field = 'all') {
    const q = String(query || '').trim().toLowerCase();
    let comparisons = 0;
    const matches = [];

    for (const task of tasks) {
      comparisons++;
      if (!q) {
        matches.push(task.clone());
        continue;
      }
      const titleHit = task.title.toLowerCase().includes(q);
      const subjectHit = task.subject.toLowerCase().includes(q);
      if (
        (field === 'title' && titleHit) ||
        (field === 'subject' && subjectHit) ||
        (field === 'all' && (titleHit || subjectHit))
      ) {
        matches.push(task.clone());
      }
    }

    return {
      algorithm: 'Linear Search (O(n))',
      comparisons,
      field,
      query,
      matches,
    };
  }

  binarySearchByTitle(tasks, title) {
    const target = String(title || '').trim();
    const sorted = tasks
      .map((t) => t.clone())
      .sort((a, b) => a.title.toLowerCase().localeCompare(b.title.toLowerCase()));
    const trace = [];
    let left = 0;
    let right = sorted.length - 1;
    let comparisons = 0;
    let found = null;

    while (left <= right) {
      const mid = left + Math.floor((right - left) / 2);
      comparisons++;
      const midTitle = sorted[mid].title;
      const cmp = midTitle.toLowerCase().localeCompare(target.toLowerCase());
      trace.push({
        step: comparisons,
        left,
        mid,
        right,
        midTitle,
        relation: cmp === 0 ? 'MATCH' : cmp < 0 ? 'GO_RIGHT' : 'GO_LEFT',
      });

      if (cmp === 0) {
        found = sorted[mid];
        break;
      } else if (cmp < 0) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }

    return {
      algorithm: 'Binary Search by Title (O(log n))',
      comparisons,
      query: target,
      matches: found ? [found] : [],
      trace,
    };
  }
}

// ==========================================
// 8. STUDY PLANNER (mirrors StudyPlanner.h)
// ==========================================
class StudyPlanner {
  constructor(deadlineRisk) {
    this.deadlineRisk = deadlineRisk;
  }

  formatRemainingTime(deadline, nowMs) {
    if (!this.deadlineRisk.isValidDeadline(deadline)) return 'Invalid Deadline';
    const seconds = this.deadlineRisk.secondsRemaining(deadline, nowMs);
    if (seconds < 0) return 'OVERDUE';
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((Math.floor(seconds) % 86400) / 3600);
    return `${days} days, ${hours} hours`;
  }

  createStudyPlan(tasks, availableHoursRaw, nowMs = Date.now()) {
    const parsedHours = Math.floor(Number(availableHoursRaw));
    const availableHours = Number.isFinite(parsedHours) && parsedHours >= 1 ? Math.min(168, parsedHours) : 6;
    const pq = new CustomPriorityQueue();
    let totalPending = 0;

    for (const t of tasks) {
      if (!t.completed) {
        pq.push(t);
        totalPending++;
      }
    }

    if (pq.empty()) {
      return {
        availableHours,
        plannedHours: 0,
        remainingHours: availableHours,
        totalPending: 0,
        plannedTasks: 0,
        skippedTasks: 0,
        efficiency: 0,
        sessions: [],
        skipped: [],
        subjectAllocation: [],
        suggestions: ['All tasks are completed!'],
      };
    }

    let remainingHours = availableHours;
    let plannedHours = 0;
    let plannedTasks = 0;
    let skippedTasks = 0;
    let sessionNumber = 1;
    let consecutiveHours = 0;

    const subjectHours = new Map();
    const sessions = [];
    const skipped = [];

    while (!pq.empty()) {
      const t = pq.pop();
      const base = {
        task: t.clone(),
        priorityName: this.deadlineRisk.priorityName(t.priority),
        timeRemaining: this.formatRemainingTime(t.deadline, nowMs),
      };

      if (t.duration <= remainingHours) {
        const startHourOffset = plannedHours;
        remainingHours -= t.duration;
        plannedHours += t.duration;
        plannedTasks++;
        subjectHours.set(t.subject, (subjectHours.get(t.subject) || 0) + t.duration);
        consecutiveHours += t.duration;

        let breakAfter = false;
        if (consecutiveHours >= 2) {
          breakAfter = true;
          consecutiveHours = 0;
        }

        sessions.push({
          ...base,
          sessionNumber: sessionNumber++,
          status: 'INCLUDED',
          startHourOffset,
          endHourOffset: plannedHours,
          breakAfter,
          breakText: breakAfter ? 'Take a 10–15 minute break.' : null,
        });
      } else {
        skippedTasks++;
        skipped.push({
          ...base,
          status: 'SKIPPED',
          reason: 'Not enough available study hours.',
        });
      }
    }

    const subjectAllocation = Array.from(subjectHours.entries())
      .sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))
      .map(([subject, hours]) => ({
        subject,
        hours,
        share: plannedHours > 0 ? Number(((hours * 100) / plannedHours).toFixed(1)) : 0,
      }));

    const efficiency = Number(((plannedHours * 100) / availableHours).toFixed(2));
    const suggestions = [];

    if (skippedTasks > 0) {
      suggestions.push('You have tasks remaining. Consider adding more study hours.');
    }
    if (plannedHours === availableHours) {
      suggestions.push('Your available study time is fully utilized.');
    }
    if (plannedTasks === totalPending) {
      suggestions.push('Excellent! All pending tasks fit in your plan.');
    }
    if (suggestions.length === 0) {
      suggestions.push('You have buffer hours left — use them for quick revision.');
    }

    return {
      availableHours,
      plannedHours,
      remainingHours,
      totalPending,
      plannedTasks,
      skippedTasks,
      efficiency,
      sessions,
      skipped,
      subjectAllocation,
      suggestions,
    };
  }
}

// ==========================================
// 9. ANALYTICS (mirrors Analytics.h)
// ==========================================
class Analytics {
  constructor(deadlineRisk) {
    this.deadlineRisk = deadlineRisk;
  }

  compute(tasks, nowMs = Date.now()) {
    const totalTasks = tasks.length;
    if (totalTasks === 0) {
      return {
        totalTasks: 0,
        completedTasks: 0,
        pendingTasks: 0,
        overdueTasks: 0,
        totalHours: 0,
        completedHours: 0,
        pendingHours: 0,
        criticalTasks: 0,
        highTasks: 0,
        mediumTasks: 0,
        lowTasks: 0,
        completionRate: 0,
        pendingRate: 0,
        productivityScore: 0,
        performanceLabel: 'NO DATA',
        subjectStats: [],
        recommendations: [{ level: 'info', text: 'No tasks available yet. Add your first task to unlock analytics.' }],
      };
    }

    let completedTasks = 0;
    let pendingTasks = 0;
    let overdueTasks = 0;
    let totalHours = 0;
    let completedHours = 0;
    let pendingHours = 0;
    let criticalTasks = 0;
    let highTasks = 0;
    let mediumTasks = 0;
    let lowTasks = 0;

    const subjectMap = new Map();

    for (const t of tasks) {
      totalHours += t.duration;
      if (!subjectMap.has(t.subject)) {
        subjectMap.set(t.subject, {
          subject: t.subject,
          tasks: 0,
          completedTasks: 0,
          pendingTasks: 0,
          hours: 0,
          completedHours: 0,
          pendingHours: 0,
        });
      }
      const s = subjectMap.get(t.subject);
      s.tasks++;
      s.hours += t.duration;

      if (t.completed) {
        completedTasks++;
        completedHours += t.duration;
        s.completedTasks++;
        s.completedHours += t.duration;
      } else {
        pendingTasks++;
        pendingHours += t.duration;
        s.pendingTasks++;
        s.pendingHours += t.duration;

        if (t.priority === 4) criticalTasks++;
        else if (t.priority === 3) highTasks++;
        else if (t.priority === 2) mediumTasks++;
        else lowTasks++;

        if (this.deadlineRisk.secondsRemaining(t.deadline, nowMs) < 0) {
          overdueTasks++;
        }
      }
    }

    const completionRate = Number(((completedTasks * 100) / totalTasks).toFixed(2));
    const pendingRate = Number(((pendingTasks * 100) / totalTasks).toFixed(2));
    const productivityScore = completionRate;

    let performanceLabel = 'LOW';
    if (productivityScore >= 90) performanceLabel = 'EXCELLENT';
    else if (productivityScore >= 70) performanceLabel = 'VERY GOOD';
    else if (productivityScore >= 50) performanceLabel = 'GOOD';
    else if (productivityScore >= 30) performanceLabel = 'NEEDS IMPROVEMENT';

    const subjectStats = Array.from(subjectMap.values()).sort((a, b) =>
      a.subject < b.subject ? -1 : a.subject > b.subject ? 1 : 0
    );

    const recommendations = [];
    if (overdueTasks > 0) {
      recommendations.push({
        level: 'danger',
        text: `You have ${overdueTasks} overdue task${overdueTasks > 1 ? 's' : ''}. Focus on overdue tasks first.`,
      });
    }
    if (criticalTasks > 0) {
      recommendations.push({
        level: 'danger',
        text: `${criticalTasks} critical priority task${criticalTasks > 1 ? 's' : ''} need immediate attention.`,
      });
    }
    if (pendingTasks > 0) {
      recommendations.push({
        level: 'info',
        text: `You still have ${pendingTasks} pending task${pendingTasks > 1 ? 's' : ''}. Use the Study Planner to organize them.`,
      });
    }
    if (completionRate >= 80) {
      recommendations.push({ level: 'success', text: 'Excellent task completion rate! Keep up the momentum.' });
    } else if (completionRate < 50) {
      recommendations.push({ level: 'warn', text: 'Try completing smaller tasks first to build momentum.' });
    }
    if (pendingHours > 0) {
      recommendations.push({ level: 'info', text: `Remaining study workload: ${pendingHours} hours.` });
    }
    if (pendingTasks === 0) {
      recommendations.push({ level: 'success', text: 'Congratulations! All tasks completed.' });
    }

    return {
      totalTasks,
      completedTasks,
      pendingTasks,
      overdueTasks,
      totalHours,
      completedHours,
      pendingHours,
      criticalTasks,
      highTasks,
      mediumTasks,
      lowTasks,
      completionRate,
      pendingRate,
      productivityScore,
      performanceLabel,
      subjectStats,
      recommendations,
    };
  }
}

// ==========================================
// 10. ACADEMIC CRISIS RADAR (mirrors AcademicCrisisRadar.h)
// ==========================================
class AcademicCrisisRadar {
  constructor(deadlineRisk) {
    this.deadlineRisk = deadlineRisk;
  }

  analyze(tasks, dailyStudyHoursRaw = 4, nowMs = Date.now()) {
    let dailyStudyHours = Number(dailyStudyHoursRaw);
    if (!Number.isFinite(dailyStudyHours) || dailyStudyHours <= 0) dailyStudyHours = 4;
    if (dailyStudyHours > 24) dailyStudyHours = 24;

    const pendingInfos = [];
    const invalidTasks = [];
    let totalWorkload = 0;
    let overdueTasks = 0;
    let completedTasks = 0;

    for (const task of tasks) {
      if (task.completed) {
        completedTasks++;
        continue;
      }

      if (!this.deadlineRisk.isValidDeadline(task.deadline)) {
        invalidTasks.push(task.clone());
        continue;
      }

      const remainingSeconds = this.deadlineRisk.secondsRemaining(task.deadline, nowMs);
      const remainingHours = remainingSeconds / 3600.0;
      if (remainingSeconds < 0) overdueTasks++;

      const daysLeft = Math.max(0.0, remainingSeconds / 86400.0);
      const availableHours = daysLeft * dailyStudyHours;
      const deficit = Math.max(0.0, task.duration - availableHours);

      let taskRisk = 'MANAGEABLE';
      if (remainingHours < 0) taskRisk = 'OVERDUE';
      else if (deficit > 0) taskRisk = 'HIGH - Insufficient available time';
      else if (remainingHours <= 24) taskRisk = 'CRITICAL - Deadline is near';
      else if (remainingHours <= 72) taskRisk = 'HIGH';

      pendingInfos.push({
        task: task.clone(),
        priorityName: this.deadlineRisk.priorityName(task.priority),
        remainingHours: Number(remainingHours.toFixed(2)),
        availableHours: Number(availableHours.toFixed(2)),
        workloadDeficit: Number(deficit.toFixed(2)),
        taskRisk,
      });

      totalWorkload += task.duration;
    }

    pendingInfos.sort((a, b) => a.remainingHours - b.remainingHours);

    if (pendingInfos.length === 0) {
      return {
        dailyStudyHours,
        pendingCount: 0,
        completedCount: completedTasks,
        totalWorkload: 0,
        totalAvailableHours: 0,
        workloadDeficit: 0,
        overdueTasks: 0,
        riskScore: 0,
        riskLevel: 'LOW',
        pendingTasks: [],
        collisions: [],
        recoveryPlan: ['All tasks are completed! Stay consistent and review upcoming schedules.'],
        recommendedOrder: [],
        invalidTasks,
        note: 'Risk score is a rule-based estimate, not a guaranteed prediction of academic results.',
      };
    }

    let maxDaysLeft = 0;
    for (const info of pendingInfos) {
      const daysLeft = Math.max(0.0, info.remainingHours / 24.0);
      if (daysLeft > maxDaysLeft) maxDaysLeft = daysLeft;
    }

    const totalAvailableHours = maxDaysLeft * dailyStudyHours;
    const workloadDeficit = Math.max(0.0, totalWorkload - totalAvailableHours);

    let riskScore = 0;
    if (totalWorkload > totalAvailableHours) {
      const overloadRatio = (totalWorkload - totalAvailableHours) / Math.max(1.0, totalWorkload);
      riskScore += Math.trunc(overloadRatio * 70);
    }
    riskScore += overdueTasks * 15;
    riskScore = Math.min(100, riskScore);

    let riskLevel = 'LOW';
    if (riskScore >= 70) riskLevel = 'CRITICAL';
    else if (riskScore >= 40) riskLevel = 'HIGH';
    else if (riskScore >= 20) riskLevel = 'MODERATE';

    // Detect deadline collisions (same YYYY-MM-DD)
    const collisions = [];
    for (let i = 0; i < pendingInfos.length; i++) {
      for (let j = i + 1; j < pendingInfos.length; j++) {
        const first = pendingInfos[i].task;
        const second = pendingInfos[j].task;
        if (first.deadline.slice(0, 10) === second.deadline.slice(0, 10)) {
          collisions.push({
            date: first.deadline.slice(0, 10),
            first: first.title,
            second: second.title,
            firstId: first.id,
            secondId: second.id,
          });
        }
      }
    }

    const recoveryPlan = [];
    if (overdueTasks > 0) recoveryPlan.push('Review overdue tasks immediately.');
    if (totalWorkload > totalAvailableHours) {
      recoveryPlan.push('Workload exceeds available study time.');
      recoveryPlan.push('Reorganize your study schedule.');
    }
    if (collisions.length > 0) {
      recoveryPlan.push('Start tasks with shared deadlines early.');
    }
    if (riskLevel === 'LOW' || riskLevel === 'MODERATE') {
      recoveryPlan.push('Follow your schedule and review progress daily.');
    }

    const recommendedOrder = pendingInfos.map((info, idx) => ({
      rank: idx + 1,
      id: info.task.id,
      title: info.task.title,
      subject: info.task.subject,
      priority: info.task.priority,
      priorityName: info.priorityName,
      deadline: info.task.deadline,
    }));

    return {
      dailyStudyHours,
      pendingCount: pendingInfos.length,
      completedCount: completedTasks,
      totalWorkload: Number(totalWorkload.toFixed(2)),
      totalAvailableHours: Number(totalAvailableHours.toFixed(2)),
      workloadDeficit: Number(workloadDeficit.toFixed(2)),
      overdueTasks,
      riskScore,
      riskLevel,
      pendingTasks: pendingInfos,
      collisions,
      recoveryPlan,
      recommendedOrder,
      invalidTasks,
      note: 'Risk score is a rule-based estimate, not a guaranteed prediction of academic results.',
    };
  }
}

// ==========================================
// 11. PERSISTENCE (mirrors Persistence.h)
//     Exact C++ std::quoted 7-line-per-task format
// ==========================================
const INITIAL_TASKS_TXT = "7\n\"DSA assignment\"\n\"DSA\"\n\"2026-12-21\"\n2\n2\n0\n8\n\"DE practical\"\n\"DE\"\n\"2026-12-25\"\n1\n1\n0\n9\n\"SE assignment\"\n\"SE\"\n\"2026-12-19\"\n3\n2\n0\n10\n\"Maths questions\"\n\"Maths\"\n\"2026-12-29\"\n1\n3\n0\n11\n\"dsa practical\"\n\"dsa\"\n\"2026-12-20 23:59\"\n3\n2\n0\n12\n\"dsa project\"\n\"dsa\"\n\"2026-12-20 23:59\"\n3\n2\n0\n";
const LS_KEY = 'smart_study_os_tasks_txt_v1';

class Persistence {
  constructor(filePath) {
    this.filePath = filePath || 'tasks.txt (Browser Storage)';
    this.lastMtimeMs = Date.now();
  }

  quote(str) {
    const escaped = String(str).replace(/\\/g, '\\\\').replace(/"/g, '\\"');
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
    return lines.join('\n') + (lines.length ? '\n' : '');
  }

  tokenize(content) {
    const tokens = [];
    let i = 0;
    const len = content.length;
    while (i < len) {
      while (i < len && /\s/.test(content[i])) i++;
      if (i >= len) break;
      if (content[i] === '"') {
        i++;
        let val = '';
        while (i < len && content[i] !== '"') {
          if (content[i] === '\\' && i + 1 < len) {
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
        while (i < len && !/\s/.test(content[i])) val += content[i++];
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
// 12. SMART STUDY OS ENGINE FACADE
// ==========================================
class SmartStudyOSEngine {
  constructor(tasksFilePath) {
    this.persistence = new Persistence(tasksFilePath);
    this.deadlineRisk = new DeadlineRisk();
    this.sorting = new Sorting();
    this.search = new Search();
    this.studyPlanner = new StudyPlanner(this.deadlineRisk);
    this.analytics = new Analytics(this.deadlineRisk);
    this.radar = new AcademicCrisisRadar(this.deadlineRisk);
    this.undoStack = new CustomStack(100);
    this.redoStack = new CustomStack(100);
    this.tasks = [];
    this.nextId = 1;
    this.lastSortStats = null;
    this.reload();
  }

  cloneTasks(list = this.tasks) {
    return list.map((t) => t.clone());
  }

  saveState() {
    this.undoStack.push(this.cloneTasks());
    this.redoStack.clear();
  }

  reload() {
    const loaded = this.persistence.loadTasks();
    this.tasks = loaded.tasks;
    this.nextId = loaded.nextId;
    const changed = this.deadlineRisk.updateAllPriorities(this.tasks);
    if (changed && loaded.existed) {
      this.persistence.saveTasks(this.tasks);
    }
    return this.getFullState();
  }

  syncIfModifiedExternally() {
    if (this.persistence.hasExternalChange()) {
      this.reload();
    }
  }

  getPriorityQueueSnapshot() {
    const pq = new CustomPriorityQueue();
    for (const t of this.tasks) {
      if (!t.completed) pq.push(t);
    }
    const heapArray = pq.snapshotArray();
    const ranked = [];
    let rank = 1;
    while (!pq.empty()) {
      const t = pq.pop();
      ranked.push({
        rank: rank++,
        task: t.clone(),
        priorityName: this.deadlineRisk.priorityName(t.priority),
      });
    }
    return { size: heapArray.length, heapArray, ranked };
  }

  getPendingQueueSnapshot() {
    const q = new PendingQueue();
    for (const t of this.tasks) {
      if (!t.completed) q.enqueue(t);
    }
    const items = q.toArray().map((t, idx) => ({
      position: idx + 1,
      isFront: idx === 0,
      isRear: idx === q.size() - 1,
      task: t.clone(),
      priorityName: this.deadlineRisk.priorityName(t.priority),
    }));
    return { size: q.size(), items };
  }

  addTask({ title, subject, deadline, duration }) {
    this.syncIfModifiedExternally();
    const cleanTitle = String(title || '').trim();
    const cleanSubject = String(subject || '').trim();
    const cleanDeadline = String(deadline || '').trim();
    const numDuration = Number.parseInt(duration, 10);

    if (!cleanTitle) throw new Error('Task title is required.');
    if (!cleanSubject) throw new Error('Subject is required.');
    if (!this.deadlineRisk.isValidDeadline(cleanDeadline)) {
      throw new Error('Invalid deadline! Use YYYY-MM-DD or YYYY-MM-DD HH:MM (24-hour).');
    }
    if (!Number.isFinite(numDuration) || numDuration <= 0) {
      throw new Error('Duration must be a positive whole number of hours.');
    }

    const priority = this.deadlineRisk.calculatePriority(cleanDeadline);
    this.saveState();
    const task = new Task(this.nextId++, cleanTitle, cleanSubject, cleanDeadline, priority, numDuration, false);
    this.tasks.push(task);
    this.persistence.saveTasks(this.tasks);
    return task;
  }

  updateTask(id, { title, subject, deadline, duration, completed }) {
    this.syncIfModifiedExternally();
    const idx = this.tasks.findIndex((t) => t.id === Number(id));
    if (idx === -1) throw new Error('Task not found.');

    const current = this.tasks[idx];
    const cleanTitle = title !== undefined ? String(title).trim() : current.title;
    const cleanSubject = subject !== undefined ? String(subject).trim() : current.subject;
    const cleanDeadline = deadline !== undefined ? String(deadline).trim() : current.deadline;
    const numDuration = duration !== undefined ? Number.parseInt(duration, 10) : current.duration;
    const nextCompleted = completed !== undefined ? Boolean(completed) : current.completed;

    if (!cleanTitle) throw new Error('Task title is required.');
    if (!cleanSubject) throw new Error('Subject is required.');
    if (!this.deadlineRisk.isValidDeadline(cleanDeadline)) {
      throw new Error('Invalid deadline! Use YYYY-MM-DD or YYYY-MM-DD HH:MM (24-hour).');
    }
    if (!Number.isFinite(numDuration) || numDuration <= 0) {
      throw new Error('Duration must be a positive whole number of hours.');
    }

    this.saveState();
    const priority = nextCompleted ? current.priority : this.deadlineRisk.calculatePriority(cleanDeadline);
    this.tasks[idx] = new Task(current.id, cleanTitle, cleanSubject, cleanDeadline, priority, numDuration, nextCompleted);
    this.persistence.saveTasks(this.tasks);
    return this.tasks[idx];
  }

  toggleComplete(id, completedOverride) {
    this.syncIfModifiedExternally();
    const idx = this.tasks.findIndex((t) => t.id === Number(id));
    if (idx === -1) throw new Error('Task not found.');

    const next = completedOverride !== undefined ? Boolean(completedOverride) : !this.tasks[idx].completed;
    if (this.tasks[idx].completed === next) return this.tasks[idx];

    this.saveState();
    this.tasks[idx].completed = next;
    if (!next && this.deadlineRisk.isValidDeadline(this.tasks[idx].deadline)) {
      this.tasks[idx].priority = this.deadlineRisk.calculatePriority(this.tasks[idx].deadline);
    }
    this.persistence.saveTasks(this.tasks);
    return this.tasks[idx];
  }

  deleteTask(id) {
    this.syncIfModifiedExternally();
    const idx = this.tasks.findIndex((t) => t.id === Number(id));
    if (idx === -1) throw new Error('Task not found.');

    this.saveState();
    const [removed] = this.tasks.splice(idx, 1);
    this.persistence.saveTasks(this.tasks);
    return removed;
  }

  undo() {
    if (this.undoStack.empty()) return { ok: false, message: 'Nothing to Undo!' };
    this.redoStack.push(this.cloneTasks());
    this.tasks = this.undoStack.pop();
    this.deadlineRisk.updateAllPriorities(this.tasks);
    this.persistence.saveTasks(this.tasks);
    return { ok: true, message: 'Undo Successful!' };
  }

  redo() {
    if (this.redoStack.empty()) return { ok: false, message: 'Nothing to Redo!' };
    this.undoStack.push(this.cloneTasks());
    this.tasks = this.redoStack.pop();
    this.deadlineRisk.updateAllPriorities(this.tasks);
    this.persistence.saveTasks(this.tasks);
    return { ok: true, message: 'Redo Successful!' };
  }

  sortByDeadline() {
    this.syncIfModifiedExternally();
    if (this.tasks.length === 0) return { stats: { comparisons: 0, merges: 0, algorithm: 'Merge Sort (O(n log n))' } };
    this.saveState();
    const result = this.sorting.sortByDeadline(this.tasks);
    this.tasks = result.tasks;
    this.lastSortStats = result.stats;
    this.persistence.saveTasks(this.tasks);
    return result;
  }

  clearCompleted() {
    this.syncIfModifiedExternally();
    const completedCount = this.tasks.filter((t) => t.completed).length;
    if (completedCount === 0) return { removed: 0 };
    this.saveState();
    this.tasks = this.tasks.filter((t) => !t.completed);
    this.persistence.saveTasks(this.tasks);
    return { removed: completedCount };
  }

  getRawTasksFile() {
    return this.persistence.formatTasks(this.tasks);
  }

  getFullState({ studyHours = 6, dailyStudyHours = 4 } = {}) {
    this.syncIfModifiedExternally();
    const nowMs = Date.now();
    this.deadlineRisk.updateAllPriorities(this.tasks, nowMs);

    const priorityQueue = this.getPriorityQueueSnapshot();
    const pendingQueue = this.getPendingQueueSnapshot();
    const deadlineRisk = this.deadlineRisk.detectAll(this.tasks, nowMs);
    const analytics = this.analytics.compute(this.tasks, nowMs);
    const studyPlan = this.studyPlanner.createStudyPlan(this.tasks, studyHours, nowMs);
    const crisisRadar = this.radar.analyze(this.tasks, dailyStudyHours, nowMs);

    const subjects = Array.from(new Set(this.tasks.map((t) => t.subject))).sort((a, b) =>
      a < b ? -1 : a > b ? 1 : 0
    );

    return {
      serverTimeMs: nowMs,
      tasksFile: 'tasks.txt (local)',
      tasksFilePath: this.persistence.filePath,
      tasks: this.tasks.map((t) => ({
        ...t.clone(),
        priorityName: this.deadlineRisk.priorityName(t.priority),
        deadlineEpochMs: this.deadlineRisk.parseDeadline(t.deadline)?.getTime() ?? null,
        remainingSeconds: t.completed ? null : this.deadlineRisk.secondsRemaining(t.deadline, nowMs),
      })),
      subjects,
      undoCount: this.undoStack.size(),
      redoCount: this.redoStack.size(),
      lastSortStats: this.lastSortStats,
      priorityQueue,
      pendingQueue,
      deadlineRisk,
      analytics,
      studyPlan,
      crisisRadar,
    };
  }
}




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
      const idMatch = /^\/api\/tasks\/(\d+)$/.exec(pathname);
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
      const toggleMatch = /^\/api\/tasks\/(\d+)\/toggle$/.exec(pathname);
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
