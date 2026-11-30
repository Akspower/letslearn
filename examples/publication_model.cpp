#include <cassert>
#include <iostream>
// Enumerates legal orderings in the one-shot release/acquire proof, not CPU behavior.
int main(){unsigned legal=0;
    for(int write=0;write<4;++write)for(int release=0;release<4;++release)
    for(int acquire=0;acquire<4;++acquire)for(int read=0;read<4;++read){
        if(write==release||write==acquire||write==read||release==acquire||release==read||acquire==read)continue;
        if(write<release&&release<acquire&&acquire<read)++legal;
    }
    assert(legal==1);std::cout<<"write -> release -> observing acquire -> read\n";
    std::cout<<"legal proof orderings "<<legal<<'\n';
}
