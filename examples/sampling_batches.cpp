#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <numeric>
#include <set>
#include <string>
#include <vector>

int main() {
    const double majority=90, minority=10, minority_weight=9;
    const double prob=minority*minority_weight/(majority+minority*minority_weight);
    const std::array<int,3> lengths{2,5,3};
    const int useful=std::accumulate(lengths.begin(),lengths.end(),0);
    const int slots=*std::max_element(lengths.begin(),lengths.end())*static_cast<int>(lengths.size());
    std::cout<<std::fixed<<std::setprecision(6)<<"minority probability "<<prob<<"\nuseful tokens "<<useful<<"\npadded slots "<<slots<<"\nutilization "<<double(useful)/slots<<'\n';
    return prob>=0 && prob<=1 && useful<=slots ? 0:1;
}
