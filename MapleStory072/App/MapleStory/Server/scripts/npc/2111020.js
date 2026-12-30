// CMS072 alceCircle1: Quest 3345, top / left / right / center.
var closed=false;
function start(){
    if(closed)return;
    closed=true;
    try{
        if(cm.getNpc()!=2111020 || cm.getMapId()!=261040000 || cm.getQuestStatus(3345)!=1)return;
        var progress=String(cm.getInfoQuest(3345));
        if(progress=="")progress="0";
        if(progress!="0"){
            cm.sendOk(progress=="4"?"魔法阵已经恢复稳定，请回去找阿尔卡斯特。":"请按上方、左侧、右侧、中央的顺序启动魔法阵。");
            return;
        }
        if(!cm.haveItem(4031739,1) || !cm.removeItem(4031739)){
            cm.sendOk("启动这里的魔法阵需要#t4031739#。");return;
        }
        cm.updateInfoQuest(3345,"1");
        cm.sendOk("请继续启动左侧的魔法阵。");
    }finally{cm.dispose();}
}
