// CMS072 client-backed ordinary quest entry. Native checks/actions own all rewards.
var npcId=9330031, maps=[701000100], entries=[[8549, 0, "收集羊毛", ["又是那个小淘气，尿被子了吧。可是我的羊毛都用完了，你去找来羊毛200个，黑羊毛200个，我就给你织一条。"], "#b#t4000189##k出在羊身上。\n\n#t4000189# #b#c4000189##k/200\n\n#t4000194# #b#c4000194##k/200\n", ["羊毛出在羊身上，呵呵。。。"], {}, []], [8549, 1, "收集羊毛", ["上等的羊毛毯子需要，上等的羊毛。羊毛出在羊身上，你不知道吗？"], "上等的羊毛毯子需要，上等的羊毛。羊毛出在羊身上，你不知道吗？", ["我需要一点儿时间，最近手头上活儿多，没办法。。。"], {}, []], [8550, 0, "羊毛毯子做好了", ["羊毛毯子需要时间，我手头上活儿太多了。。。等等吧！"], "#b#p9330031##k最近挺忙的，可是心肠好有求必应。。。", ["最近太忙了，腰酸背痛得。。。"], {}, []], [8550, 1, "羊毛毯子做好了", ["告诉小淘气，以后不要再尿床了！"], "#b#p9330031##k最近挺忙的，可是心肠好有求必应。。。", ["告诉小淘气，以后不要再尿床了！"], {}, []]], greeting="有什么可以帮忙的吗？";
var choices=[], picked=null, page=0, stage="menu", closed=false, started=false, origin=-1, rewardIndex=-1;
function finish(){closed=true;cm.dispose();}
function validPlace(){
    return cm.getNpc()==npcId && maps.indexOf(cm.getMapId())>=0 && (origin<0 || origin==cm.getMapId());
}
function ready(){
    var q=Packages.server.quest.MapleQuest.getInstance(picked[0]);
    return picked[1]==0 ? q.canStart(cm.getPlayer(),cm.getNpc()) : q.canComplete(cm.getPlayer(),cm.getNpc());
}
function start(){
    if(closed || started)return;
    started=true;
    if(!validPlace()){finish();return;}
    origin=cm.getMapId();
    var menu="";
    for(var i=0;i<entries.length;i++){
        var d=entries[i],q=Packages.server.quest.MapleQuest.getInstance(d[0]);
        if((d[1]==0 && q.canStart(cm.getPlayer(),cm.getNpc())) || (d[1]==1 && cm.getQuestStatus(d[0])==1)){
            menu+="\r\n#L"+choices.length+"#"+(d[1]==0?"[接受] ":"[继续] ")+d[2]+"#l";
            choices.push(d);
        }
    }
    if(choices.length==0){cm.sendOk(greeting+"\r\n\r\n当前没有可以交接的普通任务。");finish();return;}
    cm.sendSimple(greeting+"\r\n"+menu);
}
function showBefore(){
    var text=picked[3][page];
    if(picked[6][String(page)])cm.sendSimple(text);
    else if(page==picked[3].length-1)cm.sendYesNo(text);
    else cm.sendNext(text);
}
function commit(){
    // Check.img verifies wool at 8549, but Act.img consumes it only at 8550.
    if(picked[0]==8550 && picked[1]==1){
        if(!cm.haveItem(4000189,200) || !cm.haveItem(4000194,200)){
            cm.sendOk("请带齐200个#t4000189#和200个#t4000194#。");finish();return;
        }
        if(!cm.canHold(4031808,1)){
            cm.sendOk("请在其他栏留出一个空位。");finish();return;
        }
    }
    if(!ready()){cm.sendOk(picked[4] || "任务条件尚未完成，请查看任务栏中的要求。");finish();return;}
    if(picked[7].length>0 && rewardIndex<0){
        stage="reward";
        var menu="请选择一件任务奖励：";
        for(var i=0;i<picked[7].length;i++)menu+="\r\n#L"+i+"##i"+picked[7][i][0]+"# #t"+picked[7][i][0]+"# × "+picked[7][i][1]+"#l";
        cm.sendSimple(menu);return;
    }
    closed=true;
    if(picked[7].length>0){
        // Native reward selection is zero based; client rewards here have no job/gender filters.
        var q=Packages.server.quest.MapleQuest.getInstance(picked[0]);
        var player=cm.getPlayer(),npc=cm.getNpc(),client=cm.getClient();
        cm.dispose();client.removeClickedNPC();
        q.complete(player,npc,java.lang.Integer.valueOf(rewardIndex),false);
    }else if(picked[1]==0)cm.startClientNpcQuest(picked[0]);
    else cm.completeClientNpcQuest(picked[0]);
}
function accepted(){
    if(picked[5].length==0){commit();return;}
    stage="after";page=0;cm.sendNext(picked[5][page]);
}
function action(mode,type,selection){
    if(closed)return;
    if(!validPlace() || mode!=1){finish();return;}
    if(stage=="menu"){
        if(selection<0 || selection>=choices.length || selection!=Math.floor(selection)){finish();return;}
        picked=choices[selection];
        if(!ready()){cm.sendOk(picked[4] || "任务条件尚未完成，请查看任务栏中的要求。");finish();return;}
        stage="before";page=0;showBefore();return;
    }
    if(stage=="before"){
        var answer=picked[6][String(page)];
        if(answer){
            if(answer.options.indexOf(selection)<0){finish();return;}
            if(selection!=answer.correct){
                if(answer.wrong.length>0)cm.sendOk(answer.wrong.join("\r\n"));
                finish();return;
            }
        }
        if(page<picked[3].length-1){page++;showBefore();return;}
        if(answer){stage="confirm";cm.sendYesNo(picked[2]);return;}
        accepted();return;
    }
    if(stage=="confirm"){accepted();return;}
    if(stage=="reward"){
        if(selection<0 || selection>=picked[7].length || selection!=Math.floor(selection)){finish();return;}
        rewardIndex=selection;commit();return;
    }
    if(stage=="after"){
        if(page<picked[5].length-1){page++;cm.sendNext(picked[5][page]);return;}
        commit();
    }
}
