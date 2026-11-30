#include <cmath>
#include <iomanip>
#include <iostream>
struct Result {double loss,gradient;};
Result huber(double r,double delta) {
    const double a=std::abs(r),sign=r>0?1:(r<0?-1:0);
    return a<=delta?Result{.5*r*r,r}:Result{delta*(a-.5*delta),delta*sign};
}
int main() {
    const double prediction=4,target=1,delta=2; // change delta to 1, then .5
    if(!std::isfinite(prediction)||!std::isfinite(target)||!std::isfinite(delta)||delta<=0) return 1;
    const double r=prediction-target,sign=r>0?1:(r<0?-1:0);
    const Result h=huber(r,delta);
    std::cout << std::fixed << std::setprecision(6);
    std::cout << "residual " << r << '\n';
    std::cout << "mse " << r*r << " gradient " << 2*r << '\n';
    std::cout << "mae " << std::abs(r) << " gradient convention " << sign << '\n';
    std::cout << "huber " << h.loss << " gradient " << h.gradient << '\n';
    std::cout << "smoothl1 " << h.loss/delta << " gradient " << h.gradient/delta << '\n';
    const double step=1e-5,fd=(huber(r+step,delta).loss-huber(r-step,delta).loss)/(2*step);
    std::cout << "huber finite difference " << fd << '\n';
    return std::abs(fd-h.gradient)<1e-6?0:1;
}
