// The quest is completed by 2101000. This trigger only opens the cave door.
function enter(pi) {
    if (pi.getMapId()!=260010401 || pi.getPlayer().hasBlockedInventory()) return false;
    pi.openNpc(2103008);
    return pi.getPlayer().getConversation()>0;
}
