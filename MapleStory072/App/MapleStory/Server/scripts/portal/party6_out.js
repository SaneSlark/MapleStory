function enter(pi) {
    if(pi.getMapId()!=930000600)return false;
    var eim=pi.getPlayer().getEventInstance();
    if(eim==null){pi.warp(930000800,0);return true;}
    if(String(eim.getEventManager().getName())!="Ellin")return false;
    var player=pi.getPlayer();
    var settle=new Packages.org.mozilla.javascript.Synchronizer(function(){
        if(player.getEventInstance()!=eim || player.getMap()!=eim.getMapInstance(930000600))return false;
        var key="exitReward_"+player.getId();
        if(String(eim.getProperty(key))!="true"){
            var altar=pi.getMap().getReactorByName("");
            if(eim.getProperty("bossDefeated")!="true" || !cleared(pi) || (altar!=null && altar.getState()!=1)){
                pi.playerMessage(5,"请先消灭石头人。");return false;
            }
            if(!pi.canHold(4001198,1)){
                pi.playerMessage(5,"请在其他栏留出空位。");return false;
            }
            var before=player.getItemQuantity(4001198,false);
            pi.gainItem(4001198,1);
            if(player.getItemQuantity(4001198,false)!=before+1){
                pi.playerMessage(5,"奖励未能发放，请稍后重试。");return false;
            }
            eim.setProperty(key,"true");
            eim.getEventManager().getIv().invokeFunction("recordFinish",eim,player);
            pi.gainExp_PQ(120,1.0);
            pi.addTrait("will",30);
            pi.gainNX(2000);
        }
        // A blocked transfer can be retried without issuing rewards again.
        pi.warp(930000800,0);
        return pi.getMapId()==930000800;
    },player);
    return settle();
}
function cleared(pi){
    if(pi.getMap().getMonsterById(9300183)==null)return false;
    var it=pi.getMap().getAllMonstersThreadsafe().iterator();
    while(it.hasNext())if(it.next().getId()!=9300183)return false;
    return true;
}
