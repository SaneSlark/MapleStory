var origin=-1, pending=false, menu=false;
function start(){
    origin=cm.getMapId();
    if(origin==924000000 && cm.getQuestStatus(6180)==1){
        pending=true;menu=true;
        cm.sendSimple("进入战斗区前必须装备#t1092041#。战斗中请不要卸下盾牌，否则会受到大量伤害。\r\n#L0#领取训练用盾牌#l\r\n#L1#进入战斗区#l\r\n#L2#离开修炼场#l");
    }else if(origin==924000000 || origin==924000001 || origin==924000002){
        pending=true;
        cm.sendYesNo(origin==924000002?"要返回#m240010400#吗？":"要离开修炼场吗？");
    }else cm.dispose();
}
function action(mode,type,selection){
    if(!pending || mode!=1 || cm.getMapId()!=origin){pending=false;cm.dispose();return;}
    pending=false;
    if(origin==924000002)cm.warp(240010400,0);
    else if(origin==924000001 || !menu || selection==2)cm.warp(924000002,0);
    else if(cm.getQuestStatus(6180)==1){
        if(selection==0){
            if(cm.haveItem(1092041,1,true,true))cm.sendOk("你已经有#t1092041#了，请装备后再进入战斗区。");
            else if(!cm.canHold(1092041,1))cm.sendOk("请在装备栏留出一个空位。");
            else {
                cm.gainItem(1092041,1);
                cm.sendOk(cm.haveItem(1092041,1,true,true)?"请装备#t1092041#，然后再来找我。":"未能领取盾牌，请稍后重试。");
            }
        }else if(selection==1){
            var equipped=cm.getPlayer().getInventory(Packages.client.inventory.MapleInventoryType.EQUIPPED);
            if(equipped.findById(1092041)==null)cm.sendOk("请先装备#t1092041#。");
            else cm.warp(924000001,0);
        }
    }
    cm.dispose();
}
