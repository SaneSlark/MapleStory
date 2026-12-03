function enter(pi) {
    if (pi.getMapId()!=221000300) return false;
    if (!pi.haveItem(4031890,1)) {
        pi.playerMessage(6,"你需要传送卡才能使用这个传送门。");
        return false;
    }
    pi.playPortalSE();
    pi.warp(120000101,"earth01");
    return true;
}
