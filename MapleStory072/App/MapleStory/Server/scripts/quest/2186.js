var waiting=false, closed=false;

function end(mode,type,selection){
    if(closed)return;
    var quest=Packages.server.quest.MapleQuest.getInstance(2186);
    if(mode!=1 || qm.getMapId()!=120000000 || qm.getNpc()!=1094001 ||
       !quest.canComplete(qm.getPlayer(),qm.getNpc())){
        closed=true;qm.dispose();return;
    }
    if(!waiting){
        waiting=true;
        qm.sendYesNo("找到#t4031853#了吗？让我看看。");
        return;
    }
    closed=true;
    qm.completeQuestInScript(2186);
}
