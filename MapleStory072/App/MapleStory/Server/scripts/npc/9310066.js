var origin = -1;
function start() {
    var map = cm.getMapId();
    if (map != 709000103 && map != 709000203 && map != 709000303 && map != 709000403 && map != 709000503 && map != 709000603) { cm.dispose(); return; }
    origin = map;
    cm.sendYesNo("竞舟活动已经结束，要返回候船码头吗？");
}
function action(mode, type, selection) {
    if (origin < 0) return;
    var go = mode == 1 && cm.getMapId() == origin;
    origin = -1;
    cm.dispose();
    if (go) cm.warp(709000100, 0);
}
