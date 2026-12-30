// CMS072 sb_roomout: return from a waiting room to its dock.
var origin=-1, closed=false;
function valid(){
    var id=cm.getMapId();
    return cm.getNpc()==9310064 && id>=709000103 && id<=709000603 &&
        (id-709000103)%100==0 && cm.getPlayer().getEventInstance()==null;
}
function start(){
    if(closed || origin!=-1)return;
    if(!valid()){closed=true;cm.dispose();return;}
    origin=cm.getMapId();
    cm.sendYesNo("ÒªÀë¿ªºò´¬ÊÒ£¬·µ»Ø#b#m709000100##kÂğ£¿");
}
function action(mode,type,selection){
    if(closed)return;
    closed=true;
    try{
        if(mode==1 && origin==cm.getMapId() && valid())cm.warp(709000100,0);
    }finally{cm.dispose();}
}
