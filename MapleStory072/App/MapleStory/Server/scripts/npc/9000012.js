var origin = -1;
function start() {
    var map = cm.getMapId();
    if (map != 109080000 && map != 109080001 && map != 109080002 && map != 109080003) { cm.dispose(); return; }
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
