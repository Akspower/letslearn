/* Optional kernel-device exercise: compile locally, run ONLY after loading module. */
#include <fcntl.h>
#include <sys/ioctl.h>
#include <unistd.h>
#include <errno.h>
#include <stdio.h>
#include "fw_uapi.h"
int main(void) {
    int fd=open("/dev/fieldwork_counter",O_RDWR|O_CLOEXEC);
    if(fd<0){perror("open");return 1;}
    struct fw_value r={.value=7};
    int ok=ioctl(fd,FW_SET,&r)==0;
    r.value=4096;
    ok=ok && ioctl(fd,FW_SET,&r)==-1 && errno==EINVAL;
    r.value=0;
    ok=ok && ioctl(fd,FW_GET,&r)==0 && r.value==7;
    r.reserved[1]=1;
    ok=ok && ioctl(fd,FW_SET,&r)==-1 && errno==EINVAL;
    ok=ok && ioctl(fd,_IO('F',0x72),0)==-1 && errno==ENOTTY;
    ok=ok && ioctl(fd,FW_GET,(void *)0)==-1 && errno==EFAULT;
    close(fd);
    puts(ok?"device checks passed":"device check failed");
    return ok?0:2;
}
