// Actual host POSIX pipe I/O. Each read requests at most two bytes.
#include <unistd.h>
#include <cerrno>
#include <iostream>
#include <string>
int main(){
    int fds[2];if(pipe(fds)<0)return 1;
    auto cleanup=[&](){if(fds[0]>=0)close(fds[0]);if(fds[1]>=0)close(fds[1]);};
    const std::string payload="ABCDEF";std::size_t done=0;
    while(done<payload.size()){
        auto n=write(fds[1],payload.data()+done,payload.size()-done);
        if(n>0)done+=static_cast<std::size_t>(n);
        else if(n<0&&errno==EINTR)continue;
        else{cleanup();return 2;}
    }
    close(fds[1]);fds[1]=-1;std::string received;char buf[2];
    for(;;){auto n=read(fds[0],buf,sizeof buf);if(n>0)received.append(buf,static_cast<std::size_t>(n));else if(n==0)break;else if(errno!=EINTR){cleanup();return 3;}}
    cleanup();std::cout<<"payload "<<received<<" bytes "<<received.size()<<'\n';return received==payload?0:4;
}
