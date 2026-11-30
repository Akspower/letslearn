#ifndef FW_UAPI_H
#define FW_UAPI_H
#include <linux/types.h>
#include <linux/ioctl.h>
struct fw_value { __u32 value; __u32 reserved[3]; };
/* Private teaching commands: not a registered production ioctl allocation. */
#define FW_GET _IOR('F', 0x70, struct fw_value)
#define FW_SET _IOW('F', 0x71, struct fw_value)
static inline int fw_valid(const struct fw_value *r)
{
    return r->value <= 4095 && !r->reserved[0] && !r->reserved[1] && !r->reserved[2];
}
#endif
