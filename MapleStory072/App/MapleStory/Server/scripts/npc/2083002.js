// CMS map/event exit contract; no entry, reward or quest-condition changes.
var asked=false,closed=false,source=-1;
function maze(id){
    return (id>=240050100 && id<=240050105) || id==240050200 || id==240050300 || id==240050310;
}
function validMap(){return maze(cm.getMapId()) || [240050500,240050400,240060000,240060100,240060200].indexOf(cm.getMapId())>=0;}
function finish(){closed=true;cm.dispose();}
function start(){
    if(!validMap()){finish();return;}
    source=cm.getMapId();
    asked=true;
    cm.sendYesNo(maze(source) ? "要离开迷宫，前往洞穴出口吗？" : "要离开暗黑龙王洞穴，返回神木村吗？");
}
function action(mode,type,selection){
    if(closed)return;
    if(mode!=1 || !asked || source!=cm.getMapId() || !validMap()){finish();return;}
    closed=true;
    var origin=cm.getMapId();
    var player=cm.getPlayer(),eim=player.getEventInstance();
    if(eim!=null){
        var manager=eim.getEventManager();
        if(String(manager.getName())!="HorntailBattle"){cm.sendOk("当前活动状态与这处出口不符，请通过所属活动的出口离开。");cm.dispose();return;}
        // Delegate removal/leader handling to the existing event, then warp only
        // if its callback did not move the player (Horntail playerExit only removes).
        eim.removePlayer(player);
        if(player.getEventInstance()==eim){cm.sendOk("活动退出尚未完成，请稍后重试。");cm.dispose();return;}
    }
    if(cm.getMapId()==origin)cm.warp(maze(origin)?240050500:240000000,0);
    cm.dispose();
}
