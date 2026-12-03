function enter(pi) {
    if (!pi.isQuestActive(3367)) {
        return false;
    }
    pi.warp(926130102, 0);
    pi.playPortalSE();
    return true;
}