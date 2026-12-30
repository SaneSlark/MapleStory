// CMS072: keep the lobby dialogue and use the stage returnMap outside instances.
var origin=-1,closed=false,offer=false;
function finish(text){
    closed=true;
    if(text)cm.sendOk(text);
    cm.dispose();
}
function canLeave(){
    return origin>=229030000 && origin<=229030900 && origin%100==0 &&
        origin!=229030300 && cm.getPlayer().getEventInstance()==null;
}
function start(){
    if(closed || origin!=-1)return;
    if(cm.getNpc()!=2120002)return finish();
    origin=cm.getMapId();
    offer=canLeave();
    if(offer)cm.sendYesNo("要离开这里，返回#b#m229030300##k吗？");
    else cm.sendNext("不速之客真让人讨厌……");
}
function action(mode,type,selection){
    if(closed)return;
    if(mode!=1 || origin!=cm.getMapId() || cm.getNpc()!=2120002)return finish();
    if(!offer)return finish("在幽灵们把舞会搞砸之前，必须想想办法……");
    if(!canLeave())return finish();
    closed=true;
    try{
        var target=cm.getMap(229030300);
        if(target!=null && target.getPortal(0)!=null)cm.warp(229030300,0);
    }finally{cm.dispose();}
}
