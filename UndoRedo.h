#ifndef UNDOREDO_H
#define UNDOREDO_H

#include <iostream>
#include <vector>
#include <stdexcept>

using namespace std;

template <typename T>

class CustomStack {

private:

    // Private stack storage (Encapsulation)
    vector<T> data;

public:

    // Default Constructor
    CustomStack() {}

    // Insert element into Stack
    void push(const T& value) {

        data.push_back(value);
    }

    // Remove and return top element
    T pop() {

        if (empty()) {
            throw runtime_error("Stack is empty!");
        }

        T value = data.back();

        data.pop_back();

        return value;
    }

    // Get top element without removing it
    T top() const {

        if (empty()) {
            throw runtime_error("Stack is empty!");
        }

        return data.back();
    }

    // Check whether stack is empty
    bool empty() const {

        return data.empty();
    }

    // Get stack size
    int size() const {

        return static_cast<int>(data.size());
    }

    // Remove all elements
    void clear() {

        data.clear();
    }

    // Destructor
    ~CustomStack() {

        clear();
    }
};

#endif