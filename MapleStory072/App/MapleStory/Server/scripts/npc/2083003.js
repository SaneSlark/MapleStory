// CMS072 compatibility: use the same route as the local portal.
var asked = false;
function valid() {
    return cm.getNpc() == 2083003 && cm.getMapId() == 240050100 && cm.getPlayer().getEventInstance() == null;
}
function start() {
    if (!valid()) { cm.dispose(); return; }
    asked = true;
    cm.sendYesNo("要通过迷宫入口前往下一间洞穴吗？");
}
function action(mode, type, selection) {
    if (!asked) return;
    asked = false;
    try {
        if (mode != 1 || !valid()) return;
        var map = cm.getMap(240050101);
        var door = map == null ? null : map.getPortal("st00");
        if (door != null) cm.getPlayer().changeMap(map, door);
    } finally {
        cm.dispose();
    }
}
