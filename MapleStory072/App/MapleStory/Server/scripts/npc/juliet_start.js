function start(){
    var npc=cm.getNpc();
    var town=npc==2112003 && cm.getMapId()==261000021 && cm.getEventInstance()==null;
    cm.openNpc(npc,town ? "2112003" : "pq072_rnj_npc");
}
function action(mode,type,selection){cm.dispose();}
