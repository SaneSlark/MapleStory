// CMS072 vending machine. Keep the original menu IDs and prices.
var stock = {
    3:[3992017,300000], 4:[3992018,600000], 5:[3992019,1200000],
    6:[4140102,5000000], 7:[4140101,10000000],
    11:[4031110,20000000], 12:[4031109,20000000]
};
var closed=false, origin=-1, row=null, limit=0;
function finish(msg){
    closed=true;
    if(msg) cm.sendOk(msg);
    cm.dispose();
}
function start(){
    if(closed || origin!=-1) return;
    origin=cm.getMapId();
    var menu="请选择要购买的商品。#b";
    var ids=[3,4,5,6,7,11,12];
    for(var i=0;i<ids.length;i++){
        var key=ids[i], v=stock[key];
        menu+="\r\n#L"+key+"##v"+v[0]+"# #t"+v[0]+"#（"+String(v[1]).replace(/\B(?=(\d{3})+(?!\d))/g,",")+" 金币）#l";
    }
    cm.sendSimple(menu+"#k");
}
function action(mode,type,selection){
    if(closed) return;
    if(mode!=1 || origin<0 || origin!=cm.getMapId() || selection!=Math.floor(selection)) return finish();
    var count=1;
    if(!row){
        row=stock[selection];
        if(!row) return finish();
        limit=Math.floor(cm.getPlayer().getMeso()/row[1]);
        if(limit<1) return finish("金币不足。");
        if(selection<=5){
            cm.sendGetNumber("#t"+row[0]+"# 每件 "+row[1]+" 金币，请输入购买数量。",1,1,limit);
            return;
        }
    }else{
        if(selection<1 || selection>limit) return finish();
        count=selection;
    }
    closed=true;
    var cost=count*row[1];
    if(cm.getPlayer().getMeso()<cost) return finish("金币不足。");
    if(!cm.canHold(row[0],count)) return finish("背包空间不足，未扣金币。");
    if(!Packages.server.MapleInventoryManipulator.addById(cm.getClient(),row[0],count)) return finish("发放失败，未扣金币。");
    cm.gainMeso(-cost);
    finish();
}
