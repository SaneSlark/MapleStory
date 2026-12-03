// CMS072 portal binding; the shared beans room exits through the Ludibrium lobby.
function enter(pi) {
    if (pi.getMapId() != 801000300 || pi.getPlayer().getEventInstance() != null) return false;
    pi.warp(809030000, 0);
    return true;
}
