function enter(pi) {
    if (pi.getMapId()!=211040700) return false;
    var first=pi.getQuestStatus(6242), second=pi.getQuestStatus(6243);
    if (first!=1 && second!=1 && !(first==2 && second==0)) {
        pi.playerMessage("无法进入封印之地。");
        return false;
    }
    if (pi.haveItem(4001114)) {
        pi.playerMessage("你已持有任务所需的蛋，无需再次进入。");
        return false;
    }

    if (pi.getPlayerCount(921100210)>0) {
        pi.playerMessage("已有其他玩家正在进行任务，暂时无法进入。");
        return false;
    }
    pi.playPortalSE();
    pi.warp(921100210,0);
    return true;
}
