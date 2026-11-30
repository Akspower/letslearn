#include <algorithm>
#include <cassert>
#include <iostream>
#include <utility>
#include <vector>
using Interval=std::pair<int,int>;
// Half-open intervals; touching ranges coalesce. Reject reversed endpoints.
std::vector<Interval> merge(std::vector<Interval> input){
 for(auto p:input)assert(p.first<=p.second);
 std::sort(input.begin(),input.end());std::vector<Interval> out;
 for(auto p:input){if(p.first==p.second)continue;if(out.empty()||out.back().second<p.first)out.push_back(p);else out.back().second=std::max(out.back().second,p.second);}return out;
}
int main(){for(auto p:merge({{5,8},{1,3},{3,6},{9,9},{10,12}}))std::cout<<'['<<p.first<<','<<p.second<<") ";std::cout<<'\n';
 unsigned checked=0;std::vector<Interval> choices;for(int a=0;a<=4;++a)for(int b=a;b<=4;++b)choices.push_back({a,b});
 for(auto a:choices)for(auto b:choices)for(auto c:choices){std::vector<Interval> in{a,b,c};auto out=merge(in);
 for(int x=0;x<4;++x){bool before=false,after=false;for(auto p:in)before|=p.first<=x&&x<p.second;for(auto p:out)after|=p.first<=x&&x<p.second;assert(before==after);}
 for(std::size_t i=1;i<out.size();++i)assert(out[i-1].second<out[i].first);assert(merge(out)==out);++checked;}
 assert(merge({}).empty());std::cout<<"checked "<<checked<<" interval sets\n";}
