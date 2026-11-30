#include <stddef.h>
#include <stdio.h>
#include "fw_uapi.h"
_Static_assert(sizeof(struct fw_value)==16,"fixed ABI size");
_Static_assert(offsetof(struct fw_value,reserved)==4,"fixed ABI offset");
_Static_assert(_IOC_SIZE(FW_GET)==16,"ioctl payload size");
_Static_assert(_IOC_SIZE(FW_SET)==16,"ioctl payload size");
int main(void) {
    unsigned passed=0;
    for(unsigned i=0;i<4100;i++) {
        struct fw_value r={.value=i};
        if(fw_valid(&r)!=(i<=4095)) return 1;
        passed++;
    }
    for(unsigned i=0;i<3;i++) {
        struct fw_value r={.value=7}; r.reserved[i]=1;
        if(fw_valid(&r))return 2;
        passed++;
    }
    printf("uapi_cases %u size %zu\n",passed,sizeof(struct fw_value));
    return 0;
}
