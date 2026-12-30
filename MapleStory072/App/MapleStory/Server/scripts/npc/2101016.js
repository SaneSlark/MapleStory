// Use the same exit as ariantMout. No unverified exchange or reward.
var asked = false;
function valid() {
    return cm.getMapId() == 980010010 && cm.getPlayer().getEventInstance() == null;
}
function start() {
    if (!valid()) { cm.dispose(); return; }
    asked = true;
    cm.sendYesNo("要离开王的房间，前往竞技场出口吗？这不会兑换你的宝石。");
}
function action(mode, type, selection) {
    if (!asked) return;
    asked = false;
    try { if (mode == 1 && valid()) cm.warp(980010020, 0); } finally { cm.dispose(); }
}
