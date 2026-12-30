// Read-only CMS072 guide. No event activation or item grants.
function start() {
    if (cm.getNpc() != 9209101 || cm.getMapId() != 209080100) { cm.dispose(); return; }
    cm.openNpc(9209101, "cms072_local_guide");
}
