// CMS client-backed missing NPC entry. Native quest checks/actions own all rewards.
var entries=[[2181, 0, "章鱼娃的信", ["是为了看动力室的石头来的吗？闪亮之石厉害吧？而且控制这石头的维尔族也了不起啊。", "既然来到这了我能拜托您一件事嘛？因为常年都没人来这儿……我现在真是充满苦恼啊。"], "维尔族的粮食全没了。章鱼娃的意思是不知道#b坎特#k有没有材料所以去找找坎特吧。当然，章鱼娃的信也要一起转达吧？"], [2183, 1, "为维尔族准备的晚餐", ["终于来了，等了好久啊。"], "终于做出了为维尔族准备的特殊饮食。要赶紧带给#b章鱼娃#k！"]], greeting="维尔族是唯一一个能制服闪亮之石的种族。", stage=0, choices=[], picked=null, page=0, closed=false;

function deliveryIsMissing(){
    if(cm.getMapId()!=120000301 || cm.getNpc()!=1092013 || cm.getQuestStatus(2181)!=1 || cm.haveItem(4031858))return false;
    var storage=cm.getPlayer().getStorage();
    if(storage!=null){
        var stored=storage.getItems().iterator();
        while(stored.hasNext())if(stored.next().getItemId()==4031858)return false;
    }
    return true;
}
function restoreDelivery(){
    if(!deliveryIsMissing()){finish();return;}
    if(!cm.canHold(4031858,1)){
        cm.sendOk("请先在其他栏留出一个空位。");
        finish();return;
    }
    var quest=Packages.server.quest.MapleQuest.getInstance(2181);
    quest.RestoreLostItem(cm.getPlayer(),4031858);
    cm.sendOk(cm.haveItem(4031858) ? "来，快点把这信送去给坎特吧。" : "补领失败，请检查背包后重试。");
    finish();
}
function askDeliveryRecovery(){
    cm.sendYesNo("信被弄不见了？我再写一封给你。不要再弄不见了。");
}
function finish(){closed=true;cm.dispose();}
function start(){
    var menu="";
    for(var i=0;i<entries.length;i++){
        var d=entries[i],q=Packages.server.quest.MapleQuest.getInstance(d[0]);
        if((d[1]==0 && q.canStart(cm.getPlayer(),cm.getNpc())) || (d[1]==1 && cm.getQuestStatus(d[0])==1)){
            menu+="\r\n#L"+choices.length+"#"+(d[1]==0?"[接受] ":"[继续] ")+d[2]+"#l";
            choices.push(d);
        }
    }
    if(deliveryIsMissing())menu+="\r\n#L"+choices.length+"#补领#t4031858##l";
    if(menu.length==0){cm.sendOk(greeting);finish();return;}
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
    if(stage==2){restoreDelivery();return;}
    if(stage==0){
        if(selection==choices.length && deliveryIsMissing()){stage=2;askDeliveryRecovery();return;}
        if(selection<0 || selection>=choices.length){finish();return;}
        picked=choices[selection];
        var q=Packages.server.quest.MapleQuest.getInstance(picked[0]);
        if(picked[1]==1 && !q.canComplete(cm.getPlayer(),cm.getNpc())){
            cm.sendOk(picked[4] || "任务条件尚未完成，请查看任务栏中的要求。");finish();return;
        }
        stage=1;page=0;showPage();return;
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
