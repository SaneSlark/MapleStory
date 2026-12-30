var done=false, settlement=null, rewardMap=null;
function start(){
    if(done || settlement!=null)return;
    var id=cm.getMapId();if(id==261000011||id==261000021){done=true;cm.dispose();cm.openNpc(cm.getNpc(),"pq072_entry");return;}var e=cm.getEventInstance();if(e==null||["Romeo","Juliet"].indexOf(String(e.getEventManager().getName()))<0){done=true;cm.dispose();return;}var base=e.getEventManager().getName()=="Romeo"?926100000:926110000;if(id==base+600&&e.getProperty("stage7")=="1"){done=true;cm.sendOk("需要保护的恋人已经倒下，本次未能完成营救。请返回入口重新挑战。");cm.dispose();cm.warp(base+700,0);return;}if(id==base+600){
    settlement=e;
    rewardMap=cm.getPlayer().getMap();
    cm.sendSimple("#L0#领取通关珠子并离开#l\r\n#L1#用两种珠子各25个兑换荷鲁斯之眼#l");return;}done=true;var fn=cm.getNpc()==2112007||cm.getNpc()==2112013?"search":"talk";e.getEventManager().getIv().invokeFunction(fn,e,cm);cm.dispose();}
function action(mode,type,selection){
    if(done)return;
    done=true;
    try {
        if(mode!=1 || settlement==null || (selection!=0 && selection!=1))return;
        if(cm.getEventInstance()!=settlement || cm.getPlayer().getMap()!=rewardMap)return;
        settlement.getEventManager().getIv().invokeFunction("settle",settlement,cm,selection);
    } finally {
        cm.dispose();
    }
}
