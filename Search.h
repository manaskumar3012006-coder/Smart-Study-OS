#ifndef SEARCH_H
#define SEARCH_H

#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
#include "Task.h"

using namespace std;


// Linear Search by Task ID
int linearSearch(vector<Task>& tasks, int id) {

    for (int i = 0; i < tasks.size(); i++) {

        if (tasks[i].id == id) {
            return i;
        }
    }

    return -1;
}


// Binary Search by Task Title
int binarySearch(vector<Task>& tasks, string title) {

    int left = 0;
    int right = tasks.size() - 1;

    while (left <= right) {

        int mid = left + (right - left) / 2;

        if (tasks[mid].title == title) {
            return mid;
        }

        else if (tasks[mid].title < title) {
            left = mid + 1;
        }

        else {
            right = mid - 1;
        }
    }

    return -1;
}


// Linear Search by Subject
void searchBySubject(vector<Task>& tasks, string subject) {

    bool found = false;

    for (const Task& t : tasks) {

        if (t.subject == subject) {

            found = true;

            cout << "\nTask ID: " << t.id;
            cout << "\nTitle: " << t.title;
            cout << "\nSubject: " << t.subject;
            cout << "\nDeadline: " << t.deadline;

            cout << "\n-------------------------";
        }
    }

    if (!found) {
        cout << "\nNo Tasks Found for this Subject!\n";
    }
}

#endif