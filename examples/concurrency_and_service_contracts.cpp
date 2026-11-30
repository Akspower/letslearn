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

struct Config { int revision; double threshold; };
struct Job { int id,epoch; std::shared_ptr<const Config> config; };
bool publish(std::shared_ptr<const Config>& current,int revision,double threshold) {
    if(revision<=current->revision || !std::isfinite(threshold) || threshold<0 || threshold>1)
        return false;
    current=std::make_shared<const Config>(Config{revision,threshold});return true;
}
std::string validate(const Job& job,int activeEpoch,int resultId,int resultEpoch,int resultRevision) {
    if(resultEpoch!=activeEpoch || resultEpoch!=job.epoch) return "stale_epoch";
    if(resultId!=job.id || resultRevision!=job.config->revision) return "request_mismatch";
    return "accept";
}
int main(){
    auto current=std::make_shared<const Config>(Config{1,.7});
    Job old{10,7,current};
    std::cout<<"invalid_publish "<<publish(current,2,1.2)<<" revision "<<current->revision<<'\n';
    std::cout<<"valid_publish "<<publish(current,2,.9)<<'\n';
    Job fresh{11,7,current};
    std::cout<<"old_revision "<<old.config->revision<<" new_revision "<<fresh.config->revision<<'\n';
    std::cout<<"old_completion "<<validate(old,7,10,7,1)<<'\n';
    std::cout<<"wrong_revision "<<validate(old,7,10,7,2)<<'\n';
    std::cout<<"after_restart "<<validate(old,8,10,7,1)<<'\n';
    // Shared ownership preserves a snapshot; concurrent publication needs synchronization.
}
