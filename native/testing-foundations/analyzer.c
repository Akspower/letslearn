// C is intentional: GCC analyzer support/precision is compiler-version dependent.
#include <stdlib.h>
int read_released(void){int* p=malloc(sizeof *p);if(!p)return 0;*p=7;free(p);return *p;}
