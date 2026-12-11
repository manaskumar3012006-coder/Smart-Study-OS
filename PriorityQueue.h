#ifndef PRIORITYQUEUE_H
#define PRIORITYQUEUE_H

#include <iostream>
#include <vector>
#include "Task.h"

using namespace std;

class CustomPriorityQueue {

private:

    vector<Task> heap;

    bool higherPriority(Task a, Task b) {

        if (a.priority != b.priority)
            return a.priority > b.priority;

        if (a.deadline != b.deadline)
            return a.deadline < b.deadline;

        return a.id < b.id;
    }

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

    void heapifyDown(int index) {

        int size = heap.size();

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

    void push(Task t) {

        heap.push_back(t);

        heapifyUp(heap.size() - 1);
    }

    bool empty() {
        return heap.empty();
    }

    Task top() {
        return heap[0];
    }

    Task pop() {

        Task result = heap[0];

        heap[0] = heap.back();

        heap.pop_back();

        if (!heap.empty())
            heapifyDown(0);

        return result;
    }

    void clear() {
        heap.clear();
    }
};

#endif