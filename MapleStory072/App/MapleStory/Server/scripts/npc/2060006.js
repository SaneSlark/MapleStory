// CMS072 client-backed ordinary quest entry. Native checks/actions own all rewards.
var npcId=2060006, maps=[230000003], entries=[[8571, 1, "屈原的困境", ["找我有什么事？"], "只有修炼金丹才能解救屈原的灵魂，#b#m230000003##k的#b#p2060006##k知道修炼金丹在哪里。。。", ["要想知道#b#t4031952##k在哪儿吗？"], {}, []], [8573, 0, "给鲨鱼喂食", ["什么？是#b#p9330015##k的灵魂让你来找我的？什么#b#t4031952##k？啊哈~我知道了。我可以告诉你#b#t4031952##k在哪里，可是你必须帮我先找回被#b#o9410051##k偷走的我的宝物#b#t4031954##k，我就告诉你#b#t4031952##k在哪里。"], "只有找到#b#t4031954##k，#b#p2060006##k才能开口。", ["你真勇敢，等你找回了#b#t4031954##k，我就会详细的告诉你有关#b#t4031952##k的事情。"], {}, []], [8573, 1, "给鲨鱼喂食", ["#b#t4031954##k是我最重要的宝物，没有它我什么能量都没有。。。。"], "只有找到#b#t4031954##k，#b#p2060006##k才能开口。", ["谢谢你帮我找回了#b#t4031954##k，我这就告诉你如何能得到#b#t4031952##k。"], {}, []], [8572, 0, "修炼金丹的材料", ["既然你找回了#b#t4031954##k，我就告诉你#b#t4031952##k在#b#m222000000##k的#b#p2071000##k那里。但是你必须先收集全制作#b#t4031952##k的材料，最重要的是切记要变身成屈原的样子才行，要不然即使拿去材料也得不到#b#t4031952##k的。作为答谢我给你#b#t2210010##k。材料是以金木水火土为原理，要收集#b#t4010001##k2个，#b#t4010000##k2个，#b#t4000018##k10个，#b#t4000005##k10个，#b#t2022000##k2个，#b#t4000155##k30个，"], "材料很难找可是，只拿去材料是没用的，必须还要变身。。。\n\n#t4010001# #b#c4010001##k/2\n\n#t4010000# #b#c4010000##k/2\n\n#t4000018# #b#c4000018##k/10\n\n#t4000005# #b#c4000005##k/10\n\n#t2022000# #b#c2022000##k/2\n\n#t4000155# #b#c4000155##k/30\n", ["其他的材料就靠你自己的本事了，别忘了一定要变身后去找#b#p2071000##k，祝你好运。"], {}, []], [3075, 0, "海魔女卡勒塔", ["非常感谢您特地来到这里，有件事情想要拜托您。可以接受我的请求吗？"], "", ["谢谢，我要拜托您的是个人的私事，您却毫不犹豫的答应了，真是感激呀。我的男朋友叫做#b盖尔#k，他是个善良并且深爱大海的人。", "前些日子大海出现了异象，他为了调查而自愿加入深海探测队，前往大海探测异象去了。在刚去的时后有持续跟他联络过，但不久前跟他失去了联络。好担心他是不是发生什么意外了呀。可是深海并不是谁都可以下去的地方，我又无法下去找他，请您一定要帮助我…", "几天前从防具商人艾里亚斯那里得知，在深海入口处有一个叫做#b#p2060100##k的海魔女，听说她会用神奇的魔法帮人占卜，可以知道任何事情而且非常准。", "请帮我问海魔女#b盖尔#k究竟怎么了，您看起来很强，应该能见到她的。一切就拜托您了。"], {}, []], [3077, 1, "卡勒塔的占卜", ["您回来了啊，这么久没有您的消息，我正在焦虑的等待呢。您见到海魔女了吗？她是怎么说的？\r\n#L0# #b跟妳说一个不好的消息。海魔女占卜的结果，盖尔被不祥的黑雾围绕着，而且因为那团黑雾也看不到其它的东西...#l", "是吗... 他一定是发生了什么事情... 天啊…我这时候一定要冷静下来。要向谁求救呢？不管怎样，我得把这个消息先告诉村民们。"], "", ["感谢您帮助了我... 一路上真是辛苦您了，真不知该怎样谢谢您。这是我的一份心意，虽然不是很好，但希望您不要嫌弃。我还要马上和村民们商量这件事情了，那么，再见了。"], {"0": {"options": [0], "correct": 0, "wrong": []}}, []]], greeting="\u6b22\u8fce\u5149\u4e34\u6c34\u4e0b\u4e16\u754c\u52a8\u7269\u56ed\u3002\u6211\u662f\u52a8\u7269\u56ed\u7684\u5bfc\u6e38\u5999\u65af\u3002";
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
