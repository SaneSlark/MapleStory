var quest=0, asked=false;
function activeQuest(){
    if(cm.getLevel()>=25 && cm.getQuestStatus(2050)==1)return 2050;
    if(cm.getLevel()>=50 && cm.getQuestStatus(2051)==1)return 2051;
    return 0;
}
function start(){
    if(cm.getMapId()!=101000000){cm.dispose();return;}
    quest=activeQuest();
    if(!quest){cm.sendOk("接受萨比特拉玛的采药委托后，再来找我进入忍苦树林吧。");cm.dispose();return;}
    var item=quest==2050?4031020:4031032;
    if(cm.haveItem(item)){cm.sendOk("你已采到#t"+item+"#，快拿去交给#p1061005#吧。");cm.dispose();return;}
    asked=true;
    cm.sendYesNo("要花费#b5,000金币#k进入忍苦树林采集#t"+item+"#吗？");
}
function action(mode,type,selection){
    if(!asked || mode!=1 || cm.getMapId()!=101000000 || quest!=activeQuest()){cm.dispose();asked=false;return;}
    asked=false;
    if(cm.haveItem(quest==2050?4031020:4031032)){cm.dispose();return;}
    if(cm.getMeso()<5000){cm.sendOk("入场需要5,000金币。");cm.dispose();return;}
    var destination=quest==2050?101000100:101000102;
    cm.warp(destination,0);
    if(cm.getMapId()==destination){
        cm.getPlayer().clearSavedLocation(Packages.server.maps.SavedLocationType.ELLINIA_JUMP);
        cm.gainMeso(-5000);
    }
    cm.dispose();
}
