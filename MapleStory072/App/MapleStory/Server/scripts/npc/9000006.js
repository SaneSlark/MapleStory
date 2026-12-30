var active = false;
function start() {
    if (cm.getMapId() != 109050001) { cm.dispose(); return; }
    active = true;
    cm.sendYesNo("要离开活动场地，返回出发地吗？");
}
function action(mode, type, selection) {
    if (!active) return;
    active = false;
    cm.dispose();
    if (mode != 1 || cm.getMapId() != 109050001) return;
    var player = cm.getPlayer(), slot = Packages.server.maps.SavedLocationType.EVENT;
    var id = player.getSavedLocation(slot);
    var map = id > 0 && id < 999999999 && (id < 109010000 || id >= 109100000) ? cm.getMap(id) : null;
    if (map == null || map.getPortal(0) == null) map = cm.getMap(104000000);
    player.changeMap(map, map.getPortal(0));
    if (player.getMapId() == map.getId()) player.clearSavedLocation(slot);
}
