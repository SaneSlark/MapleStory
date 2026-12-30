// Store the next destination until transfer succeeds, then the active course endpoint.
var course=Packages.server.maps.SavedLocationType.ELLINIA_JUMP;
// These bushes also finish stages of the custom jump course.
var origin=101000101, quest=2050, herb=4031020, nextMap=103000903;
var pending=false, jump=false;
function start(){
    if(cm.getMapId()!=origin){cm.dispose();return;}
    var state=cm.getPlayer().getSavedLocation(course);
    jump=state==origin || state==nextMap;
    if(jump)cm.sendNext("恭喜你完成第3关！领取#v5220010#后进入下一关。");
    else if(cm.getQuestStatus(quest)==1)cm.sendYesNo("要采集#t"+herb+"#并返回#m101000000#吗？");
    else {cm.sendOk("这是一丛生长在忍苦树林里的草药。");cm.dispose();return;}
    pending=true;
}
function action(mode,type,selection){
    if(!pending || mode!=1 || cm.getMapId()!=origin){pending=false;cm.dispose();return;}
    pending=false;
    var player=cm.getPlayer();
    var state=player.getSavedLocation(course);
    if(jump && state==nextMap){
        cm.warp(nextMap,0);
        if(cm.getMapId()==nextMap)player.clearSavedLocation(course);
        cm.dispose();return;
    }
    if(jump!=(state==origin)){cm.dispose();return;}
    if(!jump && cm.getQuestStatus(quest)!=1){cm.dispose();return;}
    var item=jump?5220010:herb, count=jump?1:1;
    if(jump || !cm.haveItem(item)){
        if(!cm.canHold(item,count)){cm.sendOk("请先在背包中留出空间。");cm.dispose();return;}
        var before=player.getItemQuantity(item,false);
        cm.gainItem(item,count);
        if(player.getItemQuantity(item,false)!=before+count){cm.sendOk("未能领取，请检查背包。");cm.dispose();return;}
    }
    if(jump){
        player.saveLocation(course,nextMap);
        cm.showEffect(true,"quest/party/clear");
        cm.playSound(true,"Party1/Clear");
        cm.serverNotice("「勇士公告」 勇士  "+player.getName()+" 凭着永不言弃的信念,终于征服了第3关！！！ ");
    }
    cm.warp(jump?nextMap:101000000,0);
    if(jump && cm.getMapId()==nextMap)player.clearSavedLocation(course);
    cm.dispose();
}
