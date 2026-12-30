// Keep the existing fourth advancement flow for other jobs.
var asked = false;
function eligible() {
    return cm.getNpc() == 2081100 && cm.getMapId() == 240010501 && cm.getJob() == 122 &&
        Packages.server.quest.MapleQuest.getInstance(6280).canStart(cm.getPlayer(), cm.getNpc());
}
function start() {
    if (eligible()) {
        asked = true;
        cm.sendYesNo("你愿意寻找神圣的力量吗？去找#p2060101#打听圣杯的下落，再从生命洞穴的泉里取水，交给#p2030005#。");
    } else if (cm.getJob() == 122 && cm.getQuestStatus(6280) == 1) {
        cm.sendOk("用#t4031454#在生命洞穴取水，把#t4031455#交给#p2030005#。");
        cm.dispose();
    } else {
        cm.openNpc(cm.getNpc(), "fourthAdvancement");
    }
}
function action(mode, type, selection) {
    if (!asked) return;
    asked = false;
    if (mode == 1 && eligible()) cm.startClientNpcQuest(6280);
    else cm.dispose();
}
