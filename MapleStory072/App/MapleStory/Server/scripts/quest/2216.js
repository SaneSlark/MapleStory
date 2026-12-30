// CMS072 information quest. Quest 2220 requires all four reports.
var shown=false,closed=false;
function start(mode,type,selection){
    if(closed)return;
    if(mode!=1 || qm.getQuest()!=2216 || qm.getNpc()!=9000008 || qm.getMapId()!=103000000 ||
       qm.getQuestStatus(2216)!=0 || qm.getQuestStatus(2214)!=2 || !qm.haveItem(4031894)){
        closed=true;qm.dispose();return;
    }
    if(!shown){shown=true;qm.sendNext("据#p9000008#说，#o6220000#虽然和#o3110100#很像，但是个头要大得多，甚至好像会使用魔法……不过这个家伙，普通话不是说得蛮好的嘛？");return;}
    closed=true;
    try{
        qm.startQuestInScript(2216);
        if(qm.getQuestStatus(2216)==1)qm.completeQuest(2216);
    }finally{qm.dispose();}
}
