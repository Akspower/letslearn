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
    const long long side=32,in=16,out=32,k=3;
    const auto dense=k*k*in*out, separate=k*k*in+in*out;
    std::cout<<std::fixed<<std::setprecision(6)<<"dense parameters "<<dense<<"\nseparable parameters "<<separate<<"\ndense MACs "<<dense*side*side<<"\nseparable MACs "<<separate*side*side<<"\nMAC ratio "<<double(dense)/separate<<'\n';
    return 0;
}
