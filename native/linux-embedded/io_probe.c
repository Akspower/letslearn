#define _POSIX_C_SOURCE 200809L
#include <fcntl.h>
#include <unistd.h>
#include <errno.h>
#include <stdio.h>
int main(int argc,char **argv) {
    if(argc!=2)return 2;
    int fd=open(argv[1],O_RDONLY|O_CLOEXEC);
    if(fd!=-1){close(fd);return 3;}
    if(errno!=ENOENT)return 4;
    puts("controlled missing path: ENOENT");
    return 0;
}
