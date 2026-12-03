function enter(pi) {
    var source=pi.getMapId();
    if (source!=920010900) return false;
    var player=pi.getPlayer(), instance=player.getEventInstance();
    if (instance==null || String(instance.getName()).indexOf("OrbisPQ")!=0) return false;
    var room=instance.getMapInstance(17);
    var landing=room==null || room.getId()!=920010920?null:room.getPortal(0);
    if (landing==null) return false;
    player.changeMap(room,landing);
    return true;
}
