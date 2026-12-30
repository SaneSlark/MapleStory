var closed=false,state=-1;
function valid(){return cm.getNpc()==9000008 && cm.getMapId()==103000000;}
function finish(){closed=true;cm.dispose();}
function start(){
    if(closed||state!=-1)return;
    if(!valid())return finish();
    state=cm.getQuestStatus(2216);
    if(state==1){cm.sendNext("据#p9000008#说，#o6220000#虽然和#o3110100#很像，但是个头要大得多，甚至好像会使用魔法……不过这个家伙，普通话不是说得蛮好的嘛？");return;}
    if(state==0 && Packages.server.quest.MapleQuest.getInstance(2216).canStart(cm.getPlayer(),cm.getNpc())){
        closed=true;cm.startClientNpcQuest(2216);return;
    }
    cm.sendOk("我是#p9000008#。");finish();
}
function action(mode,type,selection){
    if(closed)return;
    if(mode!=1 || !valid() || state!=1 || cm.getQuestStatus(2216)!=1)return finish();
    closed=true;cm.completeClientNpcQuest(2216);
}
