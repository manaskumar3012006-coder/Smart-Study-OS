#ifndef PENDINGQUEUE_H
#define PENDINGQUEUE_H

#include <iostream>
#include <vector>
#include "Task.h"

using namespace std;

class PendingQueue {

private:
    vector<Task> data;
    int frontIndex;

public:

    PendingQueue() {
        frontIndex = 0;
    }

    // Insert Task
    void enqueue(Task t) {
        data.push_back(t);
    }

    // Remove Task
    void dequeue() {
        if (!empty()) {
            frontIndex++;
        }
    }

    // Get Front Task
    Task front() {
        return data[frontIndex];
    }

    // Check Empty
    bool empty() {
        return frontIndex >= data.size();
    }

    // Get Queue Size
    int size() {
        return data.size() - frontIndex;
    }

    // Clear Queue
    void clear() {
        data.clear();
        frontIndex = 0;
    }
};

#endif