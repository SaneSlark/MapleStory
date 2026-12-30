// CMS072 subway_in. Keep ticket availability in sync with the ticket seller.
var tickets=[4031036,4031037,4031038];
var maps=[103000900,103000903,103000906];
var step=-1, shown=0;
function zones(){
    for(var i=2;i>=0;i--){
        var status=cm.getQuestStatus(2055+i);
        if(status==1 || status==2)return i+1;
    }
    return 0;
}
function close(){step=-1;cm.dispose();}
function start(){
    if(cm.getMapId()!=103000100 || cm.getNpc()!=1052007){close();return;}
    step=0;
    cm.sendNext("你好，我是检票员。");
}
function action(mode,type,selection){
    if(step<0 || mode!=1 || cm.getMapId()!=103000100){close();return;}
    if(step==0){
        shown=zones();
        if(!shown){cm.sendOk("请先到废弃都市找#p1052102#接受寻找失物的委托。");close();return;}
        var menu="你要去哪个工地？";
        for(var i=0;i<shown;i++)menu+="\r\n#L"+i+"#工地 B"+(i+1)+"  #t"+tickets[i]+"##l";
        step=1;cm.sendSimple(menu);return;
    }
    step=-1;
    if(selection!=Math.floor(selection) || selection<0 || selection>=shown || selection>=zones()){close();return;}
    var ticket=tickets[selection], destination=maps[selection];
    if(!cm.haveItem(ticket)){cm.sendOk("请先找#p1052006#购买对应的车票。");close();return;}
    try{
        cm.warp(destination,0);
        if(cm.getMapId()==destination)cm.gainItem(ticket,-1);
    }finally{close();}
}
