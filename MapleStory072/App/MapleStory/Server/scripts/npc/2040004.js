// CMS client-backed missing NPC entry. Native quest checks/actions own all rewards.
var entries=[[3210, 1, "工作没问题！", ["工作没问题！"], "玩具城玩具厂的#b厂长卡胡#k拜托我，替他找在玩具塔工作的10个玩具工人的照片，而且一定按照顺序找工人。。。要去玩具塔。"], [3211, 0, "玩具工人1", ["哟~~ 累呀。都是因为最近玩具塔多了很多怪物，经常破坏各个地方。等一下，你是说受玩具厂#b#p2040015##k的委托，来找我的吗？原来是这样，你说要拍照回去，好呀~ 请拍出我努力工作的样子吧。"], "找第一个玩具工人后拍了照片。"]], greeting="我是在玩具城的时间塔工作的人。最近这里有很多地方损坏了，需要保修。怪物也越来越多，妨碍了，修复工作。。。", stage=0, choices=[], picked=null, page=0, closed=false;
function finish(){closed=true;cm.dispose();}
// Quest.wz: retake only the lost photo. The other start item is not reissued.
var photo=[3211,2,4031079,"天啊！你说把我努力工作的照片弄丢了？没办法，看来只能重拍了。不过这次可千万不要弄丢了，一定要小心。那为了能够显示我勤奋工作的样子，来摆个好姿势。"];
function missingPhoto(){
    if(cm.getNpc()!=2040004 || cm.getMapId()!=221024200 || cm.getQuestStatus(photo[0])!=1 || cm.haveItem(photo[2]))return false;
    var storage=cm.getPlayer().getStorage();
    if(storage!=null){
        var items=storage.getItems().iterator();
        while(items.hasNext())if(items.next().getItemId()==photo[2])return false;
    }
    return true;
}
function start(){
    var menu="";
    for(var i=0;i<entries.length;i++){
        var d=entries[i],q=Packages.server.quest.MapleQuest.getInstance(d[0]);
        if((d[1]==0 && q.canStart(cm.getPlayer(),cm.getNpc())) || (d[1]==1 && cm.getQuestStatus(d[0])==1)){
            menu+="\r\n#L"+choices.length+"#"+(d[1]==0?"[接受] ":"[继续] ")+d[2]+"#l";
            choices.push(d);
        }
    }
    if(missingPhoto()){
        menu+="\r\n#L"+choices.length+"#重新拍摄#t"+photo[2]+"##l";
        choices.push(photo);
    }
    if(choices.length==0){cm.sendOk(greeting);finish();return;}
    cm.sendSimple(greeting+"\r\n"+menu);
}
function showPage(){
    var pages=picked[3];
    if(page<pages.length-1)cm.sendNext(pages[page]);
    else cm.sendYesNo(pages[page]);
}
function action(mode,type,selection){
    if(closed)return;
    if(mode!=1){finish();return;}
    if(stage==0){
        if(selection!=Math.floor(selection) || selection<0 || selection>=choices.length){finish();return;}
        picked=choices[selection];
        if(picked===photo){
            if(!missingPhoto()){finish();return;}
            stage=2;cm.sendYesNo(photo[3]);return;
        }
        var q=Packages.server.quest.MapleQuest.getInstance(picked[0]);
        if(picked[1]==1 && !q.canComplete(cm.getPlayer(),cm.getNpc())){
            cm.sendOk(picked[4] || "任务条件尚未完成，请查看任务栏中的要求。");finish();return;
        }
        stage=1;page=0;showPage();return;
    }
    if(stage==2){
        if(!missingPhoto()){finish();return;}
        if(!cm.canHold(photo[2],1)){cm.sendOk("请在其他栏留出一个空位。");finish();return;}
        closed=true;
        Packages.server.quest.MapleQuest.getInstance(photo[0]).RestoreLostItem(cm.getPlayer(),photo[2]);
        cm.sendOk(cm.haveItem(photo[2])?"照片拍好了，请收好。":"照片未能放入背包，请稍后重试。");
        finish();return;
    }
    if(stage==1){
        if(page<picked[3].length-1){page++;showPage();return;}
        closed=true;
        var q=Packages.server.quest.MapleQuest.getInstance(picked[0]);
        if(picked[1]==0 && q.canStart(cm.getPlayer(),cm.getNpc())){cm.startClientNpcQuest(picked[0]);return;}
        if(picked[1]==1 && q.canComplete(cm.getPlayer(),cm.getNpc())){cm.completeClientNpcQuest(picked[0]);return;}
        cm.dispose();
    }
}
