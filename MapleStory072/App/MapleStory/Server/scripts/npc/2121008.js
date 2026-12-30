// Read-only CMS072 guide. No event activation or item grants.
function start() {
    if (cm.getNpc() != 2121008 || cm.getMapId() != 229000211) { cm.dispose(); return; }
    cm.openNpc(2121008, "cms072_local_guide");
}
