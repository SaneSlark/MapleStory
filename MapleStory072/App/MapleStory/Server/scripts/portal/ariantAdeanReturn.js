function enter(pi) {
    if (pi.getMapId() != 926000000) return false;
    // Use the existing residential spawn closest to Adean.
    pi.warp(260000200, 1);
    return true;
}
