// CMS072 compatibility exit for NLC_Taxi.
function destination(){return 100000000;}
var pending=-1, closed=false;
function valid(){
    return cm.getNpc()==9310054 && cm.getMapId()==682000000 && cm.getPlayer().getEventInstance()==null;
}
function start(){
    if(closed || pending!=-1)return;
    if(!valid()){closed=true;cm.dispose();return;}
    pending=destination();
    cm.sendYesNo("要搭车离开这里，前往#b#m"+pending+"##k吗？");
}
function action(mode,type,selection){
    if(closed)return;
    closed=true;
    try{
        if(mode!=1 || !valid() || pending!=destination())return;
        var target=cm.getMap(pending);
        if(target==null)return;
        if(target.getPortal(0)!=null)cm.warp(pending,0);
    }finally{cm.dispose();}
}
