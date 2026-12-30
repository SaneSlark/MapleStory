function enter(pi) {
    if (pi.getMapId() != 970030000) return false;
    var target = pi.getMap(910000000);
    if (target == null || target.getPortal(0) == null) return false;
    pi.playPortalSE();
    pi.warp(910000000, 0);
    return pi.getMapId() == 910000000;
}
