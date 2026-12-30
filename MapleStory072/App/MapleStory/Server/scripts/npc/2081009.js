var asked=false;
function start(){
    if(cm.getMapId()!=240010400){cm.dispose();return;}
    if(cm.getQuestStatus(6180)!=1){
        cm.sendOk("只有正在进行盾牌技能任务的冒险家才能进入修炼场。");
        cm.dispose();return;
    }
    asked=true;
    cm.sendYesNo("要前往修炼场吗？到达后请找#p2081010#领取并装备#t1092041#，再去消灭200只#o9300096#。");
}
function action(mode,type,selection){
    var enter=asked && mode==1 && cm.getMapId()==240010400 && cm.getQuestStatus(6180)==1;
    asked=false;
    if(enter)cm.warp(924000000,0);
    cm.dispose();
}
