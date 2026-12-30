function enter(pi) {
    var map=pi.getMapId();
    if (map!=926100700 && map!=926110700) return false;
    pi.playPortalSE(); pi.warp(map == 926110700 ? 261000021 : 261000011, 0);
    return true;
}
