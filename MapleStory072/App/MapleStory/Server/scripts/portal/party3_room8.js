function enter(pi) {
    var source=pi.getMapId();
    if (source!=920010100) return false;
    var player=pi.getPlayer(), instance=player.getEventInstance();
    if (instance==null || String(instance.getName()).indexOf("OrbisPQ")!=0) return false;
    if (player.getParty()==null || !pi.isLeader()) {
        pi.playerMessage(5,"请让队长进入此传送门。");
        return false;
    }
    var room=instance.getMapInstance(23), landing=room==null?null:room.getPortal(0);
    if (landing==null) return false;

    pi.playPortalSE();
    var members=instance.getPlayers();
    for (var i=0;i<members.size();i++) {
        var member=members.get(i);
        if (member.getEventInstance()==instance) member.changeMap(room,landing);
    }
    return true;
}
