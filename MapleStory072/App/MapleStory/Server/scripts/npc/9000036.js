// Read-only CMS072 guide. No event activation or item grants.
function start() {
    if (cm.getNpc() != 9000036 || cm.getMapId() != 120000000) { cm.dispose(); return; }
    cm.openNpc(9000036, "cms072_local_guide");
}
