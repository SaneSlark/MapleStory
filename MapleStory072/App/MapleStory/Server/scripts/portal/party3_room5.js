function enter(pi) {
    if (pi.getMapId()!=920010100) return false;
    var player=pi.getPlayer(), instance=player.getEventInstance();
    if (instance==null || String(instance.getName()).indexOf("OrbisPQ")!=0) {
        pi.playerMessage(5, "\u8bf7\u5148\u901a\u8fc7\u6d3b\u52a8\u5165\u53e3\u8fdb\u5165\u5929\u7a7a\u4e4b\u57ce\u7ec4\u961f\u4efb\u52a1\u3002");
        return false;
    }

    var room=instance.getMapInstance(6);
    var landing=room==null || room.getId()!=920010600?null:room.getPortal(17);
    if (landing==null) return false;
    pi.playPortalSE();
    player.changeMap(room,landing);
    return true;
}
