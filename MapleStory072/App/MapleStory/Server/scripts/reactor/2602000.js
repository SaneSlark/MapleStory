// CMS072 ariantItem0: only the final hit on the treasury chest grants the quest gem.
function act(){
    var chest=rm.getReactor(),p=rm.getPlayer();
    if(chest.getReactorId()!=2602000 || chest.getState()!=4 ||
       p.getMapId()!=926000010 || chest.getMap()!=p.getMap())return;
    if(rm.getQuestStatus(3935)!=1 || rm.haveItem(4031574,1))return;
    if(rm.canHold(4031574,1))rm.gainItem(4031574,1);
    if(!rm.haveItem(4031574,1)){
        chest.forceHitReactor(0);
        p.dropMessage(5,"未能取得宝石，请检查其他栏空间后重新打开宝箱。");
    }
}
