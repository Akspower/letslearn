#include <algorithm>
#include <array>
#include <iomanip>
#include <iostream>

int main() {
    const std::array<double, 9> image{1,0,2, 2,1,0, 0,1,3};
    const std::array<double, 4> kernel{1,0,0,-1};
    std::array<double, 4> feature{};
    for (int y=0; y<2; ++y) for (int x=0; x<2; ++x) {
        double sum=0;
        for (int ky=0; ky<2; ++ky) for (int kx=0; kx<2; ++kx)
            sum += image[(y+ky)*3+x+kx] * kernel[ky*2+kx];
        feature[y*2+x] = std::max(0.0, sum); // ReLU
    }
    double pooled=0;
    for (double value : feature) pooled += value / 4.0;
    double w=.5, b=0;
    const double target=1, lr=.1;
    const double prediction=w*pooled+b;
    const double error=prediction-target;
    const double loss=.5*error*error;
    const double dw=error*pooled, db=error;
    w -= lr*dw; b -= lr*db; // train only the linear head; kernel is fixed
    std::cout << std::fixed << std::setprecision(6)
              << "pooled: " << pooled << "\nprediction: " << prediction
              << "\nloss: " << loss << "\ndw: " << dw << "\ndb: " << db
              << "\nafter one SGD step, w: " << w << " b: " << b << '\n';
}
