#include <cassert>
#include <iostream>
#include <queue>
#include <vector>
std::vector<int> bfs(const std::vector<std::vector<int>>& g,int start){
 assert(start>=0&&std::size_t(start)<g.size());std::vector<int> distance(g.size(),-1);std::queue<int> q;distance[start]=0;q.push(start);
 while(!q.empty()){int u=q.front();q.pop();for(int v:g[u]){assert(v>=0&&std::size_t(v)<g.size());if(distance[v]==-1){distance[v]=distance[u]+1;q.push(v);}}}return distance;
}
int main(){for(int d:bfs({{1,2},{3},{3},{},{}},0))std::cout<<d<<' ';std::cout<<'\n';unsigned checks=0;
 for(unsigned mask=0;mask<4096;++mask){std::vector<std::vector<int>> g(4);unsigned bit=0;int ref[4][4];for(int i=0;i<4;++i)for(int j=0;j<4;++j){ref[i][j]=i==j?0:100;if(i!=j){if(mask&(1u<<bit)){g[i].push_back(j);ref[i][j]=1;}++bit;}}
 for(int k=0;k<4;++k)for(int i=0;i<4;++i)for(int j=0;j<4;++j)if(ref[i][k]+ref[k][j]<ref[i][j])ref[i][j]=ref[i][k]+ref[k][j];
 for(int s=0;s<4;++s){auto d=bfs(g,s);for(int v=0;v<4;++v)assert(d[v]==(ref[s][v]==100?-1:ref[s][v]));++checks;}}
 std::cout<<"checked "<<checks<<" graph sources\n";}
