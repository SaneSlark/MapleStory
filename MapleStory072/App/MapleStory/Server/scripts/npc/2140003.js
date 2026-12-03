// CMS client-backed missing NPC entry. Native quest checks/actions own all rewards.
var entries=[[3520, 1, "女神的祝福", ["我正在等你，年轻的冒险家。\r\n#L0# #b说有事情要问他。#l", "很久之前，时间女神给人类降下了忘却的祝福，并和人类做出了约定。约定这一祝福绝对不会消失和夺走，会永远地留给人类。\r\n#L0# #b那、那么约定……#l", "女神的约定并没有被打破。现在仍然有效。你的身上还有忘却就是证据。阻止你前往神殿深处的，一定是别的原因。 \r\n#L0# #b那原因是……#l", "具体的原因我不能说。#p2140000#应该知道是怎么回事的。你只要这样跟他说就行了。那就再见吧。"], ""]], greeting="你是为了不遗忘而记录呢？还是为了记录而记忆呢？", stage=0, choices=[], picked=null, page=0, closed=false;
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
    if(choices.length==0){cm.sendOk(greeting);finish();return;}
    cm.sendSimple(greeting+"\r\n"+menu);
}
function hasTempleChoice(){
    return (picked[0]==3520 || picked[0]==3521 && picked[1]==0)
        && picked[3][page].indexOf("#L0#")>=0;
}
function showPage(){
    var pages=picked[3];
    if(hasTempleChoice())cm.sendSimple(pages[page]);
    else if(page<pages.length-1)cm.sendNext(pages[page]);
    else cm.sendYesNo(pages[page]);
}
function action(mode,type,selection){
    if(closed)return;
    if(mode!=1){finish();return;}
    if(stage==0){
        if(selection<0 || selection>=choices.length){finish();return;}
        picked=choices[selection];
        var q=Packages.server.quest.MapleQuest.getInstance(picked[0]);
        if(picked[1]==1 && !q.canComplete(cm.getPlayer(),cm.getNpc())){
            cm.sendOk(picked[4] || "任务条件尚未完成，请查看任务栏中的要求。");finish();return;
        }
        stage=1;page=0;showPage();return;
    }
    if(stage==1){
        if(hasTempleChoice() && selection!=0){finish();return;}
        if(page<picked[3].length-1){page++;showPage();return;}
        closed=true;
        var q=Packages.server.quest.MapleQuest.getInstance(picked[0]);
        if(picked[1]==0 && q.canStart(cm.getPlayer(),cm.getNpc())){cm.startClientNpcQuest(picked[0]);return;}
        if(picked[1]==1 && q.canComplete(cm.getPlayer(),cm.getNpc())){cm.completeClientNpcQuest(picked[0]);return;}
        cm.dispose();
    }
}
