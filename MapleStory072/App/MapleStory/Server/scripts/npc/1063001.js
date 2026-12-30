// Store the next destination until transfer succeeds, then the active course endpoint.
var course=Packages.server.maps.SavedLocationType.ELLINIA_JUMP;
var pending=false;
function start(){
    if(cm.getMapId()==105040313 && cm.getPlayer().getSavedLocation(Packages.server.maps.SavedLocationType.ELLINIA_JUMP)==105040313){
        cm.dispose();cm.openNpc(1063001,"1061006");return;
    }
    if(cm.getMapId()!=105040313){cm.dispose();return;}
    pending=true;
    cm.sendNext("恭喜你完成第5关！领取#v5220010#后进入下一关。");
}
function action(mode,type,selection){
    if(!pending || mode!=1 || cm.getMapId()!=105040313){pending=false;cm.dispose();return;}
    pending=false;
    var player=cm.getPlayer();
    if(player.getSavedLocation(course)!=101000102){
        if(!cm.canHold(5220010,2)){cm.sendOk("请在现金栏留出空间。");cm.dispose();return;}
        var before=player.getItemQuantity(5220010,false);
        cm.gainItem(5220010,2);
        if(player.getItemQuantity(5220010,false)!=before+2){cm.sendOk("奖励未能发放，请稍后重试。");cm.dispose();return;}
        player.saveLocation(course,101000102);
        cm.showEffect(true,"quest/party/clear");
        cm.playSound(true,"Party1/Clear");
        cm.serverNotice("「勇士公告」 勇士  "+player.getName()+" 凭着永不言弃的信念,终于征服了第5关！！！ ");
    }
    cm.warp(101000102,0);
    if(cm.getMapId()==101000102)player.saveLocation(course,101000104);
    cm.dispose();
}
