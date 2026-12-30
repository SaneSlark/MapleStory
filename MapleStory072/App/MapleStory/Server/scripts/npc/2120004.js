// Read-only CMS072 guide. No event activation or item grants.
function start() {
    if (cm.getNpc() != 2120004 || cm.getMapId() != 229000310) { cm.dispose(); return; }
    cm.openNpc(2120004, "cms072_local_guide");
}
