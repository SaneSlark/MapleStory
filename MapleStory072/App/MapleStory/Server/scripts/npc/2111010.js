// Quest 3309. Completion and experience belong to Bedin.
var asked = false;
function valid() {
    return cm.getNpc() == 2111010 && cm.getMapId() == 926120000 &&
        cm.getQuestStatus(3309) == 1 && !cm.haveItem(4031708);
}
function start() {
    if (!valid()) { cm.dispose(); return; }
    asked = true;
    cm.sendYesNo("桌上的文件有些破损。要取走#t4031708#交给贝丁吗？");
}
function action(mode, type, selection) {
    if (!asked) return;
    asked = false;
    try {
        if (mode != 1 || !valid()) return;
        if (!cm.canHold(4031708, 1)) { cm.sendOk("请在其他栏留出一个空位。"); return; }
        cm.gainItem(4031708, 1);
        if (cm.haveItem(4031708)) cm.sendOk("拿到了密件，回去找#p2111008#吧。");
    } finally { cm.dispose(); }
}
