// CMS072 gatekeeper: the three existing portals in 229010000.
var active = false;
function valid() {
    return cm.getNpc() == 2120001 && cm.getMapId() == 229010000 && cm.getPlayer().getEventInstance() == null;
}
function start() {
    if (!valid()) { cm.dispose(); return; }
    active = true;
    cm.sendSimple("你想去哪里？\r\n#L0#进入#m229000000##l\r\n#L1#前往#m229010100##l\r\n#L2#离开，返回#m100000000##l");
}
function action(mode, type, selection) {
    if (!active) return;
    active = false;
    try {
        if (mode != 1 || !valid() || selection < 0 || selection > 2) return;
        var map = cm.getMap([229000000,229010100,100000000][selection]);
        if (map == null) return;
        var door = selection == 1 ? map.getPortal("out00") : map.getPortal(0);
        if (door != null) cm.getPlayer().changeMap(map, door);
    } finally {
        cm.dispose();
    }
}
