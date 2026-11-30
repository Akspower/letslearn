#include <cmath>
#include <iomanip>
#include <iostream>
#include <string>
int main() {
    const std::string kind="adamw"; // sgd, momentum, nesterov, adagrad, rmsprop, adam, adamw
    const double lr=.1, decay=.2, target=1, curvature=1, eps=1e-8;
    double w=4, m=0, v=0;
    if(kind!="sgd" && kind!="momentum" && kind!="nesterov" && kind!="adagrad" && kind!="rmsprop" && kind!="adam" && kind!="adamw") return 1;
    std::cout << std::fixed << std::setprecision(6);
    for(int step=1;step<=5;++step) {
        const double old=w, data_g=curvature*(w-target);
        const double g=data_g+(kind=="adamw"?0:decay*w);
        double direction=g;
        if(kind=="momentum" || kind=="nesterov") {m=.9*m+g;direction=kind=="nesterov"?g+.9*m:m;}
        if(kind=="adagrad") {v+=g*g;direction=g/(std::sqrt(v)+eps);}
        if(kind=="rmsprop") {v=.99*v+.01*g*g;direction=g/(std::sqrt(v)+eps);}
        if(kind=="adam" || kind=="adamw") {
            m=.9*m+.1*g; v=.999*v+.001*g*g;
            const double mh=m/(1-std::pow(.9,step)),vh=v/(1-std::pow(.999,step));
            direction=mh/(std::sqrt(vh)+eps);
        }
        const double shrink=kind=="adamw"?lr*decay*old:0;
        w=old-shrink-lr*direction;
        std::cout << step << " old " << old << " g " << g << " m " << m << " v " << v << " decay " << shrink << " new " << w << '\n';
    }
}
