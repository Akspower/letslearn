#include <chrono>
#include <iostream>
#include <list>
#include <map>
#include <ranges>
#include <span>
#include <string>
#include <string_view>
#include <unordered_map>
#include <variant>
#include <vector>
int main(){std::vector<int> values{1,2,3,4};auto even=values|std::views::filter([](int x){return x%2==0;})|std::views::transform([](int x){return x*x;});int sum=0;for(int x:even)sum+=x;
 std::span<int> part(values.data()+1,2);part[0]=20;
 std::string owner="frame:42";std::string_view suffix(owner.data()+6,2);
 std::variant<int,std::string> result=std::string("missing");std::visit([](const auto& v){std::cout<<"result "<<v<<'\n';},result);
 std::list<int> stable{7,8};auto it=stable.begin();stable.push_back(9);
 std::map<int,int> ordered{{3,30},{1,10}};std::unordered_map<int,int> hashed{{1,10}};int* saved=&hashed.at(1);hashed.rehash(100);
 std::cout<<"filtered squares "<<sum<<" span "<<values[1]<<" view "<<suffix<<'\n';
 std::cout<<"list "<<*it<<" first key "<<ordered.begin()->first<<" saved "<<*saved<<'\n';
 std::cout<<"milliseconds "<<std::chrono::duration_cast<std::chrono::milliseconds>(std::chrono::microseconds(1500)).count()<<'\n';return !(sum==20&&values[1]==20&&suffix=="42"&&*it==7&&*saved==10);}
