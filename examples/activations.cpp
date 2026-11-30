#include <cmath>
#include <iomanip>
#include <iostream>
double sigmoid(double x) {
    if (x >= 0) return 1 / (1 + std::exp(-x));
    const double e = std::exp(x); return e / (1 + e);
}
int main() {
    const double x = -2.0, upstream = 3.0; // edit these; keep finite
    const double s = sigmoid(x), t = std::tanh(x);
    const double silu = x*s, dsilu = s+x*s*(1-s);
    std::cout << std::fixed << std::setprecision(6);
    std::cout << "sigmoid " << s << " derivative " << s*(1-s) << '\n';
    std::cout << "tanh " << t << " derivative " << 1-t*t << '\n';
    std::cout << "relu " << (x>0?x:0) << " backward convention " << (x>0?1:0) << '\n';
    std::cout << "silu " << silu << " derivative " << dsilu << '\n';
    std::cout << "silu upstream " << upstream << " input gradient " << upstream*dsilu << '\n';
    const double h=1e-5;
    const double finite_difference=((x+h)*sigmoid(x+h)-(x-h)*sigmoid(x-h))/(2*h);
    std::cout << "silu finite difference " << finite_difference << '\n';
    const double softplus=(x>0?x:0)+std::log1p(std::exp(-std::abs(x)));
    const double c=std::sqrt(2/std::acos(-1.0));
    const double u=c*(x+.044715*x*x*x),gt=std::tanh(u);
    const double mt=std::tanh(softplus);
    std::cout << "leakyrelu " << (x>=0?x:.1*x) << " derivative convention " << (x>=0?1:.1) << '\n';
    std::cout << "elu " << (x>=0?x:std::expm1(x)) << " derivative " << (x>=0?1:std::exp(x)) << '\n';
    std::cout << "softplus " << softplus << " derivative " << s << '\n';
    std::cout << "gelu tanh approximation " << .5*x*(1+gt) << " derivative " << .5*(1+gt)+.5*x*(1-gt*gt)*c*(1+3*.044715*x*x) << '\n';
    std::cout << "mish " << x*mt << " derivative " << mt+x*(1-mt*mt)*s << '\n';
    return std::abs(finite_difference-dsilu)<1e-6?0:1;
}
