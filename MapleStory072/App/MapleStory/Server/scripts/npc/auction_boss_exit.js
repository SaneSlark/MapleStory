var closed=false;
function start(){
    if(context()==null){closed=true;cm.dispose();return;}
    cm.sendYesNo("确定要退出当前 Boss 副本吗？");
}
function context(){
    var event=cm.getPlayer().getEventInstance();
    return event!=null && String(event.getEventManager().getName())=="AuctionBossDirect" ? event : null;
}
function action(mode,type,selection){
    if(closed)return;
    closed=true;
    try {
        var event=context();
        if(mode==1 && event!=null){
            var result=event.getEventManager().getIv().invokeFunction("exitArena",event,cm.getPlayer());
            if(String(result)!="true")cm.sendOk("退出副本失败，请稍后重试。");
        }
    } finally {
        cm.dispose();
    }
}
