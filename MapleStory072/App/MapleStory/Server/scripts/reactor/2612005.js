// Quest 3366. The reactor data checks the five ingredients in order.
function act(){
    var r=rm.getReactor(),p=rm.getPlayer();
    if(r.getReactorId()!=2612005 || r.getMap().getId()!=926130101 || r.getState()!=5)return;
    try {
        if(!p.getMap().equals(r.getMap()) || !rm.isQuestActive(3366) || rm.haveItem(4031798))return;
        if(!rm.canHold(4031798,1)){
            p.dropMessage(5,"请在其他栏留出一个空位。");
            return;
        }
        rm.gainItem(4031798,1);
    } finally {
        // hitReactor reads state after act. Reset before its 1s fallback to state 4.
        r.scheduleSetState(5,0,250);
    }
}
