/* 
	Schegerazade
	Palace Servant
*/


// CMS072 client-backed ordinary quest entry. Native checks/actions own all rewards.
var npcId=2101008, maps=[260000303], entries=[[3906, 1, "智由拉的姐姐", ["#p2101001#托我来宫殿给你问好。"], "", [], {}, []], [3907, 0, "姐姐的信", ["你好，探险家…… 想听#p2101008#的什么故事呢？\r\n#L0# #b #p2101001#的故事#l", "#p2101001#!? 探险家！您知道#p2101001#？！那孩子，现在还好吗？！吃得好吗…… 啊…… 您是因#p2101001#的请求而来到这里的吧…… 真是感谢您。这里头根本无法知道#p2101001#消息，一直都很担心。\r\n#L0# #b #p2101001#很担心你。#l", "也是。唯一的姐姐竟音讯全无…… 探险家，如果可以的话，可以告诉#p2101001#，我在这里一切安好吗？"], "", ["非常感谢。这里有封信，请传递给#b#p2101001##k。虽然看不到脸，但希望通过信来传递我的心。那就拜托您了……"], {"0": {"options": [0], "correct": 0, "wrong": []}, "1": {"options": [0], "correct": 0, "wrong": []}}, []], [3908, 1, "为姐姐准备的礼物", ["是上次传达#p2101001#祝福的探险家先生哦。怎么会再进宫里…… 什么，这是#t4000331#？因#p2101001#请求而来？", "原来如此。#p2101001#请求探险家先生的啊。那孩子也真是…… 他很善良吧？不会辜负小孩子的请求，您也是善良的人啊……"], "是上次那位传达#p2101001#的祝福的探险家啊……？来宫殿有什么事吗？来见王妃的话，得小心一些。", ["上次传递信息已经很感激了。这次又帮了大忙…… 真是感谢您。托您的福，给王妃讲故事的时候也会更加有力了。"], {}, []], [3913, 0, "世赫拉的不安", ["你好？探险家先生…… 您需要什么故事呢？雪山深处的怪兽的故事？海底里美丽村庄的故事？那遥远的森林深处，非人类其他种族的故事？\r\n#L0# #b 想听听你的故事。#l", "……我自己的故事？这个不是什么有趣的故事。一个很平凡的女孩，因为故事讲得好，被拉进宫内…… 带着恐惧，一直在讲新故事。\r\n#L0# #b 你怕什么？#l", "总有一天，我会把故事讲完，我怕到时候…… 安静地送回村庄，当然是最好的结局…… 但王妃会这么做吗？当然不会。在这之前得找新故事书…… 探险家先生，您可以帮我吗？"], "", ["探险家先生可能听说过了。冒险岛中书籍最多的地方，#m222020000#…… 那里肯定有我从没听说过的故事吧？", "听起来有些荒唐…… 但只好把希望寄托在#b#m222020000##k了。如果能从那边找到新故事书…… 可以再坚持一段时间。拜托您了，探险家先生，你去#b#p2040052##k那儿借书吧。"], {"0": {"options": [0], "correct": 0, "wrong": []}, "1": {"options": [0], "correct": 0, "wrong": []}}, []], [3914, 1, "向威兹借书", ["您去过#m222020000#了吧。那里的图书官员是什么样的人呢？他同意借书吗……？"], "", ["借出一本书，需要再补充一本书…… #m222020000#有这种规定喔。那么…… 好。我这里有已经写好的故事，把那个编成书籍就可以了。您可以过一会儿再过来吗……"], {}, []], [3915, 0, "世赫拉的故事书", ["快来吧，探险家先生…… 按您说的，我把这些故事编成书籍了。虽然看起来很不起眼，您可以把这个拿给#b#m222020000##k的#b#p2040052##k先生吗？"], "", ["非常感谢您…… 如果不是你帮忙，我肯定会一直在宫殿内忐忑不安。"], {}, []], [3916, 1, "讲故事的人世赫拉", ["快来吧，探险家先生…… 去了#m222020000#吗？……这就是那位馆长 #p2040052#先生给的那本书喔…… 非常感谢。有了这些书，我可以给王妃讲更多故事了。非常感谢……"], "还没去#m222020000#吗？距离不近，您最好抓紧时间。", ["我很羡慕您可以翻过那遥远的#m220000000#到#m222020000#旅游…… 什么时候我可以摆脱这个鸟笼，成为旅行者#p2101008#呢。希望有一天可以与弟弟一起旅游……"], {}, []]], greeting="国王和王后最近真是又专横又苛刻。我只有每周日或者家人来看我时才能见到他们。但他们和我一样穷，也急需金币……不知为什么，提古恩就是不让穷人进宫。";
var choices=[], picked=null, page=0, stage="menu", closed=false, started=false, origin=-1, rewardIndex=-1;
entries.push([3934, 1, "拥有短剑的女子", ["你好，探险家先生…… 我不知您是怎么进入宫殿的，但一定要小心。"], "什么？还没进宫吗？王妃的宝物仓库只有宫内的人才知道。没有信心的话，放弃吧。", [], {}, []]);
entries.push([3935, 0, "呃拉斯卡的考验", ["快来吧，探险家先生…… 想听什么故事呢？\r\n#L0##b长得像猫眼的宝物的故事#l\r\n#L1#沙漠的热气制成的宝物的故事#l\r\n#L2#拥有天空的力量的宝物的故事#l", "#t4031574#... 那是拥有天空的力量的宝石。受到阳光照射时最为美丽的宝石…… 不过现在躺在没有阳光的宫殿深处，只有通过隐藏的路才能到达的宝物仓库。#t4031574#... 她 #e#b静静地睡在没有阳光的暗暗的灯火之下。#k#n"], "", ["对于#t4031574#来说，这个宫殿和她太不协调了。听到特殊组织可以拯救她，我好高兴。"], {"0": {"options": [0, 1, 2], "correct": 2, "wrong": []}}, []]);
var stories=["长得像猫眼的宝石…… 那是猫眼石。拥有迷惑人的魔力的宝石，是最适合美女的宝石。拥有猫眼石的话，可以迷惑任何人。是想迷惑某人的人最想得到的宝石。", "那是沙漠的心脏。太阳的热情制造的沙漠的结晶。知道吗？紫色是高贵的象征…… 坚硬而美丽的它的名字是锂。"];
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
                if(picked[0]==3935)cm.sendOk(stories[selection]);
                else if(answer.wrong.length>0)cm.sendOk(answer.wrong.join("\r\n"));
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
