// SPDX-License-Identifier: GPL-2.0-only
/* Isolated virtual-device exercise. No hardware, interrupts or DMA.
 * Source reviewed; build/load must be checked against the selected kernel.
 */
#include <linux/module.h>
#include <linux/miscdevice.h>
#include <linux/fs.h>
#include <linux/mutex.h>
#include <linux/uaccess.h>
#include <linux/compat.h>
#include "fw_uapi.h"
static DEFINE_MUTEX(value_lock);
static __u32 current_value;
static long fw_ioctl(struct file *file, unsigned int cmd, unsigned long arg)
{
    struct fw_value request = { 0 };
    void __user *user = (void __user *)arg;
    (void)file;
    switch (cmd) {
    case FW_SET:
        if (copy_from_user(&request, user, sizeof(request))) return -EFAULT;
        if (!fw_valid(&request)) return -EINVAL;
        if (mutex_lock_interruptible(&value_lock)) return -ERESTARTSYS;
        current_value = request.value;
        mutex_unlock(&value_lock);
        return 0;
    case FW_GET:
        if (mutex_lock_interruptible(&value_lock)) return -ERESTARTSYS;
        request.value = current_value;
        mutex_unlock(&value_lock);
        return copy_to_user(user, &request, sizeof(request)) ? -EFAULT : 0;
    default:
        return -ENOTTY;
    }
}
static const struct file_operations fw_fops = {
    .owner = THIS_MODULE,
    .unlocked_ioctl = fw_ioctl,
#ifdef CONFIG_COMPAT
    .compat_ioctl = compat_ptr_ioctl,
#endif
    .open = nonseekable_open,
    /* No llseek callback: this ioctl-only interface is not seekable. */
};
static struct miscdevice fw_device = {
    .minor = MISC_DYNAMIC_MINOR,
    .name = "fieldwork_counter",
    .fops = &fw_fops,
    .mode = 0600,
};
static int __init fw_start(void) { return misc_register(&fw_device); }
static void __exit fw_stop(void) { misc_deregister(&fw_device); }
module_init(fw_start);
module_exit(fw_stop);
MODULE_LICENSE("GPL");
MODULE_DESCRIPTION("Fieldwork bounded virtual counter teaching device");
