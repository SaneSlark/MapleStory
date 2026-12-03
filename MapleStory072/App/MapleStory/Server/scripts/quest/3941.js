var silkClosed = false, confirmed = false;
function dressedForSilk() {
    return qm.getNpc() == 2101013 && qm.getMapId() == 260010600 && qm.getQuest() == 3941
        && qm.getQuestStatus(3940) == 1 && !qm.haveItem(4031571)
        && qm.getPlayer().getBuffSource(Packages.client.MapleBuffStat.MORPH) == 2210005;
}
function start(mode, type, selection) {
    silkDialog(mode, false);
}
function end(mode, type, selection) {
    silkDialog(mode, true);
}
function silkDialog(mode, handingOver) {
    if (silkClosed) return;
    if (mode != 1 || !dressedForSilk()) {
        silkClosed = true;
        if (mode == 1) qm.sendOk("请先使用提干的变身药，再来领取丝绸。");
        qm.dispose();
        return;
    }
    if (!confirmed) {
        confirmed = true;
        qm.sendNext(handingOver ? "来，这里。请小心。这个丝绸是很难弄到的。如果有一些刮伤的话，王妃肯定会把#p2101004#先生关进监狱的。" : "作为沙子图团员，正在执行第一个任务…… 任务是抢夺王妃订的丝绸！以#p2101004#的模样去#b#m260010600##k，与王妃做丝绸生意的 #b#p2101013##k那儿拿到丝绸。");
        return;
    }
    silkClosed = true;
    if (handingOver) {
        if (qm.getQuestStatus(3941) == 1 && qm.canHold(4031571, 1)) qm.completeQuestInScript(3941);
        else {
            qm.sendOk("请确认任务正在进行，并为丝绸留出背包空间。");
            qm.dispose();
        }
    } else {
        qm.startQuestInScript(3941);
        qm.dispose();
    }
}
