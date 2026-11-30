#include <cassert>
#include <cstdint>
#include <iostream>
#include <vector>
// Tiny bounded grid; true cells are blocked. Move only right or down.
using Grid=std::vector<std::vector<bool>>;
std::uint64_t recursive(const Grid& g,std::size_t y,std::size_t x){
    if(y>=g.size()||x>=g[0].size()||g[y][x]) return 0;
    if(y+1==g.size()&&x+1==g[0].size()) return 1;
    return recursive(g,y+1,x)+recursive(g,y,x+1);
}
std::uint64_t paths(const Grid& g){
    if(g.empty()||g[0].empty()) return 0;
    const auto width=g[0].size();
    std::vector<std::uint64_t> row(width,0);row[0]=1;
    for(const auto& cells:g){
        assert(cells.size()==width);
        for(std::size_t x=0;x<width;++x){
            if(cells[x]) row[x]=0;
            else if(x>0) row[x]+=row[x-1];
        }
    }
    return row.back();
}
int main(){
    Grid demo(3,std::vector<bool>(3,false));demo[1][1]=true;
    std::cout<<"paths around center "<<paths(demo)<<'\n';
    unsigned checked=0;
    for(unsigned mask=0;mask<512;++mask){
        Grid g(3,std::vector<bool>(3,false));
        for(unsigned bit=0;bit<9;++bit) g[bit/3][bit%3]=(mask&(1u<<bit))!=0;
        assert(paths(g)==recursive(g,0,0));++checked;
    }
    assert(paths({})==0);assert(paths({{false}})==1);assert(paths({{true}})==0);
    std::cout<<"checked "<<checked<<" obstacle grids\n";
}
