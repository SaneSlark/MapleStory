// Custom jump course. Each row is [stage, finish map, next map, ticket count].
var routes={
    1052008:[1,103000902,105040310,1],
    1052009:[4,103000905,105040312,2],
    1052010:[7,103000909,105040314,3],
    1063002:[8,105040316,109040000,3],
    9000002:[9,109050000,280020000,3]
};
var course=Packages.server.maps.SavedLocationType.ELLINIA_JUMP;
var route=null, pending=false, choice=false, returning=false;
var lostProperty={1052008:[2055,4031039],1052009:[2056,4031040],1052010:[2057,4031041]};
var lost=null;
function returnProperty(player){
    if(!returning){
        if(cm.getQuestStatus(lost[0])!=1 || cm.haveItem(lost[1])){cm.dispose();return;}
        if(!cm.canHold(lost[1],1)){cm.sendOk("请先在其他栏留出空间。");cm.dispose();return;}
        cm.gainItem(lost[1],1);
        if(!cm.haveItem(lost[1])){cm.sendOk("未能取出失物，请稍后重试。");cm.dispose();return;}
        player.saveLocation(course,103000000);
    }
    cm.warp(103000000,0);
    if(cm.getMapId()==103000000)player.clearSavedLocation(course);
    cm.dispose();
}
function start(){
    route=routes[cm.getNpc()];
    if(!route || cm.getMapId()!=route[1]){cm.dispose();return;}
    pending=true;
    lost=lostProperty[cm.getNpc()];
    var state=cm.getPlayer().getSavedLocation(course);
    returning=lost && state==103000000;
    if(returning){cm.sendNext("已取出失物，继续返回废弃都市。");return;}
    choice=lost && state!=route[2] && cm.getQuestStatus(lost[0])==1 && !cm.haveItem(lost[1]);
    if(choice){
        cm.sendSimple("请选择一条路线。\r\n#L0#取回#t"+lost[1]+"#，返回废弃都市交任务#l\r\n#L1#领取"+route[3]+"张#t5220010#，继续跳跳挑战#l");
        return;
    }
    if(cm.getPlayer().getSavedLocation(course)==route[2]){
        cm.sendNext("奖励已领取，继续前往第"+(route[0]+1)+"关。");
    }else{
        cm.sendNext("恭喜你完成第"+route[0]+"关！领取#v5220010# × "+route[3]+" 后进入第"+(route[0]+1)+"关。");
    }
}
function action(mode,type,selection){
    if(!pending || mode!=1 || cm.getMapId()!=route[1]){pending=false;cm.dispose();return;}
    pending=false;
    var player=cm.getPlayer(), destination=route[2], count=route[3];
    if(returning){
        if(player.getSavedLocation(course)!=103000000){cm.dispose();return;}
        returnProperty(player);return;
    }
    if(choice){
        if(player.getSavedLocation(course)==destination || player.getSavedLocation(course)==103000000){cm.dispose();return;}
        if(selection==0){returnProperty(player);return;}
        if(selection!=1){cm.dispose();return;}
    }
    if(player.getSavedLocation(course)!=destination){
        if(!cm.canHold(5220010,count)){cm.sendOk("请先在现金栏留出空间。");cm.dispose();return;}
        var before=player.getItemQuantity(5220010,false);
        cm.gainItem(5220010,count);
        if(player.getItemQuantity(5220010,false)!=before+count){
            cm.sendOk("奖励未能发放，请稍后重试。");cm.dispose();return;
        }
        player.saveLocation(course,destination);
        cm.showEffect(true,"quest/party/clear");
        cm.playSound(true,"Party1/Clear");
        cm.serverNotice("「勇士公告」 勇士  "+player.getName()+" 凭着永不言弃的信念,终于征服了第"+route[0]+"关！！！ ");
    }
    cm.warp(destination,0);
    if(cm.getMapId()==destination){
        if(route[0]==9){
            // Replace any stale Zakum attempt only after entering the shared map.
            var fields=String(player.getInfoQuest(7000)).split(";"), keep=[];
            for(var i=0;i<fields.length;i++){
                if(fields[i] && fields[i].indexOf("z072trip=")!=0)keep.push(fields[i]);
            }
            keep.push("z072trip=jump10");
            player.updateInfoQuest(7000,keep.join(";"));
        }
        player.clearSavedLocation(course);
    }
    cm.dispose();
}
