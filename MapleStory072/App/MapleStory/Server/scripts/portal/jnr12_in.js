function enter(pi) {
    if (pi.getMapId()!=926110400) return false;
    var player=pi.getPlayer(), event=player.getEventInstance();
    if (event==null) return false;
    var manager=event.getEventManager();
    if (String(manager.getName())!="Juliet") return false;
    return manager.getIv().invokeFunction("portalById",event,player,pi.getPortal());
}
