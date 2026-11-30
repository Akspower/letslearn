#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <numeric>
#include <string>
#include <vector>

int main(){long long h=32,w=32,ci=32,co=64,k=3;auto dense=h*w*ci*co*k*k,sep=h*w*(ci*k*k+ci*co);std::cout<<"dense_MAC "<<dense<<"\nseparable_MAC "<<sep<<'\n'<<std::fixed<<std::setprecision(6)<<"ratio "<<double(dense)/sep<<'\n';}
