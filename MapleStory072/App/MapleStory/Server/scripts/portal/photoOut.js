function enter(pi) {
    if (pi.getMapId() != 970000000) return false;

    var mapId = pi.getSavedLocation("DONGDONGCHIANG");
    var target = mapId >= 0 && (mapId < 970000000 || mapId > 970000005)
            ? pi.getMap(mapId) : null;
    var portal = target == null ? null : target.getPortal(0);
    if (portal == null) {
        mapId = 100000000;
        target = pi.getMap(mapId);
        portal = target == null ? null : target.getPortal(0);
    }
    if (portal == null) return false;

    pi.getPlayer().changeMapPortal(target, portal);
    if (pi.getMapId() != mapId) return false;

    pi.clearSavedLocation("DONGDONGCHIANG");
    return true;
}
