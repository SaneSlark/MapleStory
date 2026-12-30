// The native quest engine owns quest requirements and rewards.
var offered = -1;
function available() {
    var p = cm.getPlayer();
    if (cm.getMapId() != 980010000) return -1;
    var quests = Packages.server.quest.MapleQuest;
    if (cm.getQuestStatus(9955) == 1 && quests.getInstance(9955).canComplete(p, cm.getNpc())) return 9955;
    if (quests.getInstance(1300).canStart(p, cm.getNpc())) return 1300;
    return -1;
}
function start() {
    offered = available();
    if (offered == 9955) cm.sendYesNo("你是来了解阿里安特竞技赛的吗？要完成这次会面吗？");
    else if (offered == 1300) cm.sendYesNo("你想接受阿里安特竞技大会的挑战吗？");
    else {
        cm.sendOk("阿里安特竞技大会的任务面向21至30级的冒险家。可以从等候室出口回到原来的地方。");
        cm.dispose();
    }
}
function action(mode, type, selection) {
    if (offered < 0) return;
    var q = offered;
    offered = -1;
    if (mode != 1 || available() != q) { cm.dispose(); return; }
    if (q == 9955) cm.completeClientNpcQuest(q);
    else cm.startClientNpcQuest(q);
}
