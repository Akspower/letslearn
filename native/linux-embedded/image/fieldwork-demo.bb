SUMMARY = "Fieldwork host-artifact teaching example"
LICENSE = "CLOSED"
# Original educational file; replace license metadata for actual distribution.
SRC_URI = "file://fieldwork-demo"
S = "${WORKDIR}"
do_install() {
    install -d ${D}${bindir}
    install -m 0755 ${WORKDIR}/fieldwork-demo ${D}${bindir}/fieldwork-demo
}
# This recipe is a Yocto 5.0-style source example, not an executed BSP build.
