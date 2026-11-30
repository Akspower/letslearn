#include "score.h"
#include <limits.h>
int main(void) {
 const int input[]={INT_MIN,-1,0,42,100,101,INT_MAX};
 const int expected[]={0,0,0,42,100,100,100};
 for(unsigned i=0;i<sizeof(input)/sizeof(input[0]);++i)
  if(clamp_score(input[i])!=expected[i])return 1;
 return 0;
}
