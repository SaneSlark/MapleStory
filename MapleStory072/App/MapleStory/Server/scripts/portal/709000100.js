function enter(pi) {
    if (pi.getMapId() != 709000100) return false;
    var target = pi.getMap(701000000);
    if (target == null || target.getPortal(0) == null) return false;
    pi.playPortalSE();
    pi.warp(701000000, 0);
    return pi.getMapId() == 701000000;
}
