#ifndef DEADLINERISK_H
#define DEADLINERISK_H

#include <iostream>
#include <vector>
#include <string>
#include <ctime>
#include <iomanip>

#include "Task.h"

using namespace std;


// Convert date into time format
time_t convertDate(string date) {

    int year, month, day;

    sscanf(date.c_str(), "%d-%d-%d",
           &year, &month, &day);

    tm dateInfo = {};

    dateInfo.tm_year = year - 1900;
    dateInfo.tm_mon = month - 1;
    dateInfo.tm_mday = day;

    dateInfo.tm_hour = 12;

    return mktime(&dateInfo);
}


// Calculate days remaining
int daysRemaining(string deadline) {

    time_t currentTime = time(nullptr);

    time_t deadlineTime = convertDate(deadline);

    double seconds = difftime(deadlineTime, currentTime);

    return static_cast<int>(seconds / (60 * 60 * 24));
}


// Display Deadline Risk
void deadlineRiskDetector(vector<Task>& tasks) {

    if (tasks.empty()) {

        cout << "\nNo Tasks Available!\n";
        return;
    }

    cout << "\n====== INTELLIGENT DEADLINE RISK REPORT ======\n";

    for (const Task& t : tasks) {

        cout << "\nTask: " << t.title;

        cout << "\nDeadline: " << t.deadline;

        if (t.completed) {

            cout << "\nStatus: COMPLETED";
        }

        else {

            int days = daysRemaining(t.deadline);

            if (days < 0) {

                cout << "\nRisk: OVERDUE";
                cout << "\nAction: Complete this task as soon as possible!";
            }

            else if (days <= 1) {

                cout << "\nRisk: CRITICAL";
                cout << "\nAction: Give this task immediate attention!";
            }

            else if (days <= 3) {

                cout << "\nRisk: UPCOMING";
                cout << "\nAction: Plan your study time carefully!";
            }

            else {

                cout << "\nRisk: SAFE";
                cout << "\nAction: You have sufficient time!";
            }

            cout << "\nDays Remaining: " << days;
        }

        cout << "\n------------------------------------\n";
    }
}

#endif
