function enter(pi){
    if (pi.getMapId()!=920010700) return false;
    var eim=pi.getEventInstance();
    if (eim==null || String(eim.getName()).indexOf("OrbisPQ")!=0 || String(eim.getProperty("phase"))!="rooms") return false;
    var name=String(pi.getPortal().getName()),row=parseInt(name.substring(2,4),10);
    if(!/^rp(?:0[1-9]|1[0-6])[1-4]$/.test(name))return false;
    var map=eim.getMapInstance(11);
    if (map==null || map.getId()!=920010700) return false;
    var choice=String(eim.getEventManager().getProperty("stage6_"+name.substring(2,5)));
    if (choice!="0" && choice!="1") return false;
    var right=choice=="1";
    var destination;
    if(right){var linked=map.getPortal("np"+((row-1<10?"0":"")+(row-1)));if(linked==null)return false;destination=map.getPortal(linked.getTarget());}
    else destination=map.getPortal(row<=4?"r6fail":row<=8?"pt00":row<=12?"pt01":"pt02");
    if(destination==null)return false;pi.getPlayer().changeMap(map,destination);return true;
}
