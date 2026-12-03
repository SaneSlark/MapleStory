// CMS072 Map.wz binds the town doors to inn01 through inn06.
var townDoors = {
    100000000: "Innst00",
    103000000: "Innst00",
    200000000: "inn03",
    220000000: "inn04",
    240000000: "inn05",
    250000000: "inn06"
};

function enter(pi) {
    if (pi.getMapId() != 749030000) return false;

    var mapId = pi.getSavedLocation("SLEEP");
    var target = mapId >= 0 && mapId != 749030000 ? pi.getMap(mapId) : null;
    var door = townDoors[mapId];
    var portal = target == null || !door ? null : target.getPortal(door);
    if (portal == null && target != null) portal = target.getPortal(0);
    if (portal == null && mapId != 102000000) {
        mapId = 102000000;
        target = pi.getMap(mapId);
        portal = target == null ? null : target.getPortal(0);
    }
    if (portal == null) return false;

    pi.getPlayer().changeMap(target, portal);
    if (pi.getMapId() != mapId) return false;

    pi.clearSavedLocation("SLEEP");
    return true;
}
