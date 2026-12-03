/* Author: aaroncsn (MapleSea Like)
	NPC Name: 		Mike
	Map(s): 		Warning Street: Perion Dungeon Entrance(106000300)
	Description: 		Unknown
*/

// CMS072 client-backed ordinary quest entry. Native checks/actions own all rewards.
var npcId=1040000, maps=[106010100], entries=[[2018, 0, "迷宫入口的守卫兵，鲁克", ["嗯…等一会儿！你好象挺强壮的！我有一件事请你帮忙…我是个孝子，每年都要为我母亲做保健品，但是最近工作太紧张，没有时间啊。你可不可以帮我收集原料呢？"], "", ["好！今年我打算为我母亲做蛇酒。你可以收集100个#b#t4000034##k和10个#b#t4000042##k和1个#b#t2020000##k。#b#t2020000##k是餐后点心。你收集完的话，再来找我吧。"], {}, []], [2018, 1, "迷宫入口的守卫兵，鲁克", ["哦…你真的收集完了！有了这些原料我就能做非常好的蛇酒！这是很珍贵的，我不能送人。但是可以送你一点，等蛇酒做好你再来吧。一定要来呀，知道了吧？", "啊！你帮我收集了这么多的上好材料，我送你什么作为报答呢？对了！这附近有很多闪闪发光的东西，这是我这些天收集的，送给你，一定会对你有帮助的。"], "你能否收集100个#b#t4000034##k和10个#b#t4000042##k和1个#b#t2020000##k，我想给我母亲做蛇酒。如果可以的话，我就另外送你一样好东西。", ["你收好了吧？谢谢你帮我。我想赶紧回家给我妈妈看看看！再见~！"], {}, []], [2035, 0, "守卫兵鲁克的决心", ["啊！你是以前帮我收集做补品原料的人~ 不好意思…...蛇酒被我母亲都喝完了…嘿嘿！反正你。。。变成强得看不出啊！说不定你能赶上我吧！什么，那是很难实现的吧！哈哈哈~", "好！像你这么强壮的人肯定能够行。其实我也正在准备去冒险，老是在这里当守卫很无聊。为了准备装备我去访问了#m102000000#的#p1022004#，但是他说要做装备必须收集好多材料！我怎么才能收集那么多材料呢？", "我也想当像你一样的战士...你可不可以帮我收集#p1022004#说需要的那些材料？我也想自己收集，但是我的能力还不够。当然，我不会亏待你的。我会重重的答谢你！怎么样？这就叫互相帮助嘛。"], "", ["好！其实我想做一副好的手套。他说为了手套需要#b1个#t4031042#, 10个#t4011005#, 50个#t4000030#, 40个#t4003000#和3个#t4000046##k。对了！其中L只有妖精族才知道在哪里能找到。如果你能拿来这些材料，我就送你另外一样好东西！麻烦了～～"], {}, []], [2035, 1, "守卫兵鲁克的决心", ["哎哟！我没想到你真的能收集齐。好！只要我把这些材料给#p1022004#…呵呵...肯定能打造很好的手套！啊！对了，你这么热心的帮我，我要送你一个好东西。这是我家祖传头盔，说不定申德先生能够把它修理得更好一点。"], "你还没收集到做手套的材料吗？帮我去收集#b1个#t4031042#, 10个#t4011005#, 50个#t4000030#, 40个#t4003000#和3个#t4000046##k吧！至于#b#t4031042##k妖精族知道在哪里能找到。拜托你~", ["1个#b#t1002100##k收好了吧？谢谢你帮我。我的礼物肯定会给你的冒险带来不少帮助的，好好利用！那么，我去做手套了！"], {}, []]], greeting="发生了什么事？";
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
