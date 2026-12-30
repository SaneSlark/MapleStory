function start(){
    var npc=cm.getNpc();
    var town=npc==2112004 && cm.getMapId()==261000011 && cm.getEventInstance()==null;
    cm.openNpc(npc,town ? "2112004" : "pq072_rnj_npc");
}
function action(mode,type,selection){cm.dispose();}
