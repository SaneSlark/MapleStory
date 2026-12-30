// CMS072 information quest. Quest 2220 requires all four reports.
var shown=false,closed=false;
function start(mode,type,selection){
    if(closed)return;
    if(mode!=1 || qm.getQuest()!=2217 || qm.getNpc()!=1052102 || qm.getMapId()!=103000000 ||
       qm.getQuestStatus(2217)!=0 || qm.getQuestStatus(2214)!=2 || !qm.haveItem(4031894)){
        closed=true;qm.dispose();return;
    }
    if(!shown){shown=true;qm.sendNext("据#p1052102#说，#m103000000#的下水口好像从不久之前开始发出奇怪的气味。");return;}
    closed=true;
    try{
        qm.startQuestInScript(2217);
        if(qm.getQuestStatus(2217)==1)qm.completeQuest(2217);
    }finally{qm.dispose();}
}
