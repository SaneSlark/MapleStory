function enter(pi) {
    var source=pi.getMapId();
    if ([920010910,920010920,920010930].indexOf(source)<0) return false;
    var player=pi.getPlayer(), instance=player.getEventInstance();
    if (instance==null || String(instance.getName()).indexOf("OrbisPQ")!=0) return false;
    var room=instance.getMapInstance({"920010910": 16, "920010920": 19, "920010930": 22}[source]);
    var landing=room==null || room.getId()!=source+2?null:room.getPortal(0);
    if (landing==null) return false;
    player.changeMap(room,landing);
    return true;
}
