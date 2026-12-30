// CMS072 information quest. Quest 2220 requires all four reports.
var shown=false,closed=false;
function start(mode,type,selection){
    if(closed)return;
    if(mode!=1 || qm.getQuest()!=2219 || qm.getNpc()!=1052006 || qm.getMapId()!=103000100 ||
       qm.getQuestStatus(2219)!=0 || qm.getQuestStatus(2214)!=2 || !qm.haveItem(4031894)){
        closed=true;qm.dispose();return;
    }
    if(!shown){shown=true;qm.sendNext("#p1052006#唠唠叨叨地说了一堆关于#o9300003#的奇怪的话。他说#o9300003#不是一开始就那么大的，它们是因为#b成长的魔法药#k而变大了的#o210100#……");return;}
    closed=true;
    try{
        qm.startQuestInScript(2219);
        if(qm.getQuestStatus(2219)==1)qm.completeQuest(2219);
    }finally{qm.dispose();}
}
