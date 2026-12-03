function enter(pi) {
    if (pi.getMapId()!=220010001 || pi.getJob()!=412) return false;

    var first=pi.getQuestStatus(6230), second=pi.getQuestStatus(6231);
    if ((first==0 && pi.haveItem(4001110,1)) || first==1 || (first==2 && second==0)) {
        pi.playPortalSE();
        pi.warp(922020200,0);
        return true;
    }
    pi.playerMessage(5,"请先确认忍者伏击任务进度，并带上任务所需道具。");
    return false;
}
