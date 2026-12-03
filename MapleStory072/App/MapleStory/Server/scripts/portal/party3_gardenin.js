function enter(pi) {
    if (pi.getMapId()!=920010800) return false;
    var event=pi.getEventInstance();
    if (event==null || String(event.getName()).indexOf("OrbisPQ")!=0
        || String(event.getProperty("phase"))!="garden" || !pi.isLeader() || !pi.haveItem(4001055,1)) return false;

    var hall=event.getMapInstance(1), landing=hall==null?null:hall.getPortal(0);
    if (landing==null || hall.getId()!=920010100) return false;

    var members=event.getPlayers();
    for (var i=0;i<members.size();i++) {
        var member=members.get(i);
        if (member.getEventInstance()==event) member.changeMap(hall,landing);
    }
    return true;
}
