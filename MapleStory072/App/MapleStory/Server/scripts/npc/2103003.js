// CMS072 ariant_house1. Treasure and grain have separate progress.
var closed=false;
function start(){
    if(closed)return;
    closed=true;
    try{
        if(cm.getNpc()!=2103003 || cm.getMapId()!=260000202 || cm.getQuestStatus(3926)!=1)return;
        var progress=String(cm.getInfoQuest(3926));
        if(!/^[23]{4}$/.test(progress)){cm.sendOk("无法确认宝物的投放进度，未消耗物品。");return;}
        var index=0;
        if(progress.charAt(index)=="3"){cm.sendOk("这户人家已经收到宝物了。");return;}
        if(!cm.haveItem(4031579,1) || !cm.removeItem(4031579)){cm.sendOk("你身上没有可以分给居民的宝物。");return;}
        progress=progress.substring(0,index)+"3"+progress.substring(index+1);
        cm.updateInfoQuest(3926,progress);
        cm.sendOk(progress=="3333"?"四份宝物都已送到，回去找#p2101000#吧。":"你把一份宝物留在了这户人家。");
    }finally{cm.dispose();}
}
