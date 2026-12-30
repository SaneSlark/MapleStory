var origin=-1;
function start(){
    origin=cm.getMapId();
    if(origin<105040310 || origin>105040316){origin=-1;cm.dispose();return;}
    cm.sendYesNo("要放弃这次挑战，返回林中之城吗？");
}
function action(mode,type,selection){
    var leave=mode==1 && cm.getMapId()==origin;
    origin=-1;
    if(leave){
        cm.warp(105040300,0);
        if(cm.getMapId()==105040300)cm.getPlayer().clearSavedLocation(Packages.server.maps.SavedLocationType.ELLINIA_JUMP);
    }
    cm.dispose();
}
