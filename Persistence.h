#ifndef PERSISTENCE_H
#define PERSISTENCE_H

#include <iostream>
#include <fstream>
#include <vector>
#include <iomanip>

#include "Task.h"

using namespace std;


// Save Tasks into File
void saveTasks(vector<Task>& tasks) {

    ofstream file("tasks.txt");

    if (!file.is_open()) {
        cout << "\nError: Unable to save tasks!\n";
        return;
    }

    for (const Task& t : tasks) {

        file << t.id << "\n";

        file << quoted(t.title) << "\n";
        file << quoted(t.subject) << "\n";
        file << quoted(t.deadline) << "\n";

        file << t.priority << "\n";
        file << t.duration << "\n";
        file << t.completed << "\n";
    }

    file.close();
}


// Load Tasks from File
void loadTasks(vector<Task>& tasks, int& nextId) {

    ifstream file("tasks.txt");

    if (!file.is_open()) {
        cout << "\nNo Previous Data Found. Starting Fresh!\n";
        return;
    }

    Task t;

    int maxId = 0;

    while (file >> t.id) {

        if (!(file >> quoted(t.title)
                  >> quoted(t.subject)
                  >> quoted(t.deadline)
                  >> t.priority
                  >> t.duration
                  >> t.completed)) {

            cout << "\nWarning: Invalid data found in file!\n";
            break;
        }

        tasks.push_back(t);

        if (t.id > maxId) {
            maxId = t.id;
        }
    }

    nextId = maxId + 1;

    file.close();

    cout << "\nPrevious Tasks Loaded Successfully!\n";
}

#endif