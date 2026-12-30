var origin = -1;
function start() {
    var map = cm.getMapId();
    if (map != 100000000) { cm.dispose(); return; }
    origin = map;
    cm.sendYesNo("ÒªÃâ·ÑÇ°Íùºìð½¹¬Âð£¿");
}
function action(mode, type, selection) {
    if (origin < 0) return;
    var go = mode == 1 && cm.getMapId() == origin;
    origin = -1;
    cm.dispose();
    if (go) cm.warp(700000000, 0);
}
