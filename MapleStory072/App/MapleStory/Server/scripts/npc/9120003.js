var state=0,chosen=-1,done=false;
var names=["装备栏","消耗栏","装饰栏","其它栏","现金栏"];
function start(){state=0;done=false;var text="请选择要清空的背包栏：\r\n";for(var i=0;i<names.length;i++)text+="#L"+i+"#"+names[i]+"#l\r\n";cm.sendSimple(text);}
function action(mode,type,selection){
    if(done)return;
    if(mode!=1){done=true;cm.dispose();return;}
    if(state==0){if(selection<0||selection>=names.length){done=true;cm.dispose();return;}chosen=selection;state=1;cm.sendYesNo("确认删除"+names[chosen]+"中的所有物品？");return;}
    done=true;cm.deleteItem(chosen+1);cm.sendOk("清理完成。");cm.dispose();
}

// Keep the original service and route client tasks at this NPC.
var serviceStart=start, serviceAction=action;
var questDialogue=(function(){
// CMS072 client-backed ordinary quest entry. Native checks/actions own all rewards.
var npcId=9120003, maps=[801000000], entries=[[4306, 0, "蘑菇神龛的提灯", ["真是为难啊。那边，你，如果不忙，可以帮帮我吗？不用担心，虽然有些麻烦，但不难。"], "因发生烦人的事儿而抱怨的#p9120003#。因为#m801000000#使用的#t4000222#有鬼附体。……这个应该不算烦人的事儿，算可怕的事儿吧…… 听#p9120003#的，击退了#b#o9400011# 100只#k，找出#b#t4000222##k给他。\n\n#o9400011# #r#a43061##k \n#i4000222##t4000222# #b#c4000222#/50", ["感谢你答应我的请求。最近在村庄使用的灯出了些问题。#t4000222#有鬼附体。嗯？不用怕，没什么大惊小怪的。只要击退#b#o9400011# 100只#k，找可以在村庄使用的#b#t4000222# 50个#k就可以了。怎么样？简单吧？"], {}, []], [4306, 1, "蘑菇神龛的提灯", ["恩，不错…… 击退了一些#o9400011#啊。怎么样？没想象中那么可怕吧？"], "看来还没完成啊。快去击退#b#o9400011##k100只，找50个#b#t4000222##k 给我们吧。", ["谢谢。没有#t4000222#，晚上很黑，挺危险的。村里的人也可能会伤着，挺需要#t4000222#的。非常感谢。"], {}, []], [4307, 0, "击退亡灵", ["你！就是你！你现在可能急需指点…… 不想听听吗？"], "#p9120003#说你周边有很多#o9400003#。打了个寒颤…… 得赶快击退#b#o9400003# 100只#k。\n\n#o9400003# #r#a43071#", ["你最近有没有觉得脖子发酸，腰疼，腿脚无力，全身乏力呢？再怎么吃红药也缺体力，再怎么吃蓝药也觉得没有帮助？没有这种感觉？应该有吧？得有啊？", "你疲劳是因为#o9400003# ！有#o9400003#附体！要马上击退它！来，快击退#b#o9400003# 100只#k！"], {}, []], [4307, 1, "击退亡灵", ["噢噢！看来击退所有敌人了。"], "#p9120003#说你周边有很多#o9400003#。打了个寒颤…… 得赶快击退#b#o9400003# 100只#k。\n\n#o9400003# #r#a43071#", ["好……  看不到#o9400003#，可以放心了。是不是真的？不相信我就算了。"], {}, []], [4308, 0, "水怪的黄瓜", ["嗯，据说这次是#t4000223#大丰收…… 不过其他地的#t4000223#碰都不碰，专偷这个地的#t4000223#啊…… 怎么办呢，罪犯肯定是那个家伙…… 你，如果方便的话，可以帮我抓偷#b#t4000223##k的小偷吗？"], "#p9120003#说田里丢的只有#b#t4000223##k，犯人应该是#b#o9400012##k。他还托付我击退#o9400012# 100只后找#t4000223# 50个给他。喜欢#t4000223#的怪兽？真是奇特啊…… \n\n#o9400012# #r#a43081##k \n#i4000223##t4000223# #b#c4000223#/50", ["噢噢，感谢你帮忙。罪犯肯定是#b#o9400012##k。它们非常喜欢#t4000223#。因为这个地产的#t4000223#特别好吃，它们一直在盯着。肯定是它们偷走的。击退#b#o9400012# 100只#k后，找#b#t4000223# 50个#k给我吧。"], {}, []], [4308, 1, "水怪的黄瓜", ["噢噢！在水怪吃光#t4000223#之前，找回#t4000223#了！"], "#t4000223#还没找齐吗？嗯…… 就算击退所有#o9400012#，如果找不回#b#t4000223##k也没用啊……", ["可以用找回的#t4000223#做可口的美食了！感谢！"], {}, []], [4309, 0, "击退蓝色蘑菇", ["这里，#m800000000#，很久以前就以盛产蘑菇而闻名。#m800000000#四季长青，非常适合蘑菇生长。我们已经习惯了与各式各样的蘑菇一同生活。蘑菇已经成为我们村庄特别重要的一员。", "可以说蘑菇就是这个村庄的象征。不仅仅是生存手段。不过最近，周边的蘑菇都有些不大对劲…… 你看起来很强，能帮帮我们吗？"], "#m800000000# 周边的蘑菇中，有突然变异蘑菇#b#o9400205##k。因为它们，村庄受到了很大的破坏，#p9120003#请求我击退#o9400205#。据说#o9400205#在#b#m800010100##k。\n\n#o9400205# #r#a43091##k", ["噢噢，好。感谢。村庄周边有各式各样的蘑菇，其中有一种带蓝色的奇怪的蘑菇。和一般的蘑菇颜色不一样，应该是突然变异蘑菇。它们比一般的蘑菇强，并且性格也很暴躁。如果不击退它们，恐怕村庄就无法恢复和平。", "那家伙的名字是#b#o9400205##k。和其他蘑菇一样，有着可爱的面孔，但非常危险。要非常小心。"], {}, []], [4309, 1, "击退蓝色蘑菇", ["噢噢！居然击退了#o9400205#！那么强的家伙…… 因为它，村庄居民都不敢外出啊！"], "#m800000000# 周边的蘑菇中，有突然变异蘑菇#b#o9400205##k。因为它们，村庄受到了很大的破坏，#p9120003#请求我击退#o9400205#。据说#o9400205#在#b#m800010100##k。\n\n#o9400205# #r#a43091##k", ["你是真正强大的冒险家哦。我代表村庄向你表示感谢。如果不是你，真不知这个村庄会变成什么样。非常感谢，感谢。", "但据说#o9400205#不会完全消失…… 如果能每天帮我一次就好了…… 希望下次你也过来……"], {}, []]], greeting="你是来帮助附近村庄的吗？";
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

    cm.sendSimple(greeting+"\r\n"+menu+"\r\n#L"+choices.length+"#背包清理#l\r\n#L"+(choices.length+1)+"#进入昭和澡堂#l");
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
    if(stage=="bath"){
        var player=cm.getPlayer(), gender=player.getGender();
        closed=true;
        if(player.getEventInstance()==null && (gender==0 || gender==1)){
            // CMS072 in_bath compatibility path. The changing rooms lead to the original baths.
            cm.warp(gender==0 ? 801000100 : 801000200,0);
        }
        cm.dispose();return;
    }
    if(stage=="menu"){
        if(selection==choices.length+1){
            stage="bath";
            cm.sendYesNo("要前往昭和澡堂的更衣室吗？");
            return;
        }
        if(selection==choices.length){started=false;serviceStart();return;}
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
