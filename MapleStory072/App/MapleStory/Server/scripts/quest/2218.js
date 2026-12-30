// CMS072 information quest. Quest 2220 requires all four reports.
var shown=false,closed=false;
function start(mode,type,selection){
    if(closed)return;
    if(mode!=1 || qm.getQuest()!=2218 || qm.getNpc()!=1052103 || qm.getMapId()!=103000000 ||
       qm.getQuestStatus(2218)!=0 || qm.getQuestStatus(2214)!=2 || !qm.haveItem(4031894)){
        closed=true;qm.dispose();return;
    }
    if(!shown){shown=true;qm.sendNext("据#p1052103#说，#m103000000#村的魔法师#b#p9020000##k最近看上去非常不安……不知是不是和阴谋有什么关系？");return;}
    closed=true;
    try{
        qm.startQuestInScript(2218);
        if(qm.getQuestStatus(2218)==1)qm.completeQuest(2218);
    }finally{qm.dispose();}
}
