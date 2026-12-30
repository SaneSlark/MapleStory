// Read-only CMS072 guide. No event activation or item grants.
function start() {
    if (cm.getNpc() != 2120006 || cm.getMapId() != 229000210) { cm.dispose(); return; }
    cm.openNpc(2120006, "cms072_local_guide");
}
