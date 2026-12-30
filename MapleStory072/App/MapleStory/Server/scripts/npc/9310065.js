// CMS072 compatibility exit. No event entry or rewards.
var origin=-1, closed=false;
function valid(){
    if(cm.getNpc()!=9310065 || cm.getMapId()!=origin)return false;
    var map=cm.getMap();
    return map.containsNPC(9310065) && map.getReturnMapId()==709000100 && (origin==709000200 || origin==709000300 || origin==709000400) && cm.getPlayer().getEventInstance()==null;
}
function destination(){return 709000100;}
function start(){
    if(closed || origin!=-1)return;
    origin=cm.getMapId();
    if(!valid()){closed=true;cm.dispose();return;}
    cm.sendYesNo("要离开这里，前往#b#m"+destination()+"##k吗？");
}
function action(mode,type,selection){
    if(closed)return;
    closed=true;
    try{
        if(mode!=1 || origin==-1 || !valid())return;
        var id=destination(),target=cm.getMap(id);
        if(target!=null && target.getPortal(0)!=null)cm.warp(id,0);
    }finally{cm.dispose();}
}
