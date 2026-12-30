// Same exit as the other officer on the Shanghai maze map.
function start() {
    if (cm.getMapId() != 701010322 || cm.getNpc() != 9310006) {
        cm.dispose();
        return;
    }
    cm.openNpc(9310006, "shanghai004");
}
