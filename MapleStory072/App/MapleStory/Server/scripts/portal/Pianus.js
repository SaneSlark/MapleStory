function enter(pi) {
    if (pi.getMapId() != 230040410) return false;
    pi.playPortalSE();
    pi.warp(230040420, 0);
    return true;
}