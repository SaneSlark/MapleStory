function enter(pi) {
    if (pi.getMapId()!=926100400) return false;
    var player=pi.getPlayer(), event=player.getEventInstance();
    if (event==null) return false;
    var manager=event.getEventManager();
    if (String(manager.getName())!="Romeo") return false;
    return manager.getIv().invokeFunction("portalById",event,player,pi.getPortal());
}
