// Quest 3941 owns the silk handover and checks the active disguise again.
var closed=false,phase=-1;
function finish(msg){closed=true;if(msg)cm.sendOk(msg);cm.dispose();}
function valid(){
    return cm.getNpc()==2101013 && cm.getMapId()==260010600;
}
function eligible(){
    return cm.getQuestStatus(3940)==1 && !cm.haveItem(4031571) &&
           cm.getPlayer().getBuffSource(Packages.client.MapleBuffStat.MORPH)==2210005;
}
function start(){
    if(closed || phase!=-1)return;
    if(!valid())return finish();
    if(cm.getQuestStatus(3940)!=1)return finish("我正在等#p2101004#来取王妃预定的丝绸。");
    if(cm.haveItem(4031571))return finish("丝绸已经交给你了，请小心保管。");
    if(!eligible())return finish("请先使用#t2210005#，变成#p2101004#的模样再来。");
    var q=Packages.server.quest.MapleQuest.getInstance(3941);
    phase=cm.getQuestStatus(3941)==1?1:0;
    if(phase==0 && !q.canStart(cm.getPlayer(),cm.getNpc()))return finish();
    cm.sendSimple("#L0#"+(phase==0?"[接受] ":"[完成] ")+"抢夺王妃的丝绸#l");
}
function action(mode,type,selection){
    if(closed)return;
    if(mode!=1 || selection!=0 || phase<0 || !valid() || !eligible())return finish();
    var q=Packages.server.quest.MapleQuest.getInstance(3941);
    if(phase==0 && q.canStart(cm.getPlayer(),cm.getNpc())){
        closed=true;cm.startClientNpcQuest(3941);return;
    }
    if(phase==1 && cm.getQuestStatus(3941)==1 && q.canComplete(cm.getPlayer(),cm.getNpc())){
        closed=true;cm.completeClientNpcQuest(3941);return;
    }
    finish();
}
