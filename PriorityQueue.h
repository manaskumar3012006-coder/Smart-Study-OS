#ifndef PRIORITYQUEUE_H
#define PRIORITYQUEUE_H

#include <iostream>
#include <vector>
#include <algorithm>
#include <stdexcept>

#include "Task.h"

using namespace std;

class CustomPriorityQueue {

private:

    // Private Heap (Encapsulation)
    vector<Task> heap;

    // Compare two tasks
    bool higherPriority(const Task& a, const Task& b) const {

        if (a.getPriority() != b.getPriority())
            return a.getPriority() > b.getPriority();

        if (a.getDeadline() != b.getDeadline())
            return a.getDeadline() < b.getDeadline();

        return a.getId() < b.getId();
    }

    // Heapify Up
    void heapifyUp(int index) {

        while (index > 0) {

            int parent = (index - 1) / 2;

            if (higherPriority(heap[index], heap[parent])) {

                swap(heap[index], heap[parent]);

                index = parent;
            }
            else {
                break;
            }
        }
    }

    // Heapify Down
    void heapifyDown(int index) {

        int size = static_cast<int>(heap.size());

        while (true) {

            int largest = index;

            int left = 2 * index + 1;
            int right = 2 * index + 2;

            if (left < size &&
                higherPriority(heap[left], heap[largest])) {

                largest = left;
            }

            if (right < size &&
                higherPriority(heap[right], heap[largest])) {

                largest = right;
            }

            if (largest != index) {

                swap(heap[index], heap[largest]);

                index = largest;
            }
            else {
                break;
            }
        }
    }

public:

    // Insert Task
    void push(const Task& t) {

        heap.push_back(t);

        heapifyUp(static_cast<int>(heap.size()) - 1);
    }

    // Check Empty
    bool empty() const {
        return heap.empty();
    }

    // Get Heap Size
    int size() const {
        return static_cast<int>(heap.size());
    }

    // Get Highest Priority Task
    Task top() const {

        if (empty()) {
            throw runtime_error("Priority Queue is empty!");
        }

        return heap[0];
    }

    // Remove Highest Priority Task
    Task pop() {

        if (empty()) {
            throw runtime_error("Priority Queue is empty!");
        }

        Task result = heap[0];

        if (heap.size() == 1) {
            heap.pop_back();
            return result;
        }

        heap[0] = heap.back();

        heap.pop_back();

        heapifyDown(0);

        return result;
    }

    // Clear Heap
    void clear() {
        heap.clear();
    }

    // Destructor
    ~CustomPriorityQueue() {
        clear();
    }
};

#endif