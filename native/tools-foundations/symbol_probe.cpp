#include <iostream>
extern "C" __attribute__((noinline)) int fieldwork_marker(int value) {
  return value * 3 + 1;
}
int main() { std::cout << fieldwork_marker(7) << '\n'; }
