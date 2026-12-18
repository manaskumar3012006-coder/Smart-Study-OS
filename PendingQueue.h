#ifndef PENDINGQUEUE_H
#define PENDINGQUEUE_H

#include <iostream>
#include <vector>
#include <stdexcept>
#include "Task.h"

using namespace std;

class PendingQueue {

private:

    // Private data members (Encapsulation)
    vector<Task> data;
    int frontIndex;

public:

    // Default Constructor
    PendingQueue() {
        frontIndex = 0;
    }

    // Insert Task into Queue
    void enqueue(const Task& t) {
        data.push_back(t);
    }

    // Remove Task from Queue
    void dequeue() {

        if (!empty()) {
            frontIndex++;
        }
    }

    // Get Front Task
    Task front() const {

        if (empty()) {
            throw runtime_error("Queue is empty!");
        }

        return data[frontIndex];
    }

    // Check whether Queue is Empty
    bool empty() const {
        return frontIndex >= static_cast<int>(data.size());
    }

    // Get Queue Size
    int size() const {
        return static_cast<int>(data.size()) - frontIndex;
    }

    // Clear Queue
    void clear() {
        data.clear();
        frontIndex = 0;
    }

    // Destructor
    ~PendingQueue() {
        clear();
    }
};

#endif