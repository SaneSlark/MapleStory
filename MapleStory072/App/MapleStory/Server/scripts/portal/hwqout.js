// CMS072 compatibility exit. The client names the script but has no target ID.
function enter(pi) {
    if (pi.getMapId() != 229030300) return false;
    pi.warp(229000000, 0);
    return pi.getMapId() == 229000000;
}
