// CMS072 compatibility exit for gameLogout.
var doors={100000000:"Innst00",103000000:"Innst00",200000000:"inn03",
           220000000:"inn04",240000000:"inn05",250000000:"inn06"};
var slot=Packages.server.maps.SavedLocationType.SLEEP;
function destination(){
    var saved=cm.getPlayer().getSavedLocation(slot);
    return doors[saved] ? saved : 102000000;
}
var pending=-1, closed=false;
function valid(){
    return cm.getNpc()==9330083 && cm.getMapId()==749030000 && cm.getPlayer().getEventInstance()==null;
}
function start(){
    if(closed || pending!=-1)return;
    if(!valid()){closed=true;cm.dispose();return;}
    pending=destination();
    cm.sendYesNo("ÒªÀë¿ªÂÃ¹Ý£¬·µ»Ø#b#m"+pending+"##kÂð£¿");
}
function action(mode,type,selection){
    if(closed)return;
    closed=true;
    try{
        if(mode!=1 || !valid() || pending!=destination())return;
        var target=cm.getMap(pending);
        if(target==null)return;
        var door=doors[pending] ? target.getPortal(doors[pending]) : null;
        if(door==null)door=target.getPortal(0);
        if(door==null)return;
        cm.getPlayer().changeMap(target,door);
        if(cm.getMapId()==pending)cm.clearSavedLocation("SLEEP");
    }finally{cm.dispose();}
}
