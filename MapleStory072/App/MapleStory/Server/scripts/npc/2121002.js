// Read-only CMS072 guide. No event activation or item grants.
function start() {
    if (cm.getNpc() != 2121002 || cm.getMapId() != 229010100) { cm.dispose(); return; }
    cm.openNpc(2121002, "cms072_local_guide");
}
