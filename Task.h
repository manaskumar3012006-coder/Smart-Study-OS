
#ifndef TASK_H
#define TASK_H

#include <iostream>
#include <string>
using namespace std;

struct Task {
    int id;
    string title;
    string subject;
    string deadline;
    int priority;
    int duration;
    bool completed;
};

#endif
