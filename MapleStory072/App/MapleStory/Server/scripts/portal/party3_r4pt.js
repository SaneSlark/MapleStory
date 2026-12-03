// Two native three-choice rows; keep the existing one-in-three path model.
function enter(pi){
    if (pi.getMapId()!=920010600) return false;
    var eim=pi.getEventInstance();
    if (eim==null || String(eim.getName()).indexOf("OrbisPQ")!=0 || String(eim.getProperty("phase"))!="rooms") return false;
    var name=String(pi.getPortal().getName()),row=parseInt(name.substring(4,5)),col=parseInt(name.substring(5,6));
    if(!/^r4rp[12][1-3]$/.test(name))return false;
    var map=eim.getMapInstance(6);
    if (map==null || map.getId()!=920010600) return false;
    var correct=parseInt(eim.getEventManager().getProperty("loungeRow"+row),10);
    if (!(correct>=1 && correct<=3)) return false;
    var right=col==correct;
    var destination=map.getPortal(right?(row==1?"r4rp21":"success"):"fail");
    if(destination==null)return false;pi.getPlayer().changeMap(map,destination);return true;
}
