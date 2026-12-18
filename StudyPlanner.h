#ifndef STUDYPLANNER_H
#define STUDYPLANNER_H

#include <iostream>
#include <vector>
#include <string>
#include <map>
#include <iomanip>
#include <ctime>
#include <algorithm>
#include <limits>

#include "Task.h"
#include "PriorityQueue.h"
#include "DeadlineRisk.h"

using namespace std;

class StudyPlanner {

private:

    DeadlineRisk deadlineRisk;

    // Get readable priority
    string getPlannerPriority(int priority) const {

        return deadlineRisk.priorityName(priority);
    }

    // Calculate remaining time
    string getRemainingTime(const string& deadline) const {

        if (!deadlineRisk.isValidDeadline(deadline)) {
            return "Invalid Deadline";
        }

        double seconds = deadlineRisk.secondsRemaining(deadline);

        if (seconds < 0) {
            return "OVERDUE";
        }

        int days = static_cast<int>(seconds / 86400);

        int hours = static_cast<int>(
            static_cast<long long>(seconds) % 86400 / 3600
        );

        return to_string(days) + " days, " +
               to_string(hours) + " hours";
    }

    // Display individual task
    void displayPlannedTask(const Task& t) const {

        cout << "\nTask: " << t.getTitle();

        cout << "\nSubject: " << t.getSubject();

        cout << "\nPriority: "
             << getPlannerPriority(t.getPriority());

        cout << "\nDeadline: " << t.getDeadline();

        cout << "\nTime Remaining: "
             << getRemainingTime(t.getDeadline());

        cout << "\nRequired Duration: "
             << t.getDuration() << " Hours";
    }

    // Display subject-wise allocation
    void displaySubjectAllocation(
        const map<string, int>& subjectHours
    ) const {

        cout << "\n\n======= SUBJECT-WISE TIME ALLOCATION =======";

        if (subjectHours.empty()) {

            cout << "\nNo Subject Allocated.";

            return;
        }

        for (const auto& item : subjectHours) {

            cout << "\n" << item.first
                 << " : " << item.second
                 << " Hours";
        }
    }

    // Display study plan suggestions
    void displaySuggestions(
        int skippedTasks,
        int plannedHours,
        int availableHours,
        int plannedTasks,
        int totalPending
    ) const {

        cout << "\n\n======= SMART SUGGESTIONS =======";

        if (skippedTasks > 0) {

            cout << "\nYou have tasks remaining.";

            cout << "\nConsider adding more study hours.";
        }

        if (plannedHours == availableHours) {

            cout << "\nYour available study time is fully utilized.";
        }

        if (plannedTasks == totalPending) {

            cout << "\nExcellent! All pending tasks fit in your plan.";
        }
    }

public:

    // Default Constructor
    StudyPlanner() {}

    // Main Study Planner
    void createStudyPlan(const vector<Task>& tasks) {

        int availableHours;

        cout << "\n========================================";
        cout << "\n       INTELLIGENT STUDY PLANNER";
        cout << "\n========================================";

        cout << "\nEnter Available Study Hours: ";

        cin >> availableHours;

        if (cin.fail() || availableHours <= 0) {

            cin.clear();

            cin.ignore(
                numeric_limits<streamsize>::max(),
                '\n'
            );

            cout << "\nInvalid Study Hours!\n";

            return;
        }

        // Priority Queue
        CustomPriorityQueue pq;

        int totalPending = 0;

        for (const Task& t : tasks) {

            if (!t.isCompleted()) {

                pq.push(t);

                totalPending++;
            }
        }

        if (pq.empty()) {

            cout << "\nAll Tasks Are Completed!";

            return;
        }

        int remainingHours = availableHours;

        int plannedHours = 0;

        int plannedTasks = 0;

        int skippedTasks = 0;

        int sessionNumber = 1;

        int consecutiveHours = 0;

        map<string, int> subjectHours;

        cout << "\n\n========== YOUR SMART STUDY SCHEDULE ==========\n";

        while (!pq.empty()) {

            Task t = pq.top();

            pq.pop();

            cout << "\n----------------------------------------";

            displayPlannedTask(t);

            if (t.getDuration() <= remainingHours) {

                cout << "\n\nSession Number: "
                     << sessionNumber++;

                cout << "\nStatus: INCLUDED IN STUDY PLAN";

                cout << "\nRecommended Action: Complete this task.";

                remainingHours -= t.getDuration();

                plannedHours += t.getDuration();

                plannedTasks++;

                subjectHours[t.getSubject()] += t.getDuration();

                consecutiveHours += t.getDuration();

                // Break Suggestion
                if (consecutiveHours >= 2) {

                    cout << "\n\nBREAK REMINDER: Take a 10-15 minute break.";

                    consecutiveHours = 0;
                }
            }

            else {

                cout << "\n\nStatus: NOT INCLUDED";

                cout << "\nReason: Not enough available study hours.";

                skippedTasks++;
            }
        }

        // Study Plan Summary
        cout << "\n\n========================================";

        cout << "\n          STUDY PLAN SUMMARY";

        cout << "\n========================================";

        cout << "\nAvailable Hours: "
             << availableHours;

        cout << "\nPlanned Hours: "
             << plannedHours;

        cout << "\nRemaining Hours: "
             << remainingHours;

        cout << "\nTotal Pending Tasks: "
             << totalPending;

        cout << "\nTasks Included: "
             << plannedTasks;

        cout << "\nTasks Skipped: "
             << skippedTasks;

        // Subject Wise Allocation
        displaySubjectAllocation(subjectHours);

        // Efficiency
        double efficiency =
            (plannedHours * 100.0) / availableHours;

        cout << fixed << setprecision(2);

        cout << "\n\nPlan Utilization: "
             << efficiency << "%";

        // Suggestions
        displaySuggestions(
            skippedTasks,
            plannedHours,
            availableHours,
            plannedTasks,
            totalPending
        );

        cout << "\n\nStudy Plan Generated Successfully!";

        cout << "\n========================================\n";
    }

    // Destructor
    ~StudyPlanner() {}

};

#endif