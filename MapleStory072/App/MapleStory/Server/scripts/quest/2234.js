// CMS072 QuestInfo objectives. Use Academy reputation, not character fame.
var origin=-1,closed=false;
function finish(msg){closed=true;if(msg)qm.sendOk(msg);qm.dispose();}
function end(mode,type,selection){
    if(closed)return;
    var map=qm.getMapId(),p=qm.getPlayer();
    if(mode!=1 || qm.getQuest()!=2234 || qm.getNpc()!=1002103 || qm.getQuestStatus(2234)!=1 ||
       (map!=104000000 && map!=200000200) || (origin!=-1 && origin!=map))return finish();
    if(!(p.getTotalRep()>=2000 && p.getCurrentRep()<=500))return finish("这次的题目是#r体验名人冒险家的特权#k！#b阿尔院长#k让我使用特权，#r将现有的名声度消费到500#k。为了确认是否积累了足够的名声，让我把名声度提高到2,000。达成目标之后，再回去见见阿尔院长。\r\n\r\n#r总名声度2,000以上\r\n当前名声度500以下#k\r\n(打开冒险学院窗口，可以查看名声度)");
    if(origin==-1){origin=map;qm.sendNext("阿尔院长说我出色地完成了所有的问题，具有了成为出色的老师的资格。他又多次强调，带领以同学为代表的冒险学院成员们是最重要的事情。以后如果有关于冒险学院的问题的话，就再去问他吧。好了……让我也来建立一个不输给别人的冒险学院吧！");return;}
    closed=true;
    try{qm.completeQuest(2234);}finally{qm.dispose();}
}
