#include <algorithm>
#include <array>
#include <cmath>
#include <deque>
#include <iomanip>
#include <iostream>
#include <numeric>
#include <string>
#include <vector>

int main(){
    const double scale=.5,threshold=.1;int flips=0;
    for(double pixel:{120.,127.,128.,129.,140.}){
        double center=pixel-128, ref=center/8;
        // Round to nearest, ties to even for these inputs under the default rounding mode.
        int code=std::clamp(static_cast<int>(std::nearbyint(ref/scale)),-128,127);
        double restored=scale*code; bool changed=(ref>=threshold)!=(restored>=threshold);
        flips+=changed;
        std::cout<<"pixel "<<pixel<<" center "<<center<<" ref "<<ref<<" restored "<<restored<<" flip "<<changed<<"\n";
    }
    std::cout<<"changed decisions="<<flips<<"\n";
}
