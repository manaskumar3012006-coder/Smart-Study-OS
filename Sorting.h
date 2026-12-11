#ifndef SORTING_H
#define SORTING_H

#include <iostream>
#include <vector>
#include "Task.h"

using namespace std;

void merge(vector<Task>& tasks, int left, int mid, int right) {

    vector<Task> temp;

    int i = left;
    int j = mid + 1;

    // Merge two sorted parts
    while (i <= mid && j <= right) {

        if (tasks[i].deadline <= tasks[j].deadline) {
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
    for (int k = 0; k < temp.size(); k++) {
        tasks[left + k] = temp[k];
    }
}

void mergeSort(vector<Task>& tasks, int left, int right) {

    if (left >= right)
        return;

    int mid = left + (right - left) / 2;

    mergeSort(tasks, left, mid);

    mergeSort(tasks, mid + 1, right);

    merge(tasks, left, mid, right);
}

#endif