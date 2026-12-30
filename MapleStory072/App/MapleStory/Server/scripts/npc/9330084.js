// Read-only CMS072 guide. No event activation or item grants.
function start() {
    if (cm.getNpc() != 9330084 || cm.getMapId() != 749030000) { cm.dispose(); return; }
    cm.openNpc(9330084, "cms072_local_guide");
}
