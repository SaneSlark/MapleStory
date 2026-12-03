function enter(pi) {
    var source = pi.getMapId();
    if (source != 741000200) return false;

    var mapId = pi.getSavedLocation("FISHING");
    var target = mapId < 0 || (mapId == 741000200) ? null : pi.getMap(mapId);
    var arrival = target == null ? null : target.getPortal(0);
    if (arrival == null) {
        mapId = 100000000;
        target = pi.getMap(mapId);
        arrival = target == null ? null : target.getPortal(0);
    }
    if (arrival == null) return false;

    pi.playPortalSE();
    pi.getPlayer().changeMapPortal(target, arrival);
    if (pi.getMapId() != mapId) return false;

    pi.clearSavedLocation("FISHING");
    return true;
}
