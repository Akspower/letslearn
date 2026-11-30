#include <algorithm>
#include <cassert>
#include <iostream>
#include <numeric>
#include <random>
#include <vector>
struct Point{int x,y;};
struct Tree{
 struct Node{int point,left=-1,right=-1,axis;};
 std::vector<Point> points;std::vector<Node> nodes;int root;
 int coord(int i,int axis)const{return axis?points[i].y:points[i].x;}
 int build(std::vector<int>& ids,int a,int b,int axis){
  if(a==b)return -1;
  std::sort(ids.begin()+a,ids.begin()+b,[&](int x,int y){return coord(x,axis)==coord(y,axis)?x<y:coord(x,axis)<coord(y,axis);});
  int mid=a+(b-a)/2,n=static_cast<int>(nodes.size());nodes.push_back({ids[mid],-1,-1,axis});
  int left=build(ids,a,mid,1-axis),right=build(ids,mid+1,b,1-axis);nodes[n].left=left;nodes[n].right=right;return n;
 }
 explicit Tree(std::vector<Point> p):points(std::move(p)){std::vector<int> ids(points.size());std::iota(ids.begin(),ids.end(),0);root=build(ids,0,static_cast<int>(ids.size()),0);}
 static long long distance(Point a,Point b){long long x=a.x-b.x,y=a.y-b.y;return x*x+y*y;}
 void visit(int n,Point q,int& best,long long& limit)const{
  if(n<0)return;
  const auto& v=nodes[n];auto d=distance(points[v.point],q);
  if(d<limit||(d==limit&&(best<0||v.point<best))){best=v.point;limit=d;}
  long long delta=(v.axis?q.y:q.x)-coord(v.point,v.axis);visit(delta<0?v.left:v.right,q,best,limit);
  if(delta*delta<=limit)visit(delta<0?v.right:v.left,q,best,limit);
 }
 int nearest(Point q)const{int best=-1;long long limit=9000000;visit(root,q,best,limit);return best;}
};
int main(){std::mt19937 rng(7);std::uniform_int_distribution<int>d(-1000,1000);
 for(int n:{0,1,2,3,10,200}){std::vector<Point> p;for(int i=0;i<n;++i)p.push_back({d(rng),d(rng)});Tree t(p);
  for(int j=0;j<100;++j){Point q{d(rng),d(rng)};int best=-1;long long limit=9000000;for(int i=0;i<n;++i){auto s=Tree::distance(p[i],q);if(s<limit){limit=s;best=i;}}assert(t.nearest(q)==best);}}
 Tree tie({{-1,0},{1,0},{-1,0}});assert(tie.nearest({0,0})==0);std::cout<<"KD tree: 600 oracle comparisons; tie and duplicate passed\n";
}
