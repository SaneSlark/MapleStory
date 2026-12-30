// CMS072 compatibility: use the same route as the local portal.
var asked = false;
function valid() {
    return cm.getNpc() == 2120009 && cm.getMapId() == 229030300 && cm.getPlayer().getEventInstance() == null;
}
function start() {
    if (!valid()) { cm.dispose(); return; }
    asked = true;
    cm.sendYesNo("要离开这里，回到大厅吗？");
}
function action(mode, type, selection) {
    if (!asked) return;
    asked = false;
    try {
        if (mode != 1 || !valid()) return;
        var map = cm.getMap(229000000);
        var door = map == null ? null : map.getPortal(0);
        if (door != null) cm.getPlayer().changeMap(map, door);
    } finally {
        cm.dispose();
    }
}
