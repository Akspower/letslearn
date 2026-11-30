#include <cassert>
#include <iostream>
#include <vector>
struct Detector {virtual ~Detector()=default;virtual std::vector<int> scores(int frame_id)=0;};
class FixedDetector final:public Detector {
public: std::vector<int> scores(int frame_id) override {return {frame_id,80,95};}
};
class RecordingDetector final:public Detector {
public: int calls=0,last=-1;std::vector<int> scores(int id) override {++calls;last=id;return {49,50,51};}
};
class Pipeline {
    Detector& detector; // Borrowed; detector must outlive this pipeline.
    int threshold;
public:
    Pipeline(Detector& d,int t):detector(d),threshold(t){}
    unsigned process(int frame){unsigned count=0;for(int score:detector.scores(frame))if(score>=threshold)++count;return count;}
};
int main(){
    FixedDetector detector;Pipeline real(detector,90);
    std::cout<<"accepted "<<real.process(7)<<'\n';
    RecordingDetector fake;Pipeline test(fake,50);
    assert(test.process(42)==2);assert(fake.calls==1&&fake.last==42);
    std::cout<<"fake calls "<<fake.calls<<" frame "<<fake.last<<'\n';
    for(int threshold=48;threshold<=52;++threshold){RecordingDetector f;Pipeline p(f,threshold);unsigned expected=0;for(int s:{49,50,51})if(s>=threshold)++expected;assert(p.process(0)==expected);}
    std::cout<<"checked 5 thresholds\n";
}
