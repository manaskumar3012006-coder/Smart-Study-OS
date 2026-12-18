#ifndef ACADEMIC_CRISIS_RADAR_H
#define ACADEMIC_CRISIS_RADAR_H

#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
#include <iomanip>
#include <cmath>

#include "Task.h"
#include "DeadlineRisk.h"

using namespace std;

class TaskRiskInfo {

private:
    Task task;
    double remainingHours;
    double availableHours;
    double workloadDeficit;

public:

    TaskRiskInfo(Task t, double remaining,
                 double available, double deficit) {

        task = t;
        remainingHours = remaining;
        availableHours = available;
        workloadDeficit = deficit;
    }

    Task getTask() const {
        return task;
    }

    double getRemainingHours() const {
        return remainingHours;
    }

    double getAvailableHours() const {
        return availableHours;
    }

    double getWorkloadDeficit() const {
        return workloadDeficit;
    }
};


class AcademicCrisisRadar {

private:

    // Deadline Risk Object
    DeadlineRisk deadlineRisk;

    double dailyStudyHours;
    double totalWorkload;
    double totalAvailableHours;

    int overdueTasks;
    int completedTasks;
    int riskScore;

    string riskLevel;

    vector<TaskRiskInfo> pendingTasks;

    // Calculate overall risk
    void calculateRisk() {

        double deficit =
            max(0.0, totalWorkload - totalAvailableHours);

        riskScore = 0;

        if (totalWorkload > totalAvailableHours) {

            double overloadRatio =
                (totalWorkload - totalAvailableHours) /
                max(1.0, totalWorkload);

            riskScore += static_cast<int>(overloadRatio * 70);
        }

        riskScore += overdueTasks * 15;

        riskScore = min(100, riskScore);

        if (riskScore >= 70)
            riskLevel = "CRITICAL";
        else if (riskScore >= 40)
            riskLevel = "HIGH";
        else if (riskScore >= 20)
            riskLevel = "MODERATE";
        else
            riskLevel = "LOW";
    }


    // Display task-wise analysis
    void displayTaskAnalysis() {

        cout << "\nTASK RISK BREAKDOWN\n";

        for (const TaskRiskInfo& info : pendingTasks) {

            Task task = info.getTask();

            cout << "\nTask: " << task.getTitle();

            cout << "\nSubject: " << task.getSubject();

            cout << "\nRequired Hours: "
                 << task.getDuration();

            cout << "\nTime Remaining: ";

            if (info.getRemainingHours() < 0)
                cout << "OVERDUE";
            else
                cout << info.getRemainingHours() << " hours";

            cout << "\nAvailable Study Hours: "
                 << info.getAvailableHours();

            cout << "\nTask Risk: ";

            if (info.getRemainingHours() < 0)
                cout << "OVERDUE";
            else if (info.getWorkloadDeficit() > 0)
                cout << "HIGH - Insufficient available time";
            else if (info.getRemainingHours() <= 24)
                cout << "CRITICAL - Deadline is near";
            else if (info.getRemainingHours() <= 72)
                cout << "HIGH";
            else
                cout << "MANAGEABLE";

            cout << "\n-----------------------------------------------\n";
        }
    }


    // Detect same-date deadlines
    bool detectDeadlineCollision() {

        cout << "\nDEADLINE COLLISION ALERT\n";

        bool collisionFound = false;

        for (int i = 0; i < pendingTasks.size(); i++) {

            for (int j = i + 1; j < pendingTasks.size(); j++) {

                Task first = pendingTasks[i].getTask();
                Task second = pendingTasks[j].getTask();

                if (first.getDeadline().substr(0, 10) ==
                    second.getDeadline().substr(0, 10)) {

                    cout << "\nWARNING: Multiple tasks have deadlines "
                         << "on the same date!";

                    cout << "\nTask 1: " << first.getTitle();
                    cout << "\nTask 2: " << second.getTitle();

                    collisionFound = true;
                }
            }
        }

        if (!collisionFound)
            cout << "\nNo deadline collisions detected.\n";

        return collisionFound;
    }


    // Display recommendations
    void displayRecoveryPlan(bool collisionFound) {

        cout << "\nSMART RECOVERY PLAN\n";

        int recommendation = 1;

        if (overdueTasks > 0)
            cout << "\n" << recommendation++
                 << ". Review overdue tasks immediately.";

        if (totalWorkload > totalAvailableHours) {

            cout << "\n" << recommendation++
                 << ". Workload exceeds available study time.";

            cout << "\n" << recommendation++
                 << ". Reorganize your study schedule.";
        }

        if (collisionFound)
            cout << "\n" << recommendation++
                 << ". Start tasks with shared deadlines early.";

        if (riskLevel == "LOW" || riskLevel == "MODERATE")
            cout << "\n" << recommendation++
                 << ". Follow your schedule and review progress daily.";

        cout << "\n\nRecommended Task Order:\n";

        int rank = 1;

        for (const TaskRiskInfo& info : pendingTasks) {

            Task task = info.getTask();

            cout << rank++ << ". "
                 << task.getTitle()
                 << " (" << deadlineRisk.priorityName(task.getPriority()) << ")\n";
        }
    }


public:

    // Constructor
    AcademicCrisisRadar() {

        dailyStudyHours = 0;
        totalWorkload = 0;
        totalAvailableHours = 0;

        overdueTasks = 0;
        completedTasks = 0;
        riskScore = 0;

        riskLevel = "LOW";
    }


    // Main analysis function
    void analyze(const vector<Task>& tasks) {

        cout << "\n====================================================\n";
        cout << "              ACADEMIC CRISIS RADAR                 \n";
        cout << "       Predict Problems Before Deadlines            \n";
        cout << "====================================================\n";

        if (tasks.empty()) {
            cout << "\nNo tasks available. Add tasks first!\n";
            return;
        }

        cout << "\nEnter your available study hours per day: ";
        cin >> dailyStudyHours;

        while (cin.fail() || dailyStudyHours <= 0 ||
               dailyStudyHours > 24) {

            cin.clear();
            cin.ignore(10000, '\n');

            cout << "Enter valid study hours (1-24): ";
            cin >> dailyStudyHours;
        }

        pendingTasks.clear();

        totalWorkload = 0;
        totalAvailableHours = 0;
        overdueTasks = 0;
        completedTasks = 0;

        for (const Task& task : tasks) {

            if (task.isCompleted()) {
                completedTasks++;
                continue;
            }

            // Calculate remaining time
            double remainingSeconds =
                deadlineRisk.secondsRemaining(task.getDeadline());

            // Validate deadline
            if (!deadlineRisk.isValidDeadline(task.getDeadline())) {

                cout << "\nWarning: Invalid deadline for task: "
                     << task.getTitle() << "\n";

                continue;
            }

            double remainingHours = remainingSeconds / 3600.0;

            if (remainingSeconds < 0)
                overdueTasks++;

            double daysLeft =
                max(0.0, remainingSeconds / 86400.0);

            double availableHours =
                daysLeft * dailyStudyHours;

            double deficit =
                max(0.0, static_cast<double>(task.getDuration())
                         - availableHours);

            pendingTasks.emplace_back(
                task,
                remainingHours,
                availableHours,
                deficit
            );

            totalWorkload += task.getDuration();
        }

        if (pendingTasks.empty()) {
            cout << "\nAll tasks are completed or have invalid deadlines.\n";
            return;
        }

        sort(pendingTasks.begin(), pendingTasks.end(),
             [](const TaskRiskInfo& a, const TaskRiskInfo& b) {

                 return a.getRemainingHours() <
                        b.getRemainingHours();
             });

        double maxDaysLeft = 0;

        for (const TaskRiskInfo& info : pendingTasks) {

            double daysLeft =
                max(0.0, info.getRemainingHours() / 24.0);

            maxDaysLeft = max(maxDaysLeft, daysLeft);
        }

        totalAvailableHours = maxDaysLeft * dailyStudyHours;

        calculateRisk();

        cout << fixed << setprecision(2);

        cout << "\n============== WORKLOAD ANALYSIS ==============\n";

        cout << "\nPending Tasks: " << pendingTasks.size();
        cout << "\nCompleted Tasks: " << completedTasks;

        cout << "\nTotal Pending Workload: "
             << totalWorkload << " hours";

        cout << "\nAvailable Study Time: "
             << totalAvailableHours << " hours";

        cout << "\nWorkload Deficit: "
             << max(0.0, totalWorkload - totalAvailableHours)
             << " hours";

        cout << "\nOverdue Tasks: " << overdueTasks;

        cout << "\n\nACADEMIC RISK SCORE: "
             << riskScore << "/100";

        cout << "\nRisk Level: " << riskLevel;

        displayTaskAnalysis();

        bool collisionFound = detectDeadlineCollision();

        displayRecoveryPlan(collisionFound);

        cout << "\n====================================================\n";
        cout << "          ACADEMIC CRISIS RADAR COMPLETE            \n";
        cout << "====================================================\n";

        cout << "\nNote: Risk score is a rule-based estimate, "
             << "not a guaranteed prediction of academic results.\n";
    }


    // Destructor
    ~AcademicCrisisRadar() {
        pendingTasks.clear();
    }

};

#endif