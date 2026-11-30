#include "score.hpp"
#include <cassert>
int main(){assert(clamp_score(-1)==0);assert(clamp_score(120)==100);}
