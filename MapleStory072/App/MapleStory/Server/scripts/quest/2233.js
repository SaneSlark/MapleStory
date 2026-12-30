// CMS072 QuestInfo objectives. Use Academy reputation, not character fame.
var origin=-1,closed=false;
function finish(msg){closed=true;if(msg)qm.sendOk(msg);qm.dispose();}
function end(mode,type,selection){
    if(closed)return;
    var map=qm.getMapId(),p=qm.getPlayer();
    if(mode!=1 || qm.getQuest()!=2233 || qm.getNpc()!=1002103 || qm.getQuestStatus(2233)!=1 ||
       (map!=104000000 && map!=200000200) || (origin!=-1 && origin!=map))return finish();
    if(!(p.getTotalRep()>=1000))return finish("这次#b阿尔院长#k出的题目是#r名声达到1,000#k！是个不简单的目标。阿尔院长说如果没有领导才能，以及对同学关怀备至的话，是绝对无法达到这个成绩的。阿尔院长给我的提示是尽可能帮助同学获得经验值和升级。经验值……升级……该怎么帮助同学呢？\r\n\r\n#r名声达到1,000#k\r\n(打开冒险学院窗口，可以查看名声度)");
    if(origin==-1){origin=map;qm.sendNext("名声终于达到了1,000！……应该谢谢努力学习的同学。");return;}
    closed=true;
    try{qm.completeQuest(2233);}finally{qm.dispose();}
}
