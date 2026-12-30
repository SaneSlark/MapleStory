// CMS072 3309: enter the dark research room until the file has been collected.
function enter(pi) {
    if (pi.getMapId() != 261020600) return false;
    var target = pi.isQuestActive(3309) && !pi.haveItem(4031708) ? 926120000 : 261020700;
    pi.warp(target, 0);
    if (pi.getMapId() != target) return false;
    pi.playPortalSE();
    return true;
}
