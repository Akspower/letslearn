# Target observation and recovery record

Fill this from actual target evidence; empty fields are unknown, never defaults.

- Board/module/carrier revision and serial reference:
- BSP, bootloader, kernel/config/device tree, rootfs and SDK/runtime:
- Artifact origin, trusted verification method and content SHA-256:
- Toolchain/sysroot, source revision and build logs:
- Boot media/partition map; device-specific calibration backup:
- Console access and documented recovery procedure:
- Known-good reference; trial health criteria and retry owner:
- Persistent-data migration and rollback compatibility:
- Read-only diagnostic evidence; camera/accelerator/peripheral tests:
- Actual update/recovery observations, operator and unresolved limitations:

Do not store passwords, signing keys, private tokens or identifying customer data here. Metadata consistency in deployment.py is not signature validation or a physical recovery test.
