#ifndef TASK_H
#define TASK_H

#include <iostream>
#include <string>
using namespace std;

class Task {

private:

    // Private Data Members (Encapsulation)
    int id;
    string title;
    string subject;
    string deadline;
    int priority;
    int duration;
    bool completed;

public:

    // Default Constructor
    Task() {
        id = 0;
        title = "";
        subject = "";
        deadline = "";
        priority = 1;
        duration = 0;
        completed = false;
    }

    // Parameterized Constructor
    Task(int id, string title, string subject,
         string deadline, int priority,
         int duration, bool completed = false) {

        this->id = id;
        this->title = title;
        this->subject = subject;
        this->deadline = deadline;
        this->priority = priority;
        this->duration = duration;
        this->completed = completed;
    }

    // Destructor
    ~Task() {
    }

    // Getter Functions

    int getId() const {
        return id;
    }

    string getTitle() const {
        return title;
    }

    string getSubject() const {
        return subject;
    }

    string getDeadline() const {
        return deadline;
    }

    int getPriority() const {
        return priority;
    }

    int getDuration() const {
        return duration;
    }

    bool isCompleted() const {
        return completed;
    }

    // Setter Functions

    void setId(int id) {
        this->id = id;
    }

    void setTitle(string title) {
        this->title = title;
    }

    void setSubject(string subject) {
        this->subject = subject;
    }

    void setDeadline(string deadline) {
        this->deadline = deadline;
    }

    void setPriority(int priority) {
        this->priority = priority;
    }

    void setDuration(int duration) {
        this->duration = duration;
    }

    void setCompleted(bool completed) {
        this->completed = completed;
    }

    // Mark Task as Completed
    void markCompleted() {
        completed = true;
    }

    // Update Task Priority
    void updatePriority(int priority) {
        this->priority = priority;
    }

    // Display Task Details
    void displayTask() const {

        cout << "\nTask Title: " << title;
        cout << "\nSubject: " << subject;
        cout << "\nDeadline: " << deadline;
        cout << "\nPriority: " << priority;
        cout << "\nDuration: " << duration << " hours";

        cout << "\nStatus: ";

        if (completed)
            cout << "Completed";
        else
            cout << "Pending";

        cout << "\n";
    }
};

#endif