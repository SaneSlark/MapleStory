// CMS072 compatibility exit. No event entry or rewards.
var origin=-1, closed=false;
function valid(){
    if(cm.getNpc()!=9000038 || cm.getMapId()!=origin)return false;
    var map=cm.getMap();
    return map.containsNPC(9000038) && map.getReturnMapId()==970030000 && (origin==970030000 || origin==970030006 || origin==970030007 || origin==970030008 || origin==970030009 || origin==970030010) && cm.getPlayer().getEventInstance()==null;
}
function destination(){return origin==970030000 ? 910000000 : 970030000;}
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
