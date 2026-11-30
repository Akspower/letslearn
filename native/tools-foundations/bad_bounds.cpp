// Intentionally defective isolated sanitizer specimen. Do not reuse in production.
#include <cstdlib>
#include <iostream>
int main(int argc, char** argv) {
  if (argc != 2) return 2;
  const int index = std::atoi(argv[1]);
  int* values = new int[4]{10,20,30,40};
  volatile int observed = values[index]; // index=4 is deliberately outside the allocation.
  std::cout << observed << '\n';
  delete[] values;
}
