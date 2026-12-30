// Read-only CMS072 guide. No event activation or item grants.
function start() {
    if (cm.getNpc() != 2121003 || cm.getMapId() != 229010100) { cm.dispose(); return; }
    cm.openNpc(2121003, "cms072_local_guide");
}
