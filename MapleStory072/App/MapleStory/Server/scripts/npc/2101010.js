// CMS072 client-backed ordinary quest entry. Native checks/actions own all rewards.
var npcId=2101010, maps=[260000201], entries=[[3937, 0, "沙子图团的身份", ["你就是 #p2101011#, #p2101003#, #p2101002#他们所提到的人啊。你通过了所有团员的考验。我就给你讲讲#m260000000#的故事吧。", "#m260000000#是漂流在尼哈沙漠的游牧民族所建立的国家。虽然是贫瘠的沙漠，但因为有绿洲和#t4011008#，成为了交易中心。#t4011008#是只有在沙漠才能制造的特别的矿石。价格很昂贵，是让#m260000000#富有的主要资源。", "但是看看这些村子。#m260000000#看起来一点都不富有。理由只有一个，因为王妃。自称精灵的王妃非常奢侈，残忍。#m260000000#居民所交的所有税金都被她花在买宝石上。怎么样？对#m260000000#有所了解了吧。"], "", ["再转转#m260000000#，感受这里的气氛吧。如果下定决心加入沙子图团，再来找我吧。"], {}, []], [3937, 1, "沙子图团的身份", ["准备好成为沙子图团员，为了#m260000000#，为了#m260000000#的居民们，与王妃战斗吗？"], "", ["从今往后，你是真正的沙子图团员。欢迎将并肩作战的战友。"], {}, []], [3938, 0, "第一个任务", ["成为沙子图团员，但没任务，很无聊是吗？这次有一个任务，是把王妃买的丝绸调走…… 我想把这个任务交给你。怎么样？能做吗？"], "", ["直接把王妃的东西拿过来太危险了，我们计划了其他方法。宝物由村子外的商人交给警卫#p2101004#，再拿给王妃，你就装成 #p2101004#，把东西拿过来。怎么样？不是个好方法吗？", "从#m101000000#的魔法师那儿拿到了变身药。但如果想变成特定人物的话，还需要一样东西。他的头发。所以你去把#b#p2101004#的头发#k弄过来。那样就可以马上制 #p2101004# 变身药。"], {}, []], [3938, 1, "第一个任务", ["噢噢，这就是#p2101004#的头发……嗯？好像不是头发啊？什么？胡子？…… 反正都是毛，应该没有问题。要制变身药，需要一定时间，请稍等。"], "嗯…… 还没找到#p2101004#的头发啊。只要一根就行了。不管什么方法，什么手段，拿过来就行。", [], {}, []], [3940, 0, "完成任务！", ["噢，你来得正好。提干的变身药已经制出来了。快喝#p2101004#变身药去#b#p2101013##k那儿，拿回丝绸吧。和王妃交易丝绸的那个商人，在#b#m260010600##k。"], "", ["变身为#p2101004#时，是不能攻击别人的。若使用不当，用掉你的技能的话，会被别人发现的。而且受到攻击的时候，变身药会失效。记住，不能与#p2101013#发生战斗。", "变身药的持续时间是#b1小时#k。这段时间内#b不能攻击任何人，不能被任何人攻击，顺利地从#k #p2101013#那儿拿到丝绸，并安全地回到这里。这样就算成功了。"], {}, []], [3940, 1, "完成任务！", ["噢噢，你来了。拿到#p2101013#的丝绸了吗？"], "嗯…… 还没拿到#b#t4031571##k吗？只要有那个，#m260000000#的居民在一段时间内可以衣食无忧了。", ["好。虽然是王妃的手下，但毕竟是#m260000000#的百姓，比起与他们战斗抢下宝物，这个方法好多了。"], {}, []]], greeting="嗯……有何事？";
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
    if(canReplacePotion()){
        menu+="\r\n#L"+choices.length+"#补领提干的变身药#l";
        choices.push(null);
    }
    if(choices.length==0){stage="greeting";cm.sendNext(greeting);return;}
    cm.sendSimple(greeting+"\r\n"+menu);
}
function canReplacePotion(){
    return cm.getQuestStatus(3940)==1 && !cm.haveItem(2210005) && !cm.haveItem(4031571)
        && cm.getPlayer().getBuffSource(Packages.client.MapleBuffStat.MORPH)!=2210005;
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
    if(stage=="greeting"){finish();return;}
    if(stage=="menu"){
        if(selection<0 || selection>=choices.length || selection!=Math.floor(selection)){finish();return;}
        picked=choices[selection];
        if(picked==null){
            if(canReplacePotion() && cm.canHold(2210005,1)){
                Packages.server.quest.MapleQuest.getInstance(3940).RestoreLostItem(cm.getPlayer(),2210005);
                if(cm.haveItem(2210005))cm.sendOk("嗯？丢了#p2101013# 变身药？…… 你不是因为不想吃而故意扔掉了吧？不要担心。用#p2101013#的胡子，制了很多药，我可以再给你。");
            } else cm.sendOk("请确认变身已结束，并在消耗栏留出空间。");
            finish();return;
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
