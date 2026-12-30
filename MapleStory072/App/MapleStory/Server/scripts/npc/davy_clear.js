var done=false,origin=null,tier=0,capSlot=0,confirmedCap=null;
function start(){if(cm.getMapId()==925100500){done=true;var e=cm.getEventInstance();if(e!=null&&e.getEventManager().getName()=="Pirate")e.getEventManager().getIv().invokeFunction("next",e,cm.getPlayer());cm.dispose();return;}origin=cm.getEventInstance();
    if(!atReward()){done=true;cm.dispose();return;}
    var menu="海盗王已被击败！\r\n#L0#返回入口#l\r\n#L1#领取首次海盗帽（完成30次）#l";
    for(var i=1;i<=3;i++){
        menu+="\r\n#L"+(i+1)+"#升级为#t"+(1002571+i)+"#（完成"+[30,80,200,350][i]+"次）#l";
    }
    cm.sendSimple(menu);
}
function atReward(){
    return origin!=null && origin==cm.getEventInstance() && cm.getNpc()==2094001 &&
        cm.getMapId()==925100600 && origin.getEventManager().getName()=="Pirate" &&
        origin.getProperty("phase")=="complete";
}
function action(mode,type,selection){
    if(done)return;
    if(mode!=1||!atReward()){done=true;cm.dispose();return;}
    if(!tier&&selection>=2&&selection<=4&&selection==Math.floor(selection)){
        tier=selection-1;
        var bag=cm.getPlayer().getInventory(Packages.client.inventory.MapleInventoryType.EQUIP);
        var cap=bag.findById(1002570+tier);
        if(cap==null||Packages.client.inventory.ItemFlag.LOCK.check(cap.getFlag())){
            done=true;
            cm.sendOk("请把未锁定的#t"+(1002570+tier)+"#放在装备栏。");
            cm.dispose();return;
        }
        capSlot=cap.getPosition();
        // Item.equals also matches a different copy in the same slot.
        confirmedCap=new java.util.IdentityHashMap();
        confirmedCap.put(cap,java.lang.Boolean.TRUE);
        cm.sendYesNo("用装备栏第"+capSlot+"格的#t"+(1002570+tier)+"#换取#t"+(1002571+tier)+"#？旧帽将被收回，强化属性不会保留。");
        return;
    }
    done=true;
    if(!tier&&selection==0){cm.dispose();cm.warp(251010404,0);return;}
    try{
        var iv=origin.getEventManager().getIv();
        if(tier)iv.invokeFunction("upgradeHat",origin,cm,tier,capSlot,confirmedCap);
        else if(selection==1)iv.invokeFunction("hat",origin,cm);
    }finally{cm.dispose();}
}
