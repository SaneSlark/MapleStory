// CMS072 compatibility exit. The client names the script but has no target ID.
function enter(pi) {
    if (pi.getMapId() != 970010000) return false;
    pi.warp(100000000, 0);
    return pi.getMapId() == 100000000;
}