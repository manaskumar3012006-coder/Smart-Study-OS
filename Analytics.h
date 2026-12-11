#ifndef ANALYTICS_H
#define ANALYTICS_H

#include <iostream>
#include <vector>
#include <map>
#include <iomanip>

#include "Task.h"

using namespace std;


void showAnalytics(vector<Task>& tasks) {

    if (tasks.empty()) {
        cout << "\nNo Data Available for Analytics!\n";
        return;
    }

    int totalTasks = tasks.size();
    int completedTasks = 0;
    int pendingTasks = 0;

    int totalHours = 0;
    int completedHours = 0;
    int pendingHours = 0;

    map<string, int> subjectCount;

    // Analyse all tasks
    for (const Task& t : tasks) {

        totalHours += t.duration;

        subjectCount[t.subject]++;

        if (t.completed) {

            completedTasks++;
            completedHours += t.duration;
        }
        else {

            pendingTasks++;
            pendingHours += t.duration;
        }
    }

    double completionPercentage =
        (completedTasks * 100.0) / totalTasks;


    // Display Dashboard
    cout << "\n";
    cout << "====================================\n";
    cout << "       STUDENT ANALYTICS             \n";
    cout << "====================================\n";

    cout << "\nTotal Tasks: " << totalTasks;

    cout << "\nCompleted Tasks: " << completedTasks;

    cout << "\nPending Tasks: " << pendingTasks;

    cout << fixed << setprecision(2);

    cout << "\nCompletion Percentage: "
         << completionPercentage << "%";

    cout << "\n\n======= STUDY HOURS ANALYSIS =======";

    cout << "\nTotal Study Hours: " << totalHours;

    cout << "\nCompleted Study Hours: " << completedHours;

    cout << "\nPending Study Hours: " << pendingHours;


    // Subject-wise Distribution
    cout << "\n\n======= SUBJECT-WISE DISTRIBUTION =======";

    for (const auto& item : subjectCount) {

        cout << "\n" << item.first
             << " : " << item.second << " Tasks";
    }


    // Productivity Message
    cout << "\n\n======= PRODUCTIVITY REPORT =======";

    if (completionPercentage == 100) {

        cout << "\nExcellent! All tasks completed!";
    }
    else if (completionPercentage >= 70) {

        cout << "\nGreat progress! Keep it up!";
    }
    else if (completionPercentage >= 40) {

        cout << "\nGood start! Try to complete more tasks.";
    }
    else {

        cout << "\nYou have many pending tasks. Make a study plan!";
    }

    cout << "\n\n====================================\n";
}

#endif/