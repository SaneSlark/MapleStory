function enter(pi) {
    if (pi.getMapId()!=120000101) return false;
    if (!pi.haveItem(4031890,1)) {
        pi.playerMessage(6,"你需要传送卡才能使用这个传送门。");
        return false;
    }
    pi.playPortalSE();
    pi.warp(221000300,"earth00");
    return true;
}
