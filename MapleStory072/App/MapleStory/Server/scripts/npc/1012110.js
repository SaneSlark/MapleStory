// CMS072 client-backed ordinary quest entry. Native checks/actions own all rewards.
var npcId=1012110, maps=[100010000], entries=[[2068, 1, "动物化石研究", ["你是谁？找我有什么事？\r\n#L0#你爸爸让我来这里\r\n#L1#你妈妈让我来这里", "妈妈拜托你？有什么事？\r\n#L0#她拜托我拿龙的头骨来了。\r\n#L1#她拜托我拿破坏的龙的头骨来了。", "我确实有那个，但我先要确认你是否我妈妈找来的人。我妈妈的名字叫什么？\r\n#L0#巴提\r\n#L1#爬蹄\r\n#L2#巴缇", "你在哪儿见到我妈妈的？\r\n#L0#勇士部落\r\n#L1#魔法密林\r\n#L2#废弃都市\r\n#L3#射手村\r\n#L4#林中之城", "我妈妈的鞋子是什么颜色？\r\n#L0#黑色\r\n#L1#蓝色\r\n#L2#红色\r\n#L3#黄色", "我妈妈的书是什么颜色？\r\n#L0#黑色\r\n#L1#蓝色\r\n#L2#红色\r\n#L3#绿色", "最后的问题。我妈妈的耳环是什么颜色？\r\n#L0#黑色\r\n#L1#蓝色\r\n#L2#红色\r\n#L3#黄色", "哦~ 都对了。 你真的是我妈妈找来的人。"], "", [], {"0": {"options": [0, 1], "correct": 1, "wrong": ["我没有爸爸。你是谁？哎呀！危险的人！"]}, "1": {"options": [0, 1], "correct": 0, "wrong": ["没有破损的龙的头骨。你是谁！？"]}, "2": {"options": [0, 1, 2], "correct": 2, "wrong": ["错了。你是谁啊？"]}, "3": {"options": [0, 1, 2, 3, 4], "correct": 1, "wrong": ["撒谎！你是谁？哎呀！危险的人！！"]}, "4": {"options": [0, 1, 2, 3], "correct": 2, "wrong": ["错了。你是谁啊？"]}, "5": {"options": [0, 1, 2, 3], "correct": 1, "wrong": ["错了。你确实见到我妈妈了？"]}, "6": {"options": [0, 1, 2, 3], "correct": 3, "wrong": ["错了。你是谁啊？"]}}, []], [2069, 0, "运送龙之头骨", ["#b#t4031151##k在这里。请你把这个给我妈妈吧。"], "", ["也许妈妈的研究需要这个吧？我希望妈妈的研究快点结束。"], {}, []]], greeting="你找我有什么事？";
var choices=[], picked=null, page=0, stage="menu", closed=false, started=false, origin=-1, rewardIndex=-1;
function finish(){closed=true;cm.dispose();}
function validPlace(){
    return cm.getNpc()==npcId && maps.indexOf(cm.getMapId())>=0 && (origin<0 || origin==cm.getMapId());
}
function ready(){
    var q=Packages.server.quest.MapleQuest.getInstance(picked[0]);
    return picked[1]==0 ? q.canStart(cm.getPlayer(),cm.getNpc()) : q.canComplete(cm.getPlayer(),cm.getNpc());
}
function seasonalAvailable(){
    var seasonal=[[9261,1012110,2001000],[9262,2001000,1012110]];
    for(var i=0;i<seasonal.length;i++){
        var q=seasonal[i], quest=Packages.server.quest.MapleQuest.getInstance(q[0]);
        if(Packages.server.quest.ChristmasEvent072.enabled(q[0]) &&
           ((q[1]==npcId && quest.canStart(cm.getPlayer(),npcId)) ||
            (q[2]==npcId && quest.canComplete(cm.getPlayer(),npcId)))) return true;
    }
    return false;
}
var seasonalChoice=false;
// Quest.wz Say/1/lost. Restore only the item issued by the active quest.
var lostItems=[[2069, 2, 4031151, "你弄丢了那么贵重的物品？唉哟。。。你这次别再丢了！", "请收好#t4031151#。"]];
function missingItem(row){
    if(cm.getNpc()!=1012110 || cm.getMapId()!=100010000 || cm.getQuestStatus(row[0])!=1 || cm.haveItem(row[2]))return false;
    var storage=cm.getPlayer().getStorage();
    if(storage!=null){
        var items=storage.getItems().iterator();
        while(items.hasNext())if(items.next().getItemId()==row[2])return false;
    }
    return true;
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
    for(var j=0;j<lostItems.length;j++){
        var row=lostItems[j];
        if(missingItem(row)){
            menu+="\r\n#L"+choices.length+"#补领#t"+row[2]+"##l";
            choices.push(row);
        }
    }
    seasonalChoice=seasonalAvailable();
    if(seasonalChoice && choices.length==0){closed=true;cm.openNpc(npcId,"christmas_quests");return;}
    if(seasonalChoice)menu+="\r\n#L"+choices.length+"#圣诞活动任务#l";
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
    if(stage=="recover"){
        if(!missingItem(picked)){finish();return;}
        if(!cm.canHold(picked[2],1)){cm.sendOk("请先在其他栏留出一个空位。");finish();return;}
        closed=true;
        Packages.server.quest.MapleQuest.getInstance(picked[0]).RestoreLostItem(cm.getPlayer(),picked[2]);
        cm.sendOk(cm.haveItem(picked[2])?picked[4]:"物品未能放入背包，请稍后重试。");
        finish();return;
    }
    if(stage=="menu"){
        if(seasonalChoice && selection==choices.length){
            if(!seasonalAvailable()){finish();return;}
            closed=true;cm.openNpc(npcId,"christmas_quests");return;
        }
        if(selection<0 || selection>=choices.length || selection!=Math.floor(selection)){finish();return;}
        picked=choices[selection];
        if(picked[1]==2){
            if(!missingItem(picked)){finish();return;}
            stage="recover";cm.sendYesNo(picked[3]);return;
        }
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
