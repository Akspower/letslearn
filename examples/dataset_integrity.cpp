#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <numeric>
#include <set>
#include <string>
#include <vector>

struct Row {std::string session; bool train;};
int overlap(const std::vector<Row>& rows) {
    std::set<std::string> train,val; int n=0;
    for(const auto& r:rows) (r.train?train:val).insert(r.session);
    for(const auto& id:train) n+=static_cast<int>(val.count(id));
    return n;
}
int main() {
    std::vector<Row> bad{{"A",true},{"A",false},{"B",true},{"B",false},{"C",false}};
    auto fixed=bad; for(auto& r:fixed) r.train=(r.session!="C");
    std::cout<<"leaked groups before "<<overlap(bad)<<"\nafter "<<overlap(fixed)<<'\n';
    return overlap(bad)==2 && overlap(fixed)==0 ? 0:1;
}
