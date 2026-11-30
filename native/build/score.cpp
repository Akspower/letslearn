#include "score.hpp"
int clamp_score(int value){return value<0?0:(value>100?100:value);}
