# Editable, single-file C++17 programs. Inputs are intentionally tiny enough to audit by hand.
programs=[
r'''int main() {
    // Held-out validation observations: score, label. Order: two day then two night.
    const std::array<double,4> p{.8,.6,.45,.2}; const int y[]{1,0,1,0};
    for(double t : {.4,.5,.7}) {
        int tp=0,fp=0,fn=0,tn=0;
        for(std::size_t i=0;i<p.size();++i) {
            if(p[i]>=t) (y[i]?tp:fp)++; else (y[i]?fn:tn)++;
        }
        std::cout<<"t="<<t<<" TP FP FN TN: "<<tp<<" "<<fp<<" "<<fn<<" "<<tn<<"\n";
    }
    double sum=0; for(int i=0;i<4;++i)sum+=(p[i]-y[i])*(p[i]-y[i]);
    std::cout<<"Brier mean squared error="<<sum/4<<"\n";
}''',
r'''int main(){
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
}''',
r'''int main(){
    const int n=17,width=8;std::vector<unsigned> buf(n+1,0xfeedu);
    for(int i=0;i<n;++i)buf[i]=i;
    int groups=(n+width-1)/width, skipped=0;
    for(int pass=0;pass<2;++pass)
        for(int i=0;i<groups*width;++i)if(i<n)buf[i]=2*buf[i]+1;else ++skipped;
    bool oracle=true;for(int i=0;i<n;++i)oracle=oracle&&(buf[i]==static_cast<unsigned>(4*i+3));
    std::cout<<"groups="<<groups<<" skipped over two passes="<<skipped<<"\nlast="<<buf[n-1]<<" guard intact="<<(buf[n]==0xfeedu)<<" oracle="<<oracle<<"\n";
}''',
r'''int main(){
    // Recorded metadata and payloads are independent. Four bytes/row; only three are pixels.
    const int seq[]{0,1,3,4},ms[]{0,33,25,132};
    std::vector<std::vector<int>> frames{{9,9,9,250,9,9,9,250},{0,0,0,250,0,0,0,250},{9,9,9},{9,9,9,250,9,9,9,250}};
    for(std::size_t i=0;i<frames.size();++i){
        auto& f=frames[i];std::cout<<"seq "<<seq[i]<<":";
        if(i && seq[i]!=seq[i-1]+1)std::cout<<" gap";
        if(i && ms[i]<ms[i-1])std::cout<<" time-regression";
        if(f.size()!=8){std::cout<<" short-plane\n";continue;}
        int sum=0;for(int y=0;y<2;++y)for(int x=0;x<3;++x)sum+=f[4*y+x];
        std::cout<<(sum?" visible":" black")<<"\n";
    }
}''',
r'''int main(){
    // Same-clock capture and delivery times in ms. Steady output spacing hides increasing age.
    std::vector<int> ages; const int capture[]{0,33,66,99,132},delivery[]{30,65,100,135,170};
    for(int i=0;i<5;++i)ages.push_back(delivery[i]-capture[i]);
    std::sort(ages.begin(),ages.end());
    for(double p:{.5,.95,.99}){
        auto rank=static_cast<std::size_t>(std::ceil(p*ages.size()));
        std::cout<<"p"<<static_cast<int>(p*100)<<" age="<<ages.at(rank-1)<<" ms\n";
    }
    std::cout<<std::fixed<<std::setprecision(2)<<"output FPS="<<4000./(delivery[4]-delivery[0])<<"\n";
}''',
r'''int main(){
    constexpr int capacity=4;std::deque<int> q;int produced=0,served=0,dropped=0,peak=0;
    for(int t=0;t<150;++t){++produced;
        if(static_cast<int>(q.size())==capacity){q.pop_front();++dropped;}
        q.push_back(t);peak=std::max(peak,static_cast<int>(q.size()));
        if(t%2==0 && !(t>=40 && t<60)){q.pop_front();++served;}
    }
    int drained=static_cast<int>(q.size());q.clear();
    std::cout<<"produced "<<produced<<" served "<<served<<" dropped "<<dropped<<" drained "<<drained<<"\npeak "<<peak<<" conserved "<<(produced==served+dropped+drained)<<" empty "<<q.empty()<<"\n";
}''',
r'''int main(){
    int last=-1,deadline=2;bool previous=false;
    for(int tick=0;tick<8;++tick){
        bool arrival=tick<=1 || tick>=5;if(arrival)last=tick;
        bool healthy=last>=0 && tick-last<=deadline;
        std::cout<<"tick "<<tick<<" arrival "<<arrival<<" healthy "<<healthy;
        if(healthy!=previous)std::cout<<" transition";previous=healthy;
        std::cout<<"\n";
    }
}'''.replace('if(healthy!=previous)std::cout<<" transition";previous=healthy;','if(healthy!=previous){std::cout<<" transition";} previous=healthy;'),
r'''int main(){
    for(bool stale:{false,true})for(bool monitor_available:{false,true}){
        bool stale_used=stale && !monitor_available;
        std::cout<<"stale "<<stale<<" monitor "<<monitor_available<<" stale used "<<stale_used<<"\n";
    }
    // Illustrative failure-mode exposures with equal weight only. Units are counts.
    int injected=20,detected=18;std::cout<<"observed detection fraction "<<detected<<"/"<<injected<<"\n";
    std::cout<<"A fresh frame can still be obscured by glare.\n";
}''',
r'''int main(){
    // One pair per independent drive; positive A-B favors B.
    std::array<double,6> a{17,24,20,30,18,25},b{16,22,19,28,19,23};std::vector<double>d;
    for(std::size_t i=0;i<a.size();++i)d.push_back(a[i]-b[i]);
    double m=std::accumulate(d.begin(),d.end(),0.)/d.size(),ss=0;
    for(auto x:d)ss+=(x-m)*(x-m);
    std::cout<<std::fixed<<std::setprecision(3)<<"mean saving "<<m<<" ms\nsample SD "<<std::sqrt(ss/(d.size()-1))<<" ms\n";
    std::cout<<"drives slower under B="<<std::count_if(d.begin(),d.end(),[](double x){return x<0;})<<"\n";
}''',
r'''int main(){
    unsigned generation=0;std::string view="Not run";
    auto start=[&](){view="Running";return ++generation;};
    auto finish=[&](unsigned ticket,const std::string& output){if(ticket==generation)view=output;};
    auto old=start();++generation;view="Stopped";auto current=start();
    finish(old,"old output");std::cout<<"after late A: "<<view<<"\n";
    finish(current,"42");std::cout<<"after current B: "<<view<<"\n";
    ++generation;view="Original source restored";finish(current,"obsolete");
    std::cout<<"after reset: "<<view<<"\n";
}'''
]

