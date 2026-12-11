#ifndef STUDYPLANNER_H
#define STUDYPLANNER_H

#include <iostream>
#include <vector>

#include "Task.h"
#include "PriorityQueue.h"

using namespace std;


void createStudyPlan(vector<Task>& tasks) {

    int availableHours;

    cout << "\n======= SMART STUDY PLANNER =======";

    cout << "\nEnter your available study hours: ";
    cin >> availableHours;

    if (availableHours <= 0) {
        cout << "\nPlease enter valid study hours!\n";
        return;
    }

    // Custom Max Heap
    CustomPriorityQueue pq;

    // Add pending tasks to priority queue
    for (const Task& t : tasks) {

        if (!t.completed) {
            pq.push(t);
        }
    }

    if (pq.empty()) {
        cout << "\nNo Pending Tasks Available!\n";
        return;
    }

    int remainingHours = availableHours;
    int plannedHours = 0;
    int skippedTasks = 0;

    cout << "\n======= RECOMMENDED STUDY PLAN =======\n";

    while (!pq.empty()) {

        Task t = pq.top();
        pq.pop();

        if (t.duration <= remainingHours) {

            cout << "\nTask: " << t.title;
            cout << "\nSubject: " << t.subject;
            cout << "\nPriority: " << t.priority;
            cout << "\nDuration: " << t.duration << " hours";
            cout << "\nDeadline: " << t.deadline;

            cout << "\nStatus: Added to Study Plan";

            remainingHours -= t.duration;
            plannedHours += t.duration;
        }

        else {

            cout << "\nSkipped Task: " << t.title;
            cout << "\nReason: Not enough available hours.";

            skippedTasks++;
        }

        cout << "\n--------------------------------";
    }

    cout << "\n\n======= STUDY PLAN SUMMARY =======";

    cout << "\nAvailable Hours: " << availableHours;
    cout << "\nPlanned Hours: " << plannedHours;
    cout << "\nRemaining Hours: " << remainingHours;
    cout << "\nSkipped Tasks: " << skippedTasks;

    cout << "\n\nStudy Plan Generated Successfully!\n";
}

#endif