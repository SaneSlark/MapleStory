// CMS072 client-backed ordinary quest entry. Native checks/actions own all rewards.
var npcId=2060100, maps=[230040001], entries=[[3075, 1, "海魔女卡勒塔", ["你竟然有办法来到这么危险的地方，真不知该说你是傻瓜还是有勇气呢？费尽千辛万苦来找我到底有什么事呢？\r\n#L0# #b想找您占卜，她想知道她男朋友发生了什么事情。#k#l", "又一个听信别人的话来找我的家伙。没有人能够预知未来，明白吗？未来的事还没发生，总是有一些傻瓜搞不清楚事实而来找我询问未来的事情。"], "", [], {"0": {"options": [0], "correct": 0, "wrong": []}}, []], [3076, 0, "卡勒塔的要求", ["不过... 虽然看不到那个人未来会发生什么事，却能看到那个人目前处在什么情况当中。其实你也是想知道这个才来找我的吗？看你的样子，好像是受人之托来这里的... 我说的没错吧？\r\n#L0# #b其实是... 受到#p2060006#之托为了得知盖尔目前的情况才来找你的。#l", "我就知道是这样。盖尔应该是几个月前潜入深海那群傻瓜当中的一名吧？那群傻瓜，一点都不知道深海的可怕，就潜到深海去了。虽然我曾经劝告过他们，却没有人把我的话听进去。既然你想知道他的情况，那就需要找来一些材料。这些都是很难找到的材料，说不定还会赔上性命。即使是这样你也想知道吗？"], "", ["要知道远方所发生的事情是一个非常有难度的咒语，可是如何找来所需的材料其实更加困难。如果拿来了不对的材料，失败的机率会很高。既然你那么想知道事情的真相，那就去找来这些材料吧。", "这个咒语需要三样材料。第一个是深海的幽灵#r#o8140600##k流出的#b#t4031256# 3个#k，第二个是细小而又在深海中游荡的#b#t4031251# 10个#k,由于 #t4031251#的体积过于细小，所以很难找到。不过沉在深海海底的箱子中偶尔能发现到它的踪迹。", "最后一个是#b#t4031253# 1个#k。这个是一种巨大而又栖息在深海洞穴某处的鱼在临死时发出的声音，想要找到那样的鱼相当困难，更何况那种鱼非常强大，因此想要杀掉牠也是很不容易的事啊。真不晓得你能不能办到呢?", "反正不管怎么说，如果把我刚才说过的材料都收集齐全的话。我就可以让你知道你想知道的事情。"], {"0": {"options": [0], "correct": 0, "wrong": []}}, []], [3076, 1, "卡勒塔的要求", ["你是不久前来过这里的那个人吧，我说的那些材料都弄到了吗？看你一副自信满满的表情，难道全部都收集到了？你竟然还能保住性命，真不简单。"], "呵呵呵…还在收集那些材料吗？那些东西可不是轻易就能找到的哦。如果担心性命的话现在放弃也不迟啦，怎么样？还不放弃吗?那就再告诉你一遍需要哪些材料吧，#b#t4031256# 3个, #t4031251# 10个, #t4031253# 1个#k。好好想一想吧，就算在这放弃也不会有人怪你的。", [], {}, []], [3077, 0, "卡勒塔的占卜", ["现在，只要将这些材料都放进铁罐里等待变色就可以了。你想知道谁的事情？\r\n#L0# #b是叫做盖尔的年轻人，就是参加深海探测队的那个人。#l", "噢... 出现了，看起来应该是不久以前发生的事情。出现了一个刻有图案的石头，还有一个山洞... 唔？... 那个令人感到不安的黑雾是什么？我也是头一次见到这个东西，黑色的雾正包围着他们一群人，带领着他们向山洞的更里面走去....走向更深更黑暗的地方…然后... 怎么消失了.... \r\n#L0# #b还有吗？还有别的吗？#l", "我能看到的只有这些了。虽然不知道发生了什么事情，不过有种不祥的预感。现在快把刚才的事情告诉那个托你来这里的人吧。"], "", ["我不知在这深海里活了多久，可是这种不安的感觉还是头一遭。也许即将会有什么不好的事情发生。告诉你这些也没什么关系，只是希望你能仔细地去想一想。使用占卜而知道所有事情并不一定是好的，有时后反而不如不要知道，尤其是那些不好的结果。"], {"0": {"options": [0], "correct": 0, "wrong": []}, "1": {"options": [0], "correct": 0, "wrong": []}}, []]], greeting="我不喜欢你们人类。";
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
    if(cm.getQuestStatus(6301)==1){
        menu+="\r\n#L"+choices.length+"#进入异空间#l";
        choices.push(null);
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
        if(picked==null){
            if(cm.getQuestStatus(6301)==1 && cm.haveItem(4000175)) cm.warp(923000000,0);
            else cm.sendOk("要进入异空间，请先准备好任务所需的道具。");
            finish();
            return;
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
