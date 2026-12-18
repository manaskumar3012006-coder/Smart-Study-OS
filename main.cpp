#include <iostream>
#include <vector>
#include <string>
#include <limits>
#include <algorithm>
#include <cctype>

#include "Task.h"
#include "PriorityQueue.h"
#include "UndoRedo.h"
#include "PendingQueue.h"
#include "Sorting.h"
#include "Search.h"
#include "DeadlineRisk.h"
#include "StudyPlanner.h"
#include "Analytics.h"
#include "Persistence.h"
#include "AcademicCrisisRadar.h"

using namespace std;


// ==========================================
// GLOBAL OBJECTS AND VARIABLES
// ==========================================

vector<Task> tasks;

int nextId = 1;

CustomStack<vector<Task>> undoStack;
CustomStack<vector<Task>> redoStack;

DeadlineRisk deadlineRisk;
StudyPlanner studyPlanner;
Sorting sorting;
Analytics analytics;
Persistence persistence;
AcademicCrisisRadar radar;


// ==========================================
// HELPER FUNCTIONS
// ==========================================

// Save current state for Undo
void saveState() {

    undoStack.push(tasks);

    redoStack.clear();
}


// Convert string to lowercase
string toLowerCase(string str) {

    transform(
        str.begin(),
        str.end(),
        str.begin(),
        [](unsigned char c) {
            return static_cast<char>(tolower(c));
        }
    );

    return str;
}


// Display task details
void displayTask(const Task& t) {

    cout << "\nTitle: " << t.getTitle();

    cout << "\nSubject: " << t.getSubject();

    cout << "\nDeadline: " << t.getDeadline();

    cout << "\nPriority: "
         << deadlineRisk.priorityName(t.getPriority());

    cout << "\nDuration: "
         << t.getDuration() << " Hours";

    cout << "\nStatus: "
         << (t.isCompleted() ? "Completed" : "Pending");

    cout << "\n-----------------------------";
}


// ==========================================
// SELECT TASK WITHOUT ID
// ==========================================

int selectTaskByName() {

    if (tasks.empty()) {

        cout << "\nNo Tasks Available!\n";

        return -1;
    }

    string input;

    cout << "\nEnter Subject Name or Task Title: ";

    cin.ignore(
        numeric_limits<streamsize>::max(),
        '\n'
    );

    getline(cin, input);

    input = toLowerCase(input);

    if (input.empty()) {

        cout << "\nInput cannot be empty!\n";

        return -1;
    }

    vector<int> matches;

    // Find matching tasks
    for (int i = 0; i < static_cast<int>(tasks.size()); i++) {

        string title = toLowerCase(tasks[i].getTitle());

        string subject = toLowerCase(tasks[i].getSubject());

        if (title.find(input) != string::npos ||
            subject.find(input) != string::npos) {

            matches.push_back(i);
        }
    }

    if (matches.empty()) {

        cout << "\nNo Matching Task Found!\n";

        return -1;
    }

    // Only one matching task
    if (matches.size() == 1) {

        return matches[0];
    }

    // Multiple matching tasks
    cout << "\nMultiple Tasks Found:\n";

    for (int index : matches) {

        displayTask(tasks[index]);
    }

    string exactTitle;

    cout << "\n\nEnter Exact Task Title: ";

    getline(cin, exactTitle);

    exactTitle = toLowerCase(exactTitle);

    vector<int> titleMatches;

    for (int index : matches) {

        if (toLowerCase(tasks[index].getTitle()) == exactTitle) {

            titleMatches.push_back(index);
        }
    }

    if (titleMatches.empty()) {

        cout << "\nTask Not Found!\n";

        return -1;
    }

    if (titleMatches.size() == 1) {

        return titleMatches[0];
    }

    // Same title exists more than once
    cout << "\nSame Task Title Found More Than Once.\n";

    string deadline;

    cout << "\nEnter Exact Deadline (YYYY-MM-DD HH:MM): ";

    getline(cin, deadline);

    for (int index : titleMatches) {

        if (tasks[index].getDeadline() == deadline) {

            return index;
        }
    }

    cout << "\nMatching Task Not Found!\n";

    return -1;
}


// ==========================================
// 1. ADD NEW TASK
// ==========================================

void addTask() {

    Task t;

    t.setId(nextId++);

    cin.ignore(
        numeric_limits<streamsize>::max(),
        '\n'
    );

    string title;
    string subject;
    string deadline;

    int duration;

    cout << "\nEnter Task Title: ";

    getline(cin, title);

    cout << "Enter Subject: ";

    getline(cin, subject);

    cout << "Enter Deadline (YYYY-MM-DD HH:MM, 24-hour format): ";

    getline(cin, deadline);

    while (!deadlineRisk.isValidDeadline(deadline)) {

        cout << "\nInvalid date/time! Example: 2026-12-20 18:30\n";

        cout << "Enter Deadline (YYYY-MM-DD HH:MM): ";

        getline(cin, deadline);
    }

    // Automatically calculate priority
    int priority = deadlineRisk.calculatePriority(deadline);

    t.setTitle(title);

    t.setSubject(subject);

    t.setDeadline(deadline);

    t.setPriority(priority);

    cout << "\nAutomatically Assigned Priority: "
         << deadlineRisk.priorityName(priority) << "\n";

    cout << "Enter Study Duration (Hours): ";

    cin >> duration;

    while (cin.fail() || duration <= 0) {

        cin.clear();

        cin.ignore(
            numeric_limits<streamsize>::max(),
            '\n'
        );

        cout << "Enter a valid duration: ";

        cin >> duration;
    }

    t.setDuration(duration);

    t.setCompleted(false);

    saveState();

    tasks.push_back(t);

    persistence.saveTasks(tasks);

    cout << "\nTask Added Successfully!\n";
}


// ==========================================
// 2. VIEW ALL TASKS
// ==========================================

void viewTasks() {

    cout << "\n========== ALL TASKS ==========\n";

    if (tasks.empty()) {

        cout << "\nNo Tasks Available!\n";

        return;
    }

    for (const Task& t : tasks) {

        displayTask(t);
    }

    cout << "\n";
}


// ==========================================
// 3. SMART PRIORITY RECOMMENDATION
// ==========================================

void showSmartPriority() {

    cout << "\n========== SMART PRIORITY ==========\n";

    if (tasks.empty()) {

        cout << "\nNo Tasks Available!\n";

        return;
    }

    CustomPriorityQueue pq;

    for (const Task& t : tasks) {

        if (!t.isCompleted()) {

            pq.push(t);
        }
    }

    if (pq.empty()) {

        cout << "\nAll Tasks Are Completed!\n";

        return;
    }

    int rank = 1;

    cout << "\nRecommended Task Order:\n";

    while (!pq.empty()) {

        Task t = pq.top();

        pq.pop();

        cout << "\nRank: " << rank++;

        displayTask(t);
    }

    cout << "\n";
}


// ==========================================
// 4. MARK TASK COMPLETED
// ==========================================

void markCompleted() {

    cout << "\n========== COMPLETE TASK ==========\n";

    int index = selectTaskByName();

    if (index == -1) {

        return;
    }

    if (tasks[index].isCompleted()) {

        cout << "\nTask Already Completed!\n";

        return;
    }

    saveState();

    tasks[index].markCompleted();

    persistence.saveTasks(tasks);

    cout << "\nTask Completed Successfully!\n";

    cout << "Task: " << tasks[index].getTitle() << "\n";
}


// ==========================================
// 5. DELETE TASK
// ==========================================

void deleteTask() {

    cout << "\n========== DELETE TASK ==========\n";

    int index = selectTaskByName();

    if (index == -1) {

        return;
    }

    cout << "\nSelected Task: "
         << tasks[index].getTitle();

    char confirm;

    cout << "\nAre you sure you want to delete this task? (Y/N): ";

    cin >> confirm;

    if (confirm == 'Y' || confirm == 'y') {

        saveState();

        tasks.erase(tasks.begin() + index);

        persistence.saveTasks(tasks);

        cout << "\nTask Deleted Successfully!\n";
    }

    else {

        cout << "\nDeletion Cancelled!\n";
    }
}


// ==========================================
// 6. UNDO OPERATION
// ==========================================

void undoOperation() {

    if (undoStack.empty()) {

        cout << "\nNothing to Undo!\n";

        return;
    }

    redoStack.push(tasks);

    tasks = undoStack.pop();

    persistence.saveTasks(tasks);

    cout << "\nUndo Successful!\n";
}


// ==========================================
// 7. REDO OPERATION
// ==========================================

void redoOperation() {

    if (redoStack.empty()) {

        cout << "\nNothing to Redo!\n";

        return;
    }

    undoStack.push(tasks);

    tasks = redoStack.pop();

    persistence.saveTasks(tasks);

    cout << "\nRedo Successful!\n";
}


// ==========================================
// 8. PENDING TASK QUEUE
// ==========================================

void processPendingTasks() {

    cout << "\n========== PENDING TASK QUEUE ==========\n";

    if (tasks.empty()) {

        cout << "\nNo Tasks Available!\n";

        return;
    }

    PendingQueue q;

    for (const Task& t : tasks) {

        if (!t.isCompleted()) {

            q.enqueue(t);
        }
    }

    if (q.empty()) {

        cout << "\nNo Pending Tasks!\n";

        return;
    }

    cout << "\nTasks in FIFO Order:\n";

    int count = 1;

    while (!q.empty()) {

        Task t = q.front();

        cout << "\n" << count++;

        cout << ". " << t.getTitle();

        cout << "\nSubject: " << t.getSubject();

        cout << "\nDeadline: " << t.getDeadline();

        q.dequeue();
    }

    cout << "\n\nPending Queue Displayed Successfully!\n";
}


// ==========================================
// 9. SORT TASKS BY DEADLINE
// ==========================================

void sortTasksByDeadline() {

    cout << "\n========== SORT TASKS ==========\n";

    if (tasks.empty()) {

        cout << "\nNo Tasks Available!\n";

        return;
    }

    sorting.sortByDeadline(tasks);

    cout << "\nTasks Sorted by Deadline Successfully!\n";

    viewTasks();
}


// ==========================================
// 10. SEARCH TASKS
// ==========================================

void searchTasks() {

    int choice;

    cout << "\n========== SEARCH TASKS ==========\n";

    if (tasks.empty()) {

        cout << "\nNo Tasks Available!\n";

        return;
    }

    cout << "\n1. Search by Task Title";

    cout << "\n2. Search by Subject";

    cout << "\nEnter Choice: ";

    cin >> choice;

    cin.ignore(
        numeric_limits<streamsize>::max(),
        '\n'
    );

    string input;

    if (choice == 1) {

        cout << "\nEnter Task Title: ";
    }

    else if (choice == 2) {

        cout << "\nEnter Subject Name: ";
    }

    else {

        cout << "\nInvalid Search Choice!\n";

        return;
    }

    getline(cin, input);

    input = toLowerCase(input);

    if (input.empty()) {

        cout << "\nSearch Input Cannot Be Empty!\n";

        return;
    }

    bool found = false;

    for (const Task& t : tasks) {

        string value;

        if (choice == 1) {

            value = toLowerCase(t.getTitle());
        }

        else {

            value = toLowerCase(t.getSubject());
        }

        if (value.find(input) != string::npos) {

            cout << "\nTask Found!\n";

            displayTask(t);

            found = true;
        }
    }

    if (!found) {

        cout << "\nNo Matching Task Found!\n";
    }

    cout << "\n";
}


// ==========================================
// 11. DEADLINE RISK DETECTOR
// ==========================================

void showDeadlineRisk() {

    cout << "\n========== DEADLINE RISK DETECTOR ==========\n";

    if (tasks.empty()) {

        cout << "\nNo Tasks Available!\n";

        return;
    }

    deadlineRisk.deadlineRiskDetector(tasks);

    cout << "\n============================================\n";
}


// ==========================================
// 12. INTELLIGENT STUDY SESSION PLANNER
// ==========================================

void showStudyPlanner() {

    cout << "\n========== INTELLIGENT STUDY PLANNER ==========\n";

    if (tasks.empty()) {

        cout << "\nNo Tasks Available!\n";

        return;
    }

    studyPlanner.createStudyPlan(tasks);

    cout << "\n===============================================\n";
}


// ==========================================
// 13. STUDENT PRODUCTIVITY ANALYTICS
// ==========================================

void showProductivityAnalytics() {

    cout << "\n========== STUDENT PRODUCTIVITY ANALYTICS ==========\n";

    if (tasks.empty()) {

        cout << "\nNo Tasks Available for Analytics!\n";

        return;
    }

    analytics.showAnalytics(tasks);

    cout << "\n====================================================\n";
}


// ==========================================
// 14. ACADEMIC CRISIS RADAR
// ==========================================

void showAcademicCrisisRadar() {

    cout << "\n========== ACADEMIC CRISIS RADAR ==========\n";

    if (tasks.empty()) {

        cout << "\nNo Tasks Available!\n";

        return;
    }

    radar.analyze(tasks);

    cout << "\n===========================================\n";
}


// ==========================================
// MAIN FUNCTION
// ==========================================

int main() {

    // Load previously saved tasks
    persistence.loadTasks(tasks, nextId);

    int choice = -1;

    do {

        // Automatically update pending task priorities
        deadlineRisk.updateAllPriorities(tasks);

        persistence.saveTasks(tasks);

        cout << "\n\n";

        cout << "============================================\n";

        cout << "              SMART STUDY OS                \n";

        cout << "    Intelligent Student Productivity Manager \n";

        cout << "============================================\n";

        cout << "\n1. Add New Task";

        cout << "\n2. View All Tasks";

        cout << "\n3. Smart Priority Recommendation";

        cout << "\n4. Mark Task Completed";

        cout << "\n5. Delete Task";

        cout << "\n6. Undo";

        cout << "\n7. Redo";

        cout << "\n8. Pending Task Queue";

        cout << "\n9. Sort Tasks by Deadline";

        cout << "\n10. Search Tasks";

        cout << "\n11. Deadline Risk Detector";

        cout << "\n12. Intelligent Study Session Planner";

        cout << "\n13. Student Productivity Analytics";

        cout << "\n14. Academic Crisis Radar";

        cout << "\n0. Exit";

        cout << "\n\nEnter Your Choice: ";

        cin >> choice;

        if (cin.fail()) {

            cin.clear();

            cin.ignore(
                numeric_limits<streamsize>::max(),
                '\n'
            );

            cout << "\nInvalid Input! Please Enter a Number.\n";

            choice = -1;

            continue;
        }

        switch (choice) {

            case 1:

                addTask();

                break;

            case 2:

                viewTasks();

                break;

            case 3:

                showSmartPriority();

                break;

            case 4:

                markCompleted();

                break;

            case 5:

                deleteTask();

                break;

            case 6:

                undoOperation();

                break;

            case 7:

                redoOperation();

                break;

            case 8:

                processPendingTasks();

                break;

            case 9:

                sortTasksByDeadline();

                break;

            case 10:

                searchTasks();

                break;

            case 11:

                showDeadlineRisk();

                break;

            case 12:

                showStudyPlanner();

                break;

            case 13:

                showProductivityAnalytics();

                break;

            case 14:

                showAcademicCrisisRadar();

                break;

            case 0:

                persistence.saveTasks(tasks);

                cout << "\nAll Tasks Saved Successfully!";

                cout << "\nThank You for Using Smart Study OS!\n";

                break;

            default:

                cout << "\nInvalid Choice! Please Try Again.\n";
        }

    } while (choice != 0);

    return 0;
}