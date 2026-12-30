// Read-only CMS072 guide. No event activation or item grants.
function start() {
    if (cm.getNpc() != 2120000 || cm.getMapId() != 229000000) { cm.dispose(); return; }
    cm.openNpc(2120000, "cms072_local_guide");
}
