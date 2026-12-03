// Use the arena's native summon reactor and its map-level lock.
var closed=false;
function context(){
    var e=cm.getPlayer().getEventInstance();
    return cm.getMapId()==270050100 && e!=null
        && String(e.getEventManager().getName())=="PinkBeanBattle" ? e : null;
}
function start(){
    if(context()==null){closed=true;cm.dispose();return;}
    cm.sendYesNo("要使用1个#t4001193#唤醒品克缤吗？");
}
function summon(map){
    var player=cm.getPlayer(), e=context();
    if(e==null || !map.equals(player.getMap()))return;
    if(String(e.getProperty("bossSummoned"))=="true"){
        cm.sendOk("战斗已经开始。");return;
    }
    var power=map.getReactorById(2709000);
    if(power==null)return;
    var mobs=map.getAllMonstersThreadsafe().iterator();
    while(mobs.hasNext()){
        var id=mobs.next().getId();
        if(id>=8820000 && id<=8820018){cm.sendOk("战斗已经开始。");return;}
    }
    var before=player.getItemQuantity(4001193,false);
    if(before<1){cm.sendOk("需要1个#t4001193#。也可以将它放在祭坛上。");return;}

    cm.gainItem(4001193,-1);
    if(player.getItemQuantity(4001193,false)!=before-1)return;
    try {
        power.forceStartReactor(player.getClient());
    } finally {
        if(String(e.getProperty("bossSummoned"))!="true")cm.gainItem(4001193,1);
    }
}
function action(mode,type,selection){
    if(closed)return;
    closed=true;
    try {
        if(mode!=1 || context()==null)return;
        var map=cm.getPlayer().getMap();
        var guarded=new Packages.org.mozilla.javascript.Synchronizer(summon,map);
        guarded(map);
    } finally {
        cm.dispose();
    }
}
