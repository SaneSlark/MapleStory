// Only accept a channel event scheduled by MapleEvent.scheduleEvent.
var target = -1;
function scheduled() {
    var channel = cm.getClient().getChannelServer();
    var id = channel.getEvent();
    if (id < 0 || cm.getMapId() != 200000000 || cm.getPlayer().getEventInstance() != null) return -1;
    var types = Packages.server.events.MapleEventType.values();
    for (var i = 0; i < types.length; i++) {
        if (types[i].mapids[0] != id) continue;
        var event = channel.getEvent(types[i]);
        if (event != null && event.isRunning()) return id;
    }
    return -1;
}
function start() {
    target = scheduled();
    if (target < 0) {
        cm.sendOk("本频道目前没有可以报名的活动，请留意活动公告。");
        cm.dispose();
        return;
    }
    cm.sendYesNo("本频道正在招募活动参加者。要前往#m" + target + "#吗？");
}
function action(mode, type, selection) {
    if (target < 0) return;
    var id = target;
    target = -1;
    if (mode != 1 || scheduled() != id) { cm.dispose(); return; }
    var map = cm.getMap(id);
    if (map == null || map.getPortal(0) == null) { cm.dispose(); return; }
    var player = cm.getPlayer(), slot = Packages.server.maps.SavedLocationType.EVENT;
    var old = player.getSavedLocation(slot);
    player.saveLocation(slot);
    try {
        player.changeMap(map, map.getPortal(0));
    } finally {
        if (player.getMapId() != id) {
            if (old < 0) player.clearSavedLocation(slot);
            else player.saveLocation(slot, old);
        }
        cm.dispose();
    }
}
