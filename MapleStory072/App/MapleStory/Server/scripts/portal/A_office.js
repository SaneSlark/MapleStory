// CMS072 compatibility exit. The client names the script but has no target ID.
function enter(pi) {
    if (pi.getMapId() != 970030020) return false;
    pi.warp(970030000, 0);
    return pi.getMapId() == 970030000;
}
