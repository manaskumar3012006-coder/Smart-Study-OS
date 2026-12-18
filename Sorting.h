#ifndef SORTING_H
#define SORTING_H

#include <iostream>
#include <vector>
#include "Task.h"

using namespace std;

class Sorting {

private:

    // Merge two sorted parts
    void merge(vector<Task>& tasks, int left, int mid, int right) {

        vector<Task> temp;

        int i = left;
        int j = mid + 1;

        // Compare and merge
        while (i <= mid && j <= right) {

            if (tasks[i].getDeadline() <= tasks[j].getDeadline()) {

                temp.push_back(tasks[i]);
                i++;
            }
            else {

                temp.push_back(tasks[j]);
                j++;
            }
        }

        // Copy remaining elements
        while (i <= mid) {

            temp.push_back(tasks[i]);
            i++;
        }

        while (j <= right) {

            temp.push_back(tasks[j]);
            j++;
        }

        // Copy back to original vector
        for (int k = 0; k < static_cast<int>(temp.size()); k++) {

            tasks[left + k] = temp[k];
        }
    }

public:

    // Merge Sort Algorithm
    void mergeSort(vector<Task>& tasks, int left, int right) {

        if (left >= right)
            return;

        int mid = left + (right - left) / 2;

        mergeSort(tasks, left, mid);

        mergeSort(tasks, mid + 1, right);

        merge(tasks, left, mid, right);
    }

    // Sort all tasks by deadline
    void sortByDeadline(vector<Task>& tasks) {

        if (tasks.empty()) {
            cout << "\nNo Tasks Available for Sorting!\n";
            return;
        }

        mergeSort(tasks, 0, static_cast<int>(tasks.size()) - 1);

        cout << "\nTasks Sorted Successfully by Deadline!\n";
    }

    // Destructor
    ~Sorting() {}

};

#endif