function enter(pi) {
    var source = pi.getMapId();
    if (source < 680100000 || source > 680100003) return false;

    var mapId = pi.getSavedLocation("EVENT");
    var target = mapId < 0 || (mapId >= 680100000 && mapId <= 680100003) ? null : pi.getMap(mapId);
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

    pi.clearSavedLocation("EVENT");
    return true;
}
