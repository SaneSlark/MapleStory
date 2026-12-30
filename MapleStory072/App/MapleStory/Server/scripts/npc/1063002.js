function start(){
    if(cm.getMapId()==105040316 && cm.getPlayer().getSavedLocation(Packages.server.maps.SavedLocationType.ELLINIA_JUMP)==105040316){
        cm.dispose();cm.openNpc(1063002,"1061006");return;
    }
    cm.dispose();
    cm.openNpc(1063002,"jump_course_reward");
}
