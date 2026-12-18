#ifndef ANALYTICS_H
#define ANALYTICS_H

#include <iostream>
#include <vector>
#include <map>
#include <iomanip>
#include <string>

#include "Task.h"
#include "DeadlineRisk.h"

using namespace std;

class Analytics {

private:

    // Deadline Risk Object
    DeadlineRisk deadlineRisk;

    // Basic Counters
    int totalTasks;
    int completedTasks;
    int pendingTasks;

    int totalHours;
    int completedHours;
    int pendingHours;

    int overdueTasks;

    // Priority Counters
    int criticalTasks;
    int highTasks;
    int mediumTasks;
    int lowTasks;

    // Subject Analysis
    map<string, int> subjectTasks;
    map<string, int> subjectHours;

    double completionRate;
    double pendingRate;
    double productivityScore;

    // Reset all counters
    void resetAnalytics() {

        totalTasks = 0;
        completedTasks = 0;
        pendingTasks = 0;

        totalHours = 0;
        completedHours = 0;
        pendingHours = 0;

        overdueTasks = 0;

        criticalTasks = 0;
        highTasks = 0;
        mediumTasks = 0;
        lowTasks = 0;

        completionRate = 0;
        pendingRate = 0;
        productivityScore = 0;

        subjectTasks.clear();
        subjectHours.clear();
    }

    // Analyse individual tasks
    void analyseTasks(const vector<Task>& tasks) {

        for (const Task& t : tasks) {

            totalTasks++;

            totalHours += t.getDuration();

            subjectTasks[t.getSubject()]++;

            subjectHours[t.getSubject()] += t.getDuration();

            if (t.isCompleted()) {

                completedTasks++;

                completedHours += t.getDuration();
            }

            else {

                pendingTasks++;

                pendingHours += t.getDuration();

                if (t.getPriority() == 4)
                    criticalTasks++;

                else if (t.getPriority() == 3)
                    highTasks++;

                else if (t.getPriority() == 2)
                    mediumTasks++;

                else
                    lowTasks++;

                // Check overdue tasks
                if (deadlineRisk.secondsRemaining(t.getDeadline()) < 0)
                    overdueTasks++;
            }
        }

        completionRate =
            (completedTasks * 100.0) / totalTasks;

        pendingRate =
            (pendingTasks * 100.0) / totalTasks;

        productivityScore = completionRate;
    }

    // Display progress bar
    void displayProgressBar() {

        int filled = static_cast<int>(completionRate / 5);

        cout << "\nProgress: [";

        for (int i = 0; i < 20; i++) {

            if (i < filled)
                cout << "#";
            else
                cout << "-";
        }

        cout << "]";
    }

    // Display overall performance
    void displayOverallPerformance() {

        cout << "\n========== OVERALL PERFORMANCE ==========";

        cout << "\nTotal Tasks: " << totalTasks;
        cout << "\nCompleted Tasks: " << completedTasks;
        cout << "\nPending Tasks: " << pendingTasks;
        cout << "\nOverdue Tasks: " << overdueTasks;
    }

    // Display completion analysis
    void displayCompletionAnalysis() {

        cout << "\n\n========== COMPLETION ANALYSIS ==========";

        cout << "\nCompletion Rate: "
             << completionRate << "%";

        cout << "\nPending Rate: "
             << pendingRate << "%";

        displayProgressBar();
    }

    // Display study hours
    void displayStudyHours() {

        cout << "\n\n========== STUDY HOURS ANALYSIS ==========";

        cout << "\nTotal Study Hours: " << totalHours;

        cout << "\nCompleted Study Hours: "
             << completedHours;

        cout << "\nPending Study Hours: "
             << pendingHours;
    }

    // Display subject analysis
    void displaySubjectAnalysis() {

        cout << "\n\n========== SUBJECT-WISE ANALYSIS ==========";

        for (const auto& item : subjectTasks) {

            cout << "\n\nSubject: " << item.first;

            cout << "\nTotal Tasks: " << item.second;

            cout << "\nStudy Hours: "
                 << subjectHours[item.first];
        }
    }

    // Display priority analysis
    void displayPriorityAnalysis() {

        cout << "\n\n========== PRIORITY DISTRIBUTION ==========";

        cout << "\nCritical Tasks: " << criticalTasks;

        cout << "\nHigh Priority Tasks: " << highTasks;

        cout << "\nMedium Priority Tasks: " << mediumTasks;

        cout << "\nLow Priority Tasks: " << lowTasks;
    }

    // Display productivity score
    void displayProductivityScore() {

        cout << "\n\n========== PRODUCTIVITY SCORE ==========";

        cout << "\nOverall Productivity Score: "
             << productivityScore << "%";

        if (productivityScore >= 90)
            cout << "\nPerformance: EXCELLENT";

        else if (productivityScore >= 70)
            cout << "\nPerformance: VERY GOOD";

        else if (productivityScore >= 50)
            cout << "\nPerformance: GOOD";

        else if (productivityScore >= 30)
            cout << "\nPerformance: NEEDS IMPROVEMENT";

        else
            cout << "\nPerformance: LOW";
    }

    // Display smart recommendations
    void displayRecommendations() {

        cout << "\n\n========== SMART RECOMMENDATIONS ==========";

        if (overdueTasks > 0) {

            cout << "\n[!] You have "
                 << overdueTasks
                 << " overdue tasks.";

            cout << "\nFocus on overdue tasks first.";
        }

        if (criticalTasks > 0) {

            cout << "\n[!] "
                 << criticalTasks
                 << " critical priority tasks need attention.";
        }

        if (pendingTasks > 0) {

            cout << "\n[INFO] You still have "
                 << pendingTasks
                 << " pending tasks.";

            cout << "\nUse the Smart Study Planner to organize them.";
        }

        if (completionRate >= 80)
            cout << "\n[+] Excellent task completion!";

        else if (completionRate < 50)
            cout << "\n[!] Try completing smaller tasks first.";

        if (pendingHours > 0) {

            cout << "\n[INFO] Remaining study workload: "
                 << pendingHours << " hours.";
        }

        if (pendingTasks == 0)
            cout << "\n[+] Congratulations! All tasks completed.";
    }

public:

    // Constructor
    Analytics() {
        resetAnalytics();
    }

    // Main analytics function
    void showAnalytics(const vector<Task>& tasks) {

        if (tasks.empty()) {

            cout << "\nNo Data Available for Analytics!\n";
            return;
        }

        resetAnalytics();

        analyseTasks(tasks);

        cout << fixed << setprecision(2);

        cout << "\n============================================";
        cout << "\n       STUDENT PRODUCTIVITY DASHBOARD";
        cout << "\n============================================";

        displayOverallPerformance();

        displayCompletionAnalysis();

        displayStudyHours();

        displaySubjectAnalysis();

        displayPriorityAnalysis();

        displayProductivityScore();

        displayRecommendations();

        cout << "\n\n============================================";
        cout << "\n       ANALYTICS GENERATED SUCCESSFULLY";
        cout << "\n============================================\n";
    }

    // Getter functions
    double getProductivityScore() const {
        return productivityScore;
    }

    int getCompletedTasks() const {
        return completedTasks;
    }

    int getPendingTasks() const {
        return pendingTasks;
    }

    // Destructor
    ~Analytics() {
        subjectTasks.clear();
        subjectHours.clear();
    }

};

#endif