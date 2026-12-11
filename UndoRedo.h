#ifndef UNDOREDO_H
#define UNDOREDO_H

#include <vector>
using namespace std;

template <typename T>

class CustomStack {

private:

    vector<T> data;

public:

    // Insert element
    void push(T value) {

        data.push_back(value);
    }

    // Remove and return top element
    T pop() {

        T value = data.back();

        data.pop_back();

        return value;
    }

    // Check whether stack is empty
    bool empty() {

        return data.empty();
    }

    // Remove all elements
    void clear() {

        data.clear();
    }
};

#endif