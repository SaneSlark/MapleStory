// CMS072 start00: open the local attendant, never auto-warp.
function enter(pi) {
    var map=pi.getMapId();
    if(map!=229030200 && map!=229030600 && map!=229030900)return false;
    var p=pi.getPlayer();
    if(String(pi.getPortal().getName())!="start00" || p.hasBlockedInventory() || p.getEventInstance()!=null)return false;
    pi.openNpc(2120002);
    return p.getConversation()>0;
}
