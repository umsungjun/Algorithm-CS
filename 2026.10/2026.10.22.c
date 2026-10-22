#include <stdio.h>

int main() {
    int q[3];
    int front = 0, rear = 0;
    q[rear++] = 1; // q[0] = 1
    q[rear++] = 2; // q[1] = 2
    printf("%d ", q[front++]); // q[0]출력 1
    printf("%d", q[front]); // q[1]출력 1 2
    return 0;
}