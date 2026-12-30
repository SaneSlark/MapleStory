// Read-only CMS072 guide. No event activation or item grants.
function start() {
    if (cm.getNpc() != 9330087 || cm.getMapId() != 251000000) { cm.dispose(); return; }
    cm.openNpc(9330087, "cms072_local_guide");
}
