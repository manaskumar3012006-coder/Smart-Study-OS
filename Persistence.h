#ifndef PERSISTENCE_H
#define PERSISTENCE_H

#include <iostream>
#include <fstream>
#include <vector>
#include <iomanip>
#include <string>

#include "Task.h"

using namespace std;

class Persistence {

private:

    string fileName;

public:

    // Constructor
    Persistence() {
        fileName = "tasks.txt";
    }

    // Parameterized Constructor
    Persistence(string fileName) {
        this->fileName = fileName;
    }

    // Save Tasks into File
    void saveTasks(const vector<Task>& tasks) {

        ofstream file(fileName);

        if (!file.is_open()) {
            cout << "\nError: Unable to save tasks!\n";
            return;
        }

        for (const Task& t : tasks) {

            file << t.getId() << "\n";

            file << quoted(t.getTitle()) << "\n";
            file << quoted(t.getSubject()) << "\n";
            file << quoted(t.getDeadline()) << "\n";

            file << t.getPriority() << "\n";
            file << t.getDuration() << "\n";
            file << t.isCompleted() << "\n";
        }

        file.close();
    }

    // Load Tasks from File
    void loadTasks(vector<Task>& tasks, int& nextId) {

        ifstream file(fileName);

        if (!file.is_open()) {
            cout << "\nNo Previous Data Found. Starting Fresh!\n";
            return;
        }

        int id;
        int priority;
        int duration;
        bool completed;

        string title;
        string subject;
        string deadline;

        int maxId = 0;

        while (file >> id) {

            if (!(file >> quoted(title)
                      >> quoted(subject)
                      >> quoted(deadline)
                      >> priority
                      >> duration
                      >> completed)) {

                cout << "\nWarning: Invalid data found in file!\n";
                break;
            }

            // Create Task object using parameterized constructor
            Task t(
                id,
                title,
                subject,
                deadline,
                priority,
                duration,
                completed
            );

            tasks.push_back(t);

            if (id > maxId) {
                maxId = id;
            }
        }

        nextId = maxId + 1;

        file.close();

        cout << "\nPrevious Tasks Loaded Successfully!\n";
    }

    // Get File Name
    string getFileName() const {
        return fileName;
    }

    // Change File Name
    void setFileName(string fileName) {
        this->fileName = fileName;
    }

    // Destructor
    ~Persistence() {}

};

#endif