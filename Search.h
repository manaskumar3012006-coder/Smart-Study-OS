#ifndef SEARCH_H
#define SEARCH_H

#include <iostream>
#include <vector>
#include <string>
#include <algorithm>

#include "Task.h"

using namespace std;

class Search {

private:

    // Display matching task
    void displayTask(const Task& t) const {

        cout << "\nTitle: " << t.getTitle();
        cout << "\nSubject: " << t.getSubject();
        cout << "\nDeadline: " << t.getDeadline();
        cout << "\nPriority: " << t.getPriority();

        cout << "\nStatus: ";

        if (t.isCompleted())
            cout << "Completed";
        else
            cout << "Pending";

        cout << "\n-------------------------\n";
    }

public:

    // Linear Search by Internal Task ID
    // ID is used internally, not displayed to the user.
    int linearSearch(const vector<Task>& tasks, int id) const {

        for (int i = 0; i < static_cast<int>(tasks.size()); i++) {

            if (tasks[i].getId() == id) {
                return i;
            }
        }

        return -1;
    }

    // Binary Search by Task Title
    // Tasks must be sorted by title before calling this method.
    int binarySearch(const vector<Task>& tasks, string title) const {

        int left = 0;
        int right = static_cast<int>(tasks.size()) - 1;

        while (left <= right) {

            int mid = left + (right - left) / 2;

            if (tasks[mid].getTitle() == title) {
                return mid;
            }

            else if (tasks[mid].getTitle() < title) {
                left = mid + 1;
            }

            else {
                right = mid - 1;
            }
        }

        return -1;
    }

    // Linear Search by Subject
    void searchBySubject(const vector<Task>& tasks, string subject) const {

        bool found = false;

        for (const Task& t : tasks) {

            if (t.getSubject() == subject) {

                found = true;

                displayTask(t);
            }
        }

        if (!found) {
            cout << "\nNo Tasks Found for this Subject!\n";
        }
    }

    // Linear Search by Task Title
    void searchByTitle(const vector<Task>& tasks, string title) const {

        bool found = false;

        for (const Task& t : tasks) {

            if (t.getTitle() == title) {

                found = true;

                displayTask(t);
            }
        }

        if (!found) {
            cout << "\nNo Tasks Found with this Title!\n";
        }
    }

    // Destructor
    ~Search() {}

};

#endif