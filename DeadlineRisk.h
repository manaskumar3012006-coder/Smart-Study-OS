#ifndef DEADLINERISK_H
#define DEADLINERISK_H

#include <iostream>
#include <vector>
#include <string>
#include <ctime>
#include <iomanip>
#include <sstream>

#include "Task.h"

using namespace std;

class DeadlineRisk {

private:

    // Convert deadline into actual time
    bool convertDeadline(const string& deadline, time_t& result) const {

        tm dateInfo = {};
        istringstream input(deadline);

        input >> get_time(&dateInfo, "%Y-%m-%d %H:%M");

        if (input.fail()) {

            input.clear();
            input.str(deadline);

            dateInfo = {};

            input >> get_time(&dateInfo, "%Y-%m-%d");

            if (input.fail())
                return false;

            dateInfo.tm_hour = 23;
            dateInfo.tm_min = 59;
        }

        input >> ws;

        if (!input.eof())
            return false;

        dateInfo.tm_sec = 0;

        int year = dateInfo.tm_year;
        int month = dateInfo.tm_mon;
        int day = dateInfo.tm_mday;
        int hour = dateInfo.tm_hour;
        int minute = dateInfo.tm_min;

        dateInfo.tm_isdst = -1;

        result = mktime(&dateInfo);

        if (result == static_cast<time_t>(-1))
            return false;

        tm* checked = localtime(&result);

        if (checked == nullptr)
            return false;

        return checked->tm_year == year &&
               checked->tm_mon == month &&
               checked->tm_mday == day &&
               checked->tm_hour == hour &&
               checked->tm_min == minute;
    }

public:

    // Constructor
    DeadlineRisk() {}

    // Check valid deadline
    bool isValidDeadline(const string& deadline) const {

        time_t temp;

        return convertDeadline(deadline, temp);
    }

    // Calculate remaining seconds
    double secondsRemaining(const string& deadline) const {

        time_t deadlineTime;

        if (!convertDeadline(deadline, deadlineTime))
            return -1;

        time_t currentTime = time(nullptr);

        return difftime(deadlineTime, currentTime);
    }

    // Calculate remaining days
    int daysRemaining(const string& deadline) {

        double seconds = secondsRemaining(deadline);

        if (seconds < 0)
            return -1;

        return static_cast<int>(
            seconds / (24.0 * 60 * 60)
        );
    }

    // Automatically calculate priority
    // 1 = Low
    // 2 = Medium
    // 3 = High
    // 4 = Critical

    int calculatePriority(const string& deadline) {

        double remaining = secondsRemaining(deadline);

        if (remaining <= 0)
            return 4;

        if (remaining <= 24.0 * 60 * 60)
            return 4;

        if (remaining <= 72.0 * 60 * 60)
            return 3;

        if (remaining <= 168.0 * 60 * 60)
            return 2;

        return 1;
    }

    // Convert priority number into name
    string priorityName(int priority) const {

        switch (priority) {

            case 4:
                return "Critical";

            case 3:
                return "High";

            case 2:
                return "Medium";

            default:
                return "Low";
        }
    }

    // Update all pending task priorities
    bool updateAllPriorities(vector<Task>& tasks) {

        bool changed = false;

        for (Task& task : tasks) {

            if (!task.isCompleted() &&
                isValidDeadline(task.getDeadline())) {

                int newPriority =
                    calculatePriority(task.getDeadline());

                if (task.getPriority() != newPriority) {

                    task.setPriority(newPriority);

                    changed = true;
                }
            }
        }

        return changed;
    }

    // Display deadline risk report
    void deadlineRiskDetector(vector<Task>& tasks) {

        if (tasks.empty()) {

            cout << "\nNo Tasks Available!\n";

            return;
        }

        cout << "\n====== INTELLIGENT DEADLINE RISK REPORT ======\n";

        for (const Task& task : tasks) {

            cout << "\nTask: " << task.getTitle();

            cout << "\nDeadline: " << task.getDeadline();

            if (task.isCompleted()) {

                cout << "\nStatus: COMPLETED";
            }

            else {

                double remaining =
                    secondsRemaining(task.getDeadline());

                if (remaining < 0) {

                    cout << "\nRisk: OVERDUE";

                    cout << "\nAction: Complete this task as soon as possible!";
                }

                else if (remaining <= 24.0 * 60 * 60) {

                    cout << "\nRisk: CRITICAL";

                    cout << "\nAction: Give this task immediate attention!";
                }

                else if (remaining <= 72.0 * 60 * 60) {

                    cout << "\nRisk: HIGH";

                    cout << "\nAction: Prioritise this task!";
                }

                else if (remaining <= 168.0 * 60 * 60) {

                    cout << "\nRisk: MEDIUM";

                    cout << "\nAction: Plan your study time carefully!";
                }

                else {

                    cout << "\nRisk: LOW";

                    cout << "\nAction: You have sufficient time!";
                }

                if (remaining >= 0) {

                    long long totalMinutes =
                        static_cast<long long>(remaining / 60);

                    cout << "\nTime Remaining: "
                         << totalMinutes / 1440 << " days, "
                         << (totalMinutes % 1440) / 60 << " hours, "
                         << totalMinutes % 60 << " minutes";
                }

                cout << "\nPriority: "
                     << priorityName(task.getPriority());
            }

            cout << "\n------------------------------------\n";
        }
    }

    // Destructor
    ~DeadlineRisk() {}

};

#endif