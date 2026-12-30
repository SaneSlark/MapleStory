var origin = -1;
function start() {
    var map = cm.getMapId();
    if (map != 109010000 && map != 109010400) { cm.dispose(); return; }
    origin = map;
    cm.sendYesNo("要退出比赛，前往活动出口吗？");
}
function action(mode, type, selection) {
    if (origin < 0) return;
    var go = mode == 1 && cm.getMapId() == origin;
    origin = -1;
    cm.dispose();
    if (go) cm.warp(109050001, 0);
}
