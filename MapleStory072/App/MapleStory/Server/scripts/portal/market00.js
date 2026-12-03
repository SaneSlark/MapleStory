function returnPortal(map, mapId) {
    if (map == null) return null;
    var portal = map.getPortal(mapId == 230000000 ? "market01" : "market00");
    return portal == null ? map.getPortal(0) : portal;
}

function enter(pi) {
    if (pi.getMapId() != 910000000) return false;

    var mapId = pi.getSavedLocation("FREE_MARKET");
    var target = mapId >= 0 && mapId != 910000000 ? pi.getMap(mapId) : null;
    var portal = returnPortal(target, mapId);
    if (portal == null && mapId != 102000000) {
        mapId = 102000000;
        target = pi.getMap(mapId);
        portal = target == null ? null : target.getPortal(0);
    }
    if (portal == null) return false;

    pi.getPlayer().changeMap(target, portal);
    if (pi.getMapId() != mapId) return false;

    pi.clearSavedLocation("FREE_MARKET");
    return true;
}
