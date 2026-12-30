// Read-only CMS072 guide. No event activation or item grants.
function start() {
    if (cm.getNpc() != 2121007 || cm.getMapId() != 229000211) { cm.dispose(); return; }
    cm.openNpc(2121007, "cms072_local_guide");
}
