// Read-only CMS072 guide. No event activation or item grants.
function start() {
    if (cm.getNpc() != 2120008 || cm.getMapId() != 229000300) { cm.dispose(); return; }
    cm.openNpc(2120008, "cms072_local_guide");
}
