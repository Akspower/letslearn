#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <optional>
#include <numeric>
#include <string>
#include <vector>

struct Box {double x1,y1,x2,y2,score;int label,id;};
double iou(const Box&a,const Box&b) {
    double area=std::max(0.,std::min(a.x2,b.x2)-std::max(a.x1,b.x1))*std::max(0.,std::min(a.y2,b.y2)-std::max(a.y1,b.y1));
    double total=(a.x2-a.x1)*(a.y2-a.y1)+(b.x2-b.x1)*(b.y2-b.y1)-area;
    return total>0?area/total:0;
}
std::vector<int> nms(std::vector<Box> boxes,bool classAware) {
    std::stable_sort(boxes.begin(),boxes.end(),[](auto a,auto b){return a.score>b.score;});
    std::vector<Box> kept;
    for(auto b:boxes) {bool reject=false;for(auto k:kept)if((!classAware||b.label==k.label)&&iou(b,k)>.5)reject=true;if(!reject)kept.push_back(b);}
    std::vector<int> ids;for(auto b:kept)ids.push_back(b.id);return ids;
}
int main() {
    std::array<double,4> network{50,165,250,265},pad{0,140,0,140};
    std::cout<<"original";for(int i=0;i<4;++i)std::cout<<' '<<(network[i]-pad[i])/.5;std::cout<<'\n';
    std::vector<Box> boxes{{0,0,10,10,.9,0,0},{1,1,11,11,.8,1,1},{30,30,40,40,.7,0,2}};
    for(bool aware:{false,true}){std::cout<<(aware?"class_aware":"agnostic");for(int id:nms(boxes,aware))std::cout<<' '<<id;std::cout<<'\n';}
}
