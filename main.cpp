#include <iostream>
#include <vector>
#include <string>
#include <limits>
#include <algorithm>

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

using namespace std;

// Global Variables
vector<Task> tasks;
int nextId = 1;

CustomStack<vector<Task>> undoStack;
CustomStack<vector<Task>> redoStack;


// Save Current State for Undo
void saveState() {
    undoStack.push(tasks);
    redoStack.clear();
}


// 1. Add New Task
void addTask() {

    Task t;

    t.id = nextId++;

    cin.ignore(numeric_limits<streamsize>::max(), '\n');

    cout << "\nEnter Task Title: ";
    getline(cin, t.title);

    cout << "Enter Subject: ";
    getline(cin, t.subject);

    cout << "Enter Deadline (YYYY-MM-DD): ";
    getline(cin, t.deadline);

    cout << "\nSelect Priority:";
    cout << "\n1. Low";
    cout << "\n2. Medium";
    cout << "\n3. High";

    cout << "\nEnter Priority: ";
    cin >> t.priority;

    while (t.priority < 1 || t.priority > 3) {
        cout << "Invalid Priority! Enter 1, 2 or 3: ";
        cin >> t.priority;
    }

    cout << "Enter Study Duration (Hours): ";
    cin >> t.duration;

    while (t.duration <= 0) {
        cout << "Enter a valid duration: ";
        cin >> t.duration;
    }

    t.completed = false;

    saveState();

    tasks.push_back(t);

    saveTasks(tasks);

    cout << "\nTask Added Successfully!";
    cout << "\nGenerated Task ID: " << t.id << "\n";
}


// 2. View All Tasks
void viewTasks() {

    cout << "\n========== ALL TASKS ==========\n";

    if (tasks.empty()) {
        cout << "\nNo Tasks Available!\n";
        return;
    }

    for (const Task& t : tasks) {

        cout << "\nTask ID: " << t.id;
        cout << "\nTitle: " << t.title;
        cout << "\nSubject: " << t.subject;
        cout << "\nDeadline: " << t.deadline;

        cout << "\nPriority: ";

        if (t.priority == 3)
            cout << "High";
        else if (t.priority == 2)
            cout << "Medium";
        else
            cout << "Low";

        cout << "\nDuration: " << t.duration << " Hours";

        cout << "\nStatus: ";

        if (t.completed)
            cout << "Completed";
        else
            cout << "Pending";

        cout << "\n-----------------------------";
    }

    cout << "\n";
}


// 3. Smart Priority Recommendation
void showSmartPriority() {

    cout << "\n========== SMART PRIORITY ==========\n";

    if (tasks.empty()) {
        cout << "\nNo Tasks Available!\n";
        return;
    }

    CustomPriorityQueue pq;

    for (const Task& t : tasks) {

        if (!t.completed) {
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
        cout << "\nTask: " << t.title;
        cout << "\nSubject: " << t.subject;

        cout << "\nPriority: ";

        if (t.priority == 3)
            cout << "High";
        else if (t.priority == 2)
            cout << "Medium";
        else
            cout << "Low";

        cout << "\nDeadline: " << t.deadline;
        cout << "\n-----------------------------";
    }

    cout << "\n";
}


// 4. Mark Task Completed
void markCompleted() {

    int id;

    cout << "\nEnter Task ID to Complete: ";
    cin >> id;

    int index = linearSearch(tasks, id);

    if (index == -1) {
        cout << "\nTask Not Found!\n";
        return;
    }

    if (tasks[index].completed) {
        cout << "\nTask Already Completed!\n";
        return;
    }

    saveState();

    tasks[index].completed = true;

    saveTasks(tasks);

    cout << "\nTask Marked as Completed Successfully!\n";
}


// 5. Delete Task
void deleteTask() {

    int id;

    cout << "\nEnter Task ID to Delete: ";
    cin >> id;

    int index = linearSearch(tasks, id);

    if (index == -1) {
        cout << "\nTask Not Found!\n";
        return;
    }

    saveState();

    tasks.erase(tasks.begin() + index);

    saveTasks(tasks);

    cout << "\nTask Deleted Successfully!\n";
}


// 6. Undo Operation
void undoOperation() {

    if (undoStack.empty()) {
        cout << "\nNothing to Undo!\n";
        return;
    }

    redoStack.push(tasks);

    tasks = undoStack.pop();

    saveTasks(tasks);

    cout << "\nUndo Successful!\n";
}


// 7. Redo Operation
void redoOperation() {

    if (redoStack.empty()) {
        cout << "\nNothing to Redo!\n";
        return;
    }

    undoStack.push(tasks);

    tasks = redoStack.pop();

    saveTasks(tasks);

    cout << "\nRedo Successful!\n";
}


// 8. Pending Task Queue
void processPendingTasks() {

    cout << "\n========== PENDING TASK QUEUE ==========\n";

    if (tasks.empty()) {
        cout << "\nNo Tasks Available!\n";
        return;
    }

    PendingQueue q;

    for (const Task& t : tasks) {

        if (!t.completed) {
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
        cout << ". " << t.title;
        cout << "\nSubject: " << t.subject;
        cout << "\nDeadline: " << t.deadline;

        q.dequeue();
    }

    cout << "\n\nPending Queue Displayed Successfully!\n";
}


// 9. Sort Tasks by Deadline
void sortTasksByDeadline() {

    cout << "\n========== SORT TASKS ==========\n";

    if (tasks.empty()) {
        cout << "\nNo Tasks Available!\n";
        return;
    }

    mergeSort(tasks, 0, tasks.size() - 1);

    cout << "\nTasks Sorted by Deadline Successfully!\n";

    viewTasks();
}


// 10. Search Tasks
void searchTasks() {

    int choice;

    cout << "\n========== SEARCH TASKS ==========\n";

    if (tasks.empty()) {
        cout << "\nNo Tasks Available!\n";
        return;
    }

    cout << "\n1. Search by Task ID (Linear Search)";
    cout << "\n2. Search by Task Title (Binary Search)";
    cout << "\n3. Search by Subject";
    cout << "\nEnter Choice: ";

    cin >> choice;

    if (choice == 1) {

        int id;

        cout << "\nEnter Task ID: ";
        cin >> id;

        int index = linearSearch(tasks, id);

        if (index == -1) {
            cout << "\nTask Not Found!\n";
        }
        else {

            Task t = tasks[index];

            cout << "\nTask Found!";
            cout << "\nID: " << t.id;
            cout << "\nTitle: " << t.title;
            cout << "\nSubject: " << t.subject;
            cout << "\nDeadline: " << t.deadline;
            cout << "\n";
        }
    }

    else if (choice == 2) {

        string title;

        cin.ignore(numeric_limits<streamsize>::max(), '\n');

        cout << "\nEnter Task Title: ";
        getline(cin, title);

        vector<Task> sortedTasks = tasks;

        // Sort temporary copy alphabetically
        for (int i = 0; i < sortedTasks.size(); i++) {

            for (int j = 0; j < sortedTasks.size() - i - 1; j++) {

                if (sortedTasks[j].title > sortedTasks[j + 1].title) {

                    swap(sortedTasks[j], sortedTasks[j + 1]);
                }
            }
        }

        int index = binarySearch(sortedTasks, title);

        if (index == -1) {
            cout << "\nTask Not Found!\n";
        }
        else {

            Task t = sortedTasks[index];

            cout << "\nTask Found!";
            cout << "\nID: " << t.id;
            cout << "\nTitle: " << t.title;
            cout << "\nSubject: " << t.subject;
            cout << "\nDeadline: " << t.deadline;
            cout << "\n";
        }
    }

    else if (choice == 3) {

        string subject;

        cin.ignore(numeric_limits<streamsize>::max(), '\n');

        cout << "\nEnter Subject Name: ";
        getline(cin, subject);

        searchBySubject(tasks, subject);
    }

    else {
        cout << "\nInvalid Search Choice!\n";
    }
}


// 11. Deadline Risk Detector
void showDeadlineRisk() {

    cout << "\n========== DEADLINE RISK DETECTOR ==========\n";

    if (tasks.empty()) {
        cout << "\nNo Tasks Available!\n";
        return;
    }

    deadlineRiskDetector(tasks);

    cout << "\n============================================\n";
}


// 12. Intelligent Study Session Planner
void showStudyPlanner() {

    cout << "\n========== INTELLIGENT STUDY PLANNER ==========\n";

    if (tasks.empty()) {
        cout << "\nNo Tasks Available!\n";
        return;
    }

    createStudyPlan(tasks);

    cout << "\n===============================================\n";
}


// 13. Student Productivity Analytics
void showProductivityAnalytics() {

    cout << "\n========== STUDENT PRODUCTIVITY ANALYTICS ==========\n";

    if (tasks.empty()) {
        cout << "\nNo Tasks Available for Analytics!\n";
        return;
    }

    showAnalytics(tasks);

    cout << "\n====================================================\n";
}


// MAIN FUNCTION
int main() {

    // Load Previously Saved Tasks
    loadTasks(tasks, nextId);

    int choice;

    do {

        cout << "\n\n";
        cout << "============================================\n";
        cout << "           SMART STUDY OS                   \n";
        cout << "   Intelligent Student Productivity Manager \n";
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
        cout << "\n0. Exit";

        cout << "\n\nEnter Your Choice: ";

        cin >> choice;

        if (cin.fail()) {

            cin.clear();

            cin.ignore(numeric_limits<streamsize>::max(), '\n');

            cout << "\nInvalid Input! Please Enter a Number.\n";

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

            case 0:

                saveTasks(tasks);

                cout << "\nAll Tasks Saved Successfully!";
                cout << "\nThank You for Using Smart Study OS!\n";

                break;

            default:
                cout << "\nInvalid Choice! Please Try Again.\n";
        }

    } while (choice != 0);

    return 0;
} 
