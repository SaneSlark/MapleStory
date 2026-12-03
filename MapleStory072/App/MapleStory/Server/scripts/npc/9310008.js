// CMS numeric NPC entry; one implementation under its original script name.
function start(){cm.openNpc(cm.getNpc(), "auction_services");}
function action(mode,type,selection){cm.dispose();}

// Keep the original service and route client tasks at this NPC.
var serviceStart=start, serviceAction=action;
var questDialogue=(function(){
// CMS072 client-backed ordinary quest entry. Native checks/actions own all rewards.
var npcId=9310008, maps=[701000000], entries=[[4101, 1, "杨叔叔的介绍", ["敬礼！找我有什么事吗？是#b#p9310010##k介绍您来得？请给我介绍信，我看一下。"], "连#b#t4031288##k都没有就来找我？", ["我得确认一下介绍信。待会儿你再和我搭话，我会告诉你详细情况。"], {}, []], [4102, 0, "资格证明", ["敬礼！现在上海因为暴躁的家畜捣乱，非常危险。所以杨叔推荐你来拯救这场危机。", "但是，仅凭#b#p9310010##k给的介绍信，还不能完全相信您有守卫这里的能力。你可以证明你有能力守卫这里吗？"], "击退#r#o9600005##k和#r#o9600006##k，向#b#p9310008##k证明我的能力吧。\n\n#t4000191# #b#c4000191#/100#k\n#t4000192# #b#c4000192#/100#k", ["最近家畜变得很暴躁，不仅破坏庄稼，还会袭击居民。击退变得暴躁的#r#o9600005##k和#r#o9600006##k，并带回#b#t4000191##k和#b#t4000192##k #b各100个#k作为证据吧。如果能够完成的话，我们就相信你。"], {}, []], [4102, 1, "资格证明", ["（啪啪啪！）真是了不起啊。居然能打败那些暴躁的家畜……"], "击退#r#o9600005##k和#r#o9600006##k，作为证据带#b#t4000191##k和#b#t4000192##k #b各100个#k吧。", ["我相信你有充分的能力来守卫上海。待会儿和我搭话，我会告诉你一个秘密。"], {}, []], [4103, 0, "秘密任务", ["这件事情是机密，任何人都不知道此事。你可以保守这个秘密并执行任务吗？"], "带着#b#t4031289##k去找#b#p9310004##k，并打败#r#o9600009##k吧。\n得到#t4031227#的话，回去找#p9310008#。\n\n#t4031227# #b#c4031227#/1#k", ["事实上，这个地方有条存活了千年的#r#o9600009##k。那个蜈蚣有操纵家畜的超能力。他利用那个超能力让家畜捣乱，所以我们警方抓住了那个蜈蚣，并把它隔离了。", "但是之后家畜们的捣乱并没有停止，经过调查才知道，#r#o9600009##k的超能力是源自#b#t4031227##k。但是仅凭我们的力量无法拿到#b#t4031227##k。", "带着我给您的#b#t4031289##k去找#b#p9310004##k，击倒#r#o9600009##k之后，再把#b#t4031227##k拿给我们吧。敬礼！"], {}, []], [4103, 1, "秘密任务", ["终于把那恐怖的#r#o9600009##k击退了，而且也把#b#t4031227##k带过来了。该怎么报答你拯救上海的大恩呢……"], "带着我给您的#b#t4031289##k去找#b#p9310004##k，击倒#r#o9600009##k之后，再把#b#t4031227##k拿给我们吧。", ["多亏你帮忙，上海才得以平安。非常感谢。也希望您旅途愉快。请走好。"], {}, []]], greeting="有什么事吗？";
var choices=[], picked=null, page=0, stage="menu", closed=false, started=false, origin=-1, rewardIndex=-1;
function finish(){closed=true;cm.dispose();}
function validPlace(){
    return cm.getNpc()==npcId && maps.indexOf(cm.getMapId())>=0 && (origin<0 || origin==cm.getMapId());
}
var supplyRecovery=[[4103, 2, 4031289, "丢了我给您的#b#t4031289##k？我再给您一张，以后不要再丢了。"]];

    function supplyIsMissing(recovery){
        if(!validPlace() || cm.getQuestStatus(recovery[0])!=1 || cm.haveItem(recovery[2]))return false;
        var storage=cm.getPlayer().getStorage();
        if(storage!=null){
            var stored=storage.getItems().iterator();
            while(stored.hasNext())if(stored.next().getItemId()==recovery[2])return false;
        }
        return true;
    }

    function recoverSupply(){
        if(!supplyIsMissing(picked)){finish();return;}
        var item=picked[2];
        if(!cm.canHold(item,1)){
            cm.sendOk("请先在其他栏留出一个空位。");
            finish();return;
        }
        Packages.server.quest.MapleQuest.getInstance(picked[0]).RestoreLostItem(cm.getPlayer(),item);
        cm.sendOk(cm.haveItem(item) ? "#t"+item+"#已补领。" : "补领失败，请稍后重试。");
        finish();
    }

    function ready(){
    var q=Packages.server.quest.MapleQuest.getInstance(picked[0]);
    return picked[1]==0 ? q.canStart(cm.getPlayer(),cm.getNpc()) : q.canComplete(cm.getPlayer(),cm.getNpc());
}
function start(){
    if(closed || started)return;
    started=true;
    if(!validPlace()){started=false;return;}
    origin=cm.getMapId();
    var menu="";
    for(var i=0;i<entries.length;i++){
        var d=entries[i],q=Packages.server.quest.MapleQuest.getInstance(d[0]);
        if((d[1]==0 && q.canStart(cm.getPlayer(),cm.getNpc())) || (d[1]==1 && cm.getQuestStatus(d[0])==1)){
            menu+="\r\n#L"+choices.length+"#"+(d[1]==0?"[接受] ":"[继续] ")+d[2]+"#l";
            choices.push(d);
        }
    }

    for(var j=0;j<supplyRecovery.length;j++){
            var recovery=supplyRecovery[j];
            if(supplyIsMissing(recovery)){
                menu+="\r\n#L"+choices.length+"#补领#t"+recovery[2]+"##l";
                choices.push(recovery);
            }
        }
        cm.sendSimple(greeting+"\r\n"+menu+"\r\n#L"+choices.length+"#拍卖服务#l");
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
    if(stage=="menu"){
        if(selection==choices.length){started=false;serviceStart();return;}
        if(selection<0 || selection>=choices.length || selection!=Math.floor(selection)){finish();return;}
        picked=choices[selection];
            if(picked[1]==2){
                if(!supplyIsMissing(picked)){finish();return;}
                stage="recover";cm.sendYesNo(picked[3]);return;
            }
        if(!ready()){cm.sendOk(picked[4] || "任务条件尚未完成，请查看任务栏中的要求。");finish();return;}
        stage="before";page=0;showBefore();return;
    }
    if(stage=="recover"){recoverSupply();return;}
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

    return {start:start, action:action, active:function(){return started;}};
})();
start=function(){
    questDialogue.start();
    if(!questDialogue.active())serviceStart();
};
action=function(mode,type,selection){
    if(questDialogue.active())questDialogue.action(mode,type,selection);
    else serviceAction(mode,type,selection);
};
