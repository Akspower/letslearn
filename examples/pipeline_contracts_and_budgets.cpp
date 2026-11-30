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

class Slot {
    enum class State { free, acquired, flight, complete };
    State state_=State::free;
    int generation_=0;
public:
    std::optional<int> acquire() {
        if (state_!=State::free) return std::nullopt;
        state_=State::acquired; return ++generation_;
    }
    bool submit(int g) {
        if (g!=generation_ || state_!=State::acquired) return false;
        state_=State::flight; return true;
    }
    bool cancel(int g) {
        if (g!=generation_) return false;
        if (state_==State::acquired) { state_=State::free; return true; }
        return false; // In-flight ownership survives cancellation of interest.
    }
    bool complete(int g) {
        if (g!=generation_ || state_!=State::flight) return false;
        state_=State::complete; return true;
    }
    bool release(int g) {
        if (g!=generation_ || state_!=State::complete) return false;
        state_=State::free; return true;
    }
};
int main() {
    Slot slot; int first=*slot.acquire(); slot.submit(first);
    std::cout<<"cancel_reclaims_inflight "<<slot.cancel(first)<<'\n';
    std::cout<<"reuse_before_completion "<<bool(slot.acquire())<<'\n';
    slot.complete(first); slot.release(first); int second=*slot.acquire();
    std::cout<<"stale_release "<<slot.release(first)<<" new_generation "<<second<<'\n';
    std::cout<<"cancel_before_submit "<<slot.cancel(second)<<'\n';
    const long long bytes=4LL*3*1920*1080*2;
    std::cout<<"active_pool_bytes "<<bytes<<'\n';
    std::cout<<"path_ms "<<(8+10+15+5+25+4+8)<<" slack_ms "<<100-(8+10+15+5+25+4+8)<<'\n';
}
