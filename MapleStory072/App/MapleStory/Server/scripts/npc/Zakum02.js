// CMS072 native Lira binding. Historical reward: one breath, first-clear 10000 EXP.
// The custom course ends here. Its historical next map 800040500 is absent in CMS072.
var asked=false,done=false,trip="";
function currentTrip(){
    var match=/(?:^|;)z072trip=([^;]*)(?:;|$)/.exec(String(cm.getPlayer().getInfoQuest(7000)));
    return match ? match[1] : "";
}
function atFinish(){
    var p=cm.getPlayer();
    return cm.getMapId()==280020001 && p.isAlive() && p.getPosition().distanceSq(new java.awt.Point(6155,-278))<=40000;
}
function start(){
    trip=currentTrip();
    if(!atFinish() || !/^(1|2|jump10|jump10paid)$/.test(trip)){
        done=true;cm.sendOk("请从阿杜比斯处或跳跳第九关进入试炼，走完两段道路后到终点找我。");cm.dispose();return;
    }
    asked=true;
    if(trip=="jump10")cm.sendYesNo("恭喜你完成第十关！领取4张#t5220010#并返回阿杜比斯处吗？");
    else if(trip=="jump10paid")cm.sendYesNo("奖励已领取。现在返回阿杜比斯处吗？");
    else cm.sendYesNo("领取火山的呼吸并返回入口吗？");
}
function finishCourse(){
    var p=cm.getPlayer();
    if(trip=="jump10"){
        if(!cm.canHold(5220010,4)){cm.sendOk("请先在现金栏留出空间。");return;}
        var before=p.getItemQuantity(5220010,false);
        cm.gainItem(5220010,4);
        if(p.getItemQuantity(5220010,false)!=before+4){cm.sendOk("奖励未能发放，请稍后重试。");return;}
        p.updateInfoQuest(7000,String(p.getInfoQuest(7000)).replace(/(^|;)z072trip=jump10(?=;|$)/g,"$1z072trip=jump10paid"));
        cm.showEffect(true,"quest/party/clear");
        cm.playSound(true,"Party1/Clear");
        cm.serverNotice("「勇士公告」勇士 "+p.getName()+" 成功征服了跳跳第十关！");
    }
    cm.warp(211042300,0);
    if(cm.getMapId()==211042300){
        p.updateInfoQuest(7000,String(p.getInfoQuest(7000)).replace(/(^|;)z072trip=jump10paid(?=;|$)/g,"$1z072trip=0"));
    }
}
function action(mode,type,selection){
    if(done)return;
    done=true;
    if(mode!=1 || !asked || !atFinish() || currentTrip()!=trip){cm.dispose();return;}
    if(trip=="jump10" || trip=="jump10paid"){finishCourse();cm.dispose();return;}
    if(!cm.canHold(4031062,1)){
        cm.sendOk("请先在其他栏留出空间。");
        cm.dispose();
        return;
    }

    var player=cm.getPlayer();
    var progress=String(player.getInfoQuest(7000));
    var legacy=player.getQuestNoAdd(Packages.server.quest.MapleQuest.getInstance(100202));
    var paid=/(^|;)z072jexp=1(;|$)/.test(progress)
        || (legacy!=null && (legacy.getStatus()==2 || String(legacy.getCustomData())=="1"));
    var before=player.getItemQuantity(4031062,false);
    cm.gainItem(4031062,1);
    if(player.getItemQuantity(4031062,false)!=before+1){
        cm.sendOk("领取火山的呼吸失败，请检查背包后重试。");
        cm.dispose();
        return;
    }

    progress=progress.replace(/(^|;)z072trip=[^;]*/g,"$1z072trip=0");
    if(!paid)progress+=(progress.length?";":"")+"z072jexp=1";
    player.updateInfoQuest(7000,progress);
    if(!paid)cm.gainExp(10000);
    cm.warp(211042300,0);
    cm.dispose();
}
