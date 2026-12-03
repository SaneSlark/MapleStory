// CMS072 Papulatus prerequisite. Native Check and Act own the exchange.
var npcId=2041023, maps=[220050300], entries=[[7104, 0, "裂缝的碎片", ["#p2041021#说到过为了堵住时空的裂缝需要收集一些必要裂缝的碎片吗？有好几种样子，但其中只有一个是有用的。可以帮我找到吗？"], "", ["裂缝的碎片.. 只有相当强大的怪物身上才拥有。正是他们穿过裂缝来到这里时，拿着裂缝的碎片。像#o8500001#那样通过裂缝来到这里的家伙们身上就会带有碎片。", "我所知道裂缝的形状有3个。如果能弄来那3种碎片，我可以用魔法找出#b#o8500001##k侵入时留下裂缝的碎片。", "可以在通过时空的裂缝与#o8500001#一同侵入的#b#o8141100##k和#b#o8143000##k身上得到。\\n请把下面3种各带来1个。\\n\\n#i4031176:#  #i4031177:# #i4031178:#"], {}, []], [7104, 1, "裂缝的碎片", ["我说过的#b#t4031179# #r3种#k都弄来了吗？其中哪一个跟#b时空的裂缝#k相吻合我自然能分辨出来，不用那么担心的看着我啦。"], "", ["在这里。#o8500001#侵入时从裂缝上掉下来的碎片是这个应该没错。带上#b#t4031179:##k去找#b#p2041021##k吧。他会告诉你下一步用这个应该怎么做的。"], {}, []]], greeting="可怜可怜我吧..";
entries.push([7107, 1, "遗失的裂缝碎片", ["怎么回事啊？我交给您的#t4031179#送给#p2041021#了吗？\r\n#L0# #b哦哦…那个…还没有见到#p2041021#，现在就去，哈哈；这段时间忙了一些，哈哈哈；#l\r\n#L1# 其实是... 把您给我的#t4031179#弄丢了。#l", "什么？！怎么会弄丢了呢！我交给您之后就应该马上送去给#b#p2041021##k的呀！那可是好不容易从危险的怪物手上拿到的呀；没办法… 只好把用来万一发生危险情形时备用的另外一个#b#t4031179##k交给您了。"], "", ["还有，我现在起说的话您一定要#r铭记在心#k。刚才我交给您的#b#t4031179##k，是在扭曲的时间之路深处幸运地捡到怪物丢掉的。简单的说，#r'如果这次也把#t4031179#弄丢，我也没有办法再帮您什么了'#k。所以，这次您一定要千万小心。", "没有时间了，现在立刻到#b#p2041021##k那里把#b#t4031179##k交给他吧。一定要记住，那个裂缝碎片是您的#r最后一次机会#k…祝您好运。"], {"0": {"options": [0, 1], "correct": 1, "wrong": []}}, []]);
entries.push([7105, 1, "遗失的裂缝碎片", ["从闵先生那里得到了联络。听说您把时空的裂缝碎片弄丢了？我可以特别为您送上我的时空的裂缝碎片。"], "", ["想知道我是怎么拥有这个裂缝碎片的吗？呵呵，那是秘～密。可以说是一种魔术吧！如果想看我变魔术的话随时都可以来找我。", "将人们的心合在一起本身就是非常了不起的魔术。呵呵呵……你想看其他魔术吗？想看其他魔术的话，可以随时来找我。"], {}, []], [7106, 1, "遗失的奖牌", ["从闵先生那里得到了联络。听说您把玩具城奖牌弄丢了？我可以特别为您送上我的徽章。"], "", ["想知道我是怎么拥有这个玩具城奖牌的吗？呵呵，那是秘～密。可以说是一种魔术吧！如果想看我变魔术的话随时都可以来找我。"], {}, []], [7109, 1, "帕普拉图斯的反击", ["哎呀~ 这位是谁啊!你就是及时处置 #o8500002#的那位冒险家吗!你来得正是时候! 我正好需要你的帮助! 什么事?来，到这儿来!  \\n\\n #i4031179# #t4031179#", "不久前我在动力室检查时发现了#t4031179#。 从这些东西侵入动力室看来， #o8500002#已经打破次元之壁，并侵入了钟塔! ", "既然您是曾经打败过 #o8500002#一次的冒险家先生，那么这次也不会很困难吧? 好,我拜托您再去动力室消灭 #o8500002#。 拜托您了!"], "", ["根据检查记录，几乎每天都会发现#t4031179#出现。 啊~ 次元之壁实在太薄弱了。 又发生这种事情。。。 这次虽然有你的帮助能够解决，但如果 #o8500002#再出现该怎么办呢。。。 又有谁来帮助我们消灭#o8500002#呢。。。"], {}, []]);
var choices=[], picked=null, page=0, stage="menu", closed=false, started=false, origin=-1, rewardIndex=-1;
function finish(){closed=true;cm.dispose();}
function validPlace(){
    return cm.getNpc()==npcId && maps.indexOf(cm.getMapId())>=0 && (origin<0 || origin==cm.getMapId());
}
function hasStoredOrCarried(itemId){
    var player=cm.getPlayer();
    if(player.getItemQuantity(itemId,false)>0)return true;
    var storage=player.getStorage();
    if(storage==null)return false;
    var items=storage.getItems().iterator();
    while(items.hasNext())if(items.next().getItemId()==itemId)return true;
    return false;
}
function ready(){
    var id=picked[0];
    if(id==7107 && (cm.getQuestStatus(7102)!=1 || hasStoredOrCarried(4031179)))return false;
    if(id==7105 && (cm.getQuestStatus(7103)!=1 || hasStoredOrCarried(4031179)))return false;
    if(id==7106 && (cm.getQuestStatus(7103)!=2 || hasStoredOrCarried(4031172)))return false;
    if(id==7109 && (cm.getQuestStatus(7103)!=2 || hasStoredOrCarried(4031179)))return false;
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
    if(choices.length==0){stage="greeting";cm.sendNext(greeting);return;}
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
    if(stage=="greeting"){finish();return;}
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
