# Smart Study OS — OOPs Project Documentation & Viva Guide

**Language:** C++ (Core OOP Engine) + Optional Interactive Web Dashboard  
**Data Storage:** `tasks.txt` (persistent `std::quoted` file format)

---

## 1. Project Overview

**Smart Study OS** is an intelligent student productivity manager built in C++ using **Object-Oriented Programming (OOP)** principles and **custom Data Structures & Algorithms (DSA)**. It manages study tasks, automatically assigns urgency-based priorities, detects deadline risks and collisions, generates greedy study schedules with break reminders, computes productivity analytics, and predicts academic overload via the **Academic Crisis Radar**.

---

## 2. Clean Submission Architecture

| File | Class / Component | Responsibility |
| :--- | :--- | :--- |
| `main.cpp` | Menu Controller | Connects all OOP modules and drives the 14-feature CLI |
| `Task.h` | `Task` | Core task entity with encapsulated fields, constructors & getters/setters |
| `PriorityQueue.h` | `CustomPriorityQueue` | Binary Max-Heap ordering tasks by Priority → Deadline → ID |
| `PendingQueue.h` | `PendingQueue` | FIFO queue for sequential processing of pending tasks |
| `UndoRedo.h` | `CustomStack<T>` | Generic template LIFO stack powering Undo & Redo snapshots |
| `Sorting.h` | `Sorting` | Recursive Merge Sort (`O(n log n)`) by deadline |
| `Search.h` | `Search` | Linear Search (ID/Title/Subject) & Binary Search (Title) |
| `DeadlineRisk.h` | `DeadlineRisk` | Date/time validation, countdown math, auto-priority & risk report |
| `StudyPlanner.h` | `StudyPlanner` | Greedy priority-based study session scheduler with break reminders |
| `Analytics.h` | `Analytics` | Completion metrics, subject breakdown, productivity score & tips |
| `Persistence.h` | `Persistence` | Save/load tasks using `std::quoted` in `tasks.txt` |
| `AcademicCrisisRadar.h` | `TaskRiskInfo`, `AcademicCrisisRadar` | Workload deficit, overdue penalty, collision detection & recovery plan |
| `tasks.txt` | Data File | Persistent 7-line-per-task storage |
| `SmartStudyOS_Shareable.html` *(optional bonus)* | Standalone Web UI | Visual interactive dashboard mirroring the C++ classes (zero install) |

> **Before zipping for submission**, consider excluding leftover/large build artifacts so the folder stays clean: `tempCodeRunnerFile.cpp`, old nested `Smart study OS/` folder, and extra standalone executables (`Analytics.exe`, `DeadlineRisk.exe`, `Persistence.exe`, `main.exe`).

---

## 3. OOP Concepts Demonstrated (Mapped to Actual Code)

1. **Classes & Objects**
   - 12 modular classes across dedicated header files with include guards (`#ifndef ... #define ... #endif`).
   - Instantiated as objects in `main.cpp` (`deadlineRisk`, `studyPlanner`, `sorting`, `analytics`, `persistence`, `radar`, `undoStack`, `redoStack`).

2. **Encapsulation (Data Hiding)**
   - Data members are declared `private` and accessed strictly through `public` member functions:
     - `Task`: `id`, `title`, `subject`, `deadline`, `priority`, `duration`, `completed`
     - `CustomPriorityQueue`: internal `heap` vector
     - `PendingQueue`: `data` vector and `frontIndex`
     - `CustomStack<T>`: internal `data` vector
     - `Persistence`: `fileName`
     - `AcademicCrisisRadar` & `TaskRiskInfo`: computed risk fields and task info

3. **Abstraction**
   - Complex internal logic is hidden in `private` helper methods while exposing clean `public` interfaces:
     - `PriorityQueue.h`: `heapifyUp()`, `heapifyDown()`, `higherPriority()` hidden behind `push()`, `top()`, `pop()`.
     - `Sorting.h`: `merge()` hidden behind `sortByDeadline()`.
     - `DeadlineRisk.h`: `convertDeadline()` calendar validation hidden behind `isValidDeadline()`, `calculatePriority()`, `deadlineRiskDetector()`.
     - `AcademicCrisisRadar.h`: `calculateRisk()`, `displayTaskAnalysis()`, `detectDeadlineCollision()`, `displayRecoveryPlan()` hidden behind `analyze()`.

4. **Constructors, Destructors & Constructor Overloading**
   - **Default + Parameterized Constructors (Overloading):**
     - `Task()` and `Task(int id, string title, string subject, string deadline, int priority, int duration, bool completed = false)`
     - `Persistence()` and `Persistence(string fileName)`
   - **Parameterized Constructor:** `TaskRiskInfo(Task t, double remaining, double available, double deficit)`
   - **Destructors:** Every class defines a destructor; container classes (`CustomPriorityQueue`, `PendingQueue`, `CustomStack`, `Analytics`, `AcademicCrisisRadar`) release internal containers via `clear()`.

5. **Generic Programming (Class Templates)**
   - `template <typename T> class CustomStack` in `UndoRedo.h`.
   - Reused in `main.cpp` as `CustomStack<vector<Task>>` for both `undoStack` and `redoStack`.

6. **Composition ("Has-A" Relationship)**
   - `StudyPlanner` *has-a* `DeadlineRisk` and uses `CustomPriorityQueue`.
   - `Analytics` *has-a* `DeadlineRisk`.
   - `AcademicCrisisRadar` *has-a* `DeadlineRisk` and stores `vector<TaskRiskInfo>`.
   - `TaskRiskInfo` *has-a* `Task`.

7. **Const-Correctness & Pass-by-Reference**
   - Read-only getters and query methods are marked `const` (`getTitle() const`, `empty() const`, `isValidDeadline(...) const`, etc.).
   - Large objects/vectors are passed by `const&` (`const vector<Task>& tasks`, `const Task& t`) to prevent unnecessary copies.

8. **Exception Handling**
   - Invalid operations on empty data structures throw `std::runtime_error`:
     - `CustomPriorityQueue::top()` / `pop()`
     - `PendingQueue::front()`
     - `CustomStack::pop()` / `top()`

9. **File Handling (Stream I/O)**
   - `Persistence.h` uses `std::ifstream`, `std::ofstream`, and `std::quoted` to safely persist titles/subjects containing spaces or quotes.

---

## 4. How to Compile & Run

### Core C++ Console Application (Primary OOP Submission)
```bash
g++ -std=c++14 main.cpp -o SmartStudyOS.exe
./SmartStudyOS.exe
```

### Optional Interactive Web UI (Bonus Demo)
- **Zero-setup demo (recommended for presentation):** Open `SmartStudyOS_Shareable.html` directly in any browser.
- **Live `tasks.txt`-synced server (requires Node.js):** Double-click `start_ui.bat` or run `node ui/server.js`, then open `http://localhost:3847`.

> **Note:** The optional web UI mirrors the C++ OOP classes and reads/writes the same `tasks.txt` format as `Persistence.h`. All core OOP grading requirements live directly in the C++ source files (`main.cpp` and `*.h`).

---

## 5. Quick Viva Questions & Crisp Answers

- **Q1: Why didn't you put everything inside `main.cpp`?**  
  *A:* Using separate header classes enforces modularity, encapsulation, and single responsibility — each module (sorting, analytics, crisis radar, persistence) can be maintained or reused independently.

- **Q2: Where did you use Templates?**  
  *A:* In `UndoRedo.h` (`template <typename T> class CustomStack`), which lets the stack store any type — here `vector<Task>` snapshots for undo/redo.

- **Q3: How does your Priority Queue break ties?**  
  *A:* First by higher priority (`4` Critical > `3` High > `2` Medium > `1` Low), then earlier deadline string, then smaller task ID.

- **Q4: How is the Academic Crisis Radar risk score calculated?**  
  *A:* Overload component adds `int(((totalWorkload - totalAvailableHours) / max(1.0, totalWorkload)) * 70)` when workload exceeds capacity, plus `15` points per overdue task, capped at `100`. Risk levels: `LOW (<20)`, `MODERATE (20–39)`, `HIGH (40–69)`, `CRITICAL (≥70)`.

- **Q5: Where could you extend this project with Inheritance & Runtime Polymorphism?**  
  *A:* By defining an abstract base class (e.g., `Analyzer` with a pure `virtual void analyze(const vector<Task>&) = 0;`) inherited by `Analytics`, `DeadlineRisk`, and `AcademicCrisisRadar`, enabling polymorphic execution through base-class pointers.
