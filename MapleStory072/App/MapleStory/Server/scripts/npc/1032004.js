var origin=-1;
function start(){
    origin=cm.getMapId();
    if(origin<101000100 || origin>101000104){origin=-1;cm.dispose();return;}
    cm.sendYesNo("要离开忍苦树林，返回#m101000000#吗？");
}
function action(mode,type,selection){
    var leave=mode==1 && origin==cm.getMapId();
    origin=-1;
    if(leave){
        cm.warp(101000000,0);
        if(cm.getMapId()==101000000)cm.getPlayer().clearSavedLocation(Packages.server.maps.SavedLocationType.ELLINIA_JUMP);
    }
    cm.dispose();
}
