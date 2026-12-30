// CMS072 Quest 6280: fill the chalice obtained from 6281.
var active = false;
function eligible() {
    return cm.getNpc() == 2083005 && cm.getMapId() == 240050400 &&
        cm.getPlayer().getJob() == 122 && cm.getQuestStatus(6280) == 1;
}
function start() {
    if (!eligible()) { cm.dispose(); return; }
    if (cm.haveItem(4031455)) {
        cm.sendOk("已经装好了生命圣水，带去交给#p2030005#吧。");
    } else if (!cm.haveItem(4031454)) {
        cm.sendOk("需要用#t4031454#盛水。去问问#p2060101#吧。");
    } else {
        active = true;
        cm.sendYesNo("要用#t4031454#装取#t4031455#吗？");
        return;
    }
    cm.dispose();
}
function action(mode, type, selection) {
    if (!active) return;
    active = false;
    try {
        if (mode != 1 || !eligible() || !cm.haveItem(4031454) || cm.haveItem(4031455)) return;
        if (!cm.canHold(4031455, 1)) { cm.sendOk("请在其他栏留出一个空位。"); return; }
        var cups = cm.itemQuantity(4031454);
        cm.gainItem(4031455, 1);
        if (!cm.haveItem(4031455)) return;
        cm.gainItem(4031454, -1);
        if (cm.itemQuantity(4031454) != cups - 1) { cm.gainItem(4031455, -1); return; }
        cm.sendOk("圣杯里盛满了生命圣水。带去交给#p2030005#吧。");
    } finally { cm.dispose(); }
}
