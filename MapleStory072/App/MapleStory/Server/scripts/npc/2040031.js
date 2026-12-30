// Read-only CMS072 guide. No event activation or item grants.
function start() {
    if (cm.getNpc() != 2040031 || cm.getMapId() != 220000304) { cm.dispose(); return; }
    cm.openNpc(2040031, "cms072_local_guide");
}
