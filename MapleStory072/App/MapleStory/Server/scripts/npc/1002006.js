// Read-only CMS072 guide. No event activation or item grants.
function start() {
    if (cm.getNpc() != 1002006 || cm.getMapId() != 104000000) { cm.dispose(); return; }
    cm.openNpc(1002006, "cms072_local_guide");
}
