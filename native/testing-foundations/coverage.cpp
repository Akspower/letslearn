// Deliberately small decision: inspect branch/condition evidence separately from assertions.
#include <cstdlib>
#ifndef MUTANT
#define MUTANT 0
#endif
bool ready(bool camera,bool model,bool fresh){return camera && model && fresh;}
bool age_ok(int age){
#if MUTANT
 return age>=0 && age<100; // plausible boundary defect
#else
 return age>=0 && age<=100;
#endif
}
int main(int argc,char**){
 if(!ready(true,true,true)||ready(false,true,true)||ready(true,false,true)||ready(true,true,false))return 1;
 if(age_ok(-1)||!age_ok(99)||age_ok(101))return 2;
 // Weak suite reaches both outcomes yet misses age==100.
 if(argc>1 && !age_ok(100))return 3;
 return 0;
}
