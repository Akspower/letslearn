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
#include <memory>
#include <stdexcept>
#include <utility>
#include <deque>

struct IBackend { virtual ~IBackend()=default; virtual std::optional<int> score100()=0; };
struct FakeBackend final:IBackend {
    bool fail; explicit FakeBackend(bool f):fail(f){}
    std::optional<int> score100() override { if(fail) return std::nullopt; return 80; }
};
std::unique_ptr<IBackend> makeBackend(const std::string& name) {
    if(name=="fake") return std::make_unique<FakeBackend>(false);
    if(name=="failing") return std::make_unique<FakeBackend>(true);
    return nullptr; // Unsupported backend is an explicit construction failure.
}
struct Lease {
    int& active;
    explicit Lease(int& n):active(n){ ++active; }
    ~Lease(){ --active; }
    Lease(const Lease&)=delete; Lease& operator=(const Lease&)=delete;
};
struct Threshold { double value; bool operator()(double score)const{return score>=value;} };
class Detector {
    enum class State { stopped, running }; State state_=State::stopped;
    std::unique_ptr<IBackend> backend_; Threshold policy_;
    std::deque<bool> events_;
public:
    int active=0,droppedEvents=0;
    Detector(std::unique_ptr<IBackend> b,double threshold):backend_(std::move(b)),policy_{threshold} {}
    void start(){state_=State::running;}
    void stop(){state_=State::stopped;}
    std::string run(){
        if(state_!=State::running) return "not_running";
        if(!backend_ || !std::isfinite(policy_.value) || policy_.value<0 || policy_.value>1)
            return "invalid_contract";
        Lease lease(active); // Synchronous teaching backend; every return releases it.
        auto raw=backend_->score100();
        if(!raw) return "backend_error";
        if(*raw<0 || *raw>100) return "invalid_score";
        bool accepted=policy_(*raw/100.0); // Adapter: units are explicit.
        if(events_.size()<1) events_.push_back(accepted); else ++droppedEvents;
        return accepted?"accept":"reject";
    }
};
int main(){
    Detector d(makeBackend("fake"),.7);
    std::cout<<"before_start "<<d.run()<<'\n';d.start();
    std::cout<<"decision "<<d.run()<<'\n';d.run();
    std::cout<<"active "<<d.active<<" observer_drops "<<d.droppedEvents<<'\n';
    Detector f(makeBackend("failing"),.7);f.start();
    std::cout<<"failure "<<f.run()<<" active "<<f.active<<'\n';
    Detector strict(makeBackend("fake"),.9);strict.start();
    std::cout<<"strict "<<strict.run()<<'\n';
}
