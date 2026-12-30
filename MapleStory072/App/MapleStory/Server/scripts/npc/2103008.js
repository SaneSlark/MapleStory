// CMS072 thief_in2 compatibility gate. Quest 3925 supplies the cave clue.
var pending=false,closed=false;
function valid(){return cm.getNpc()==2103008 && cm.getMapId()==260010401;}
function start(){
    if(closed || pending)return;
    if(!valid()){closed=true;cm.dispose();return;}
    if(cm.getQuestStatus(3925)!=2){
        closed=true;
        cm.sendOk(cm.getQuestStatus(3925)==1?"先回去找#p2101000#，听听她的计划吧。":"洞穴的门紧紧地关着。");
        cm.dispose();return;
    }
    pending=true;
    cm.sendYesNo("要进入红蝎子团的据点吗？");
}
function action(mode,type,selection){
    if(closed)return;
    closed=true;
    try{
        if(mode!=1 || !pending || !valid() || cm.getQuestStatus(3925)!=2)return;
        var target=cm.getMap(260010402);
        if(target!=null && target.getPortal(0)!=null)cm.warp(260010402,0);
    }finally{cm.dispose();}
}
