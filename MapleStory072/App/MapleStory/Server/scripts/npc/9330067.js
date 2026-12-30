// Read-only CMS072 guide. No event activation or item grants.
function start() {
    if (cm.getNpc() != 9330067 || cm.getMapId() != 222000000) { cm.dispose(); return; }
    cm.openNpc(9330067, "cms072_local_guide");
}
