function enter(pi) {
    if (pi.getMapId()!=211042200) return false;
    var first=pi.getQuestStatus(6240), second=pi.getQuestStatus(6241);
    if (first!=1 && second!=1 && !(first==2 && second==0)) {
        pi.playerMessage("无法进入封印之地。");
        return false;
    }
    if (pi.haveItem(4001113)) {
        pi.playerMessage("你已持有任务所需的蛋，无需再次进入。");
        return false;
    }

    if (pi.getPlayerCount(921100200)>0) {
        pi.playerMessage("已有其他玩家正在进行任务，暂时无法进入。");
        return false;
    }
    pi.playPortalSE();
    pi.warp(921100200,0);
    return true;
}
