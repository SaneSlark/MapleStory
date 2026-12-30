/*
	This file is part of the OdinMS Maple Story Server
    Copyright (C) 2008 Patrick Huy <patrick.huy@frz.cc>
		       Matthias Butz <matze@odinms.de>
		       Jan Christian Meyer <vimes@odinms.de>

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU Affero General Public License as
    published by the Free Software Foundation version 3 as published by
    the Free Software Foundation. You may not use, modify or distribute
    this program under any other version of the GNU Affero General Public
    License.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU Affero General Public License for more details.

    You should have received a copy of the GNU Affero General Public License
    along with this program.  If not, see <http://www.gnu.org/licenses/>.
*/
/*
-- Odin JavaScript --------------------------------------------------------------------------------
	Keeny - Magatia (GMS Like)
-- Version Info -----------------------------------------------------------------------------------
    1.1 - Shortened by Moogra
	1.0 - First Version by Maple4U
---------------------------------------------------------------------------------------------------
*/

function greeting() {
    cm.sendOk("玛加提亚的人几乎都是炼金术士，大家都专心研究炼金术，所以这里总是很安静。");
    cm.dispose();
}

// Quest.wz Say + native Check/Act. 3331 ends here per Say/1 and QuestInfo.
// Use the actual Check/Act counts for 3329 and 3330.
var entries=[
[3329, 0, "琦尼的洛伊德研究", ["您好？您是冒险家吗？我是#m261000000#的炼金术士#p2111005#。哎？您说我不像炼金术士？您不要因为我年纪小就看不起我。我虽然不是正式的炼金术士，但是却有着不输给正式炼金术士的实力哦！", "听说妖精学习炼金术，很多都觉得很奇怪。为什么啊？最重要的是学习自己喜欢的东西，难道不是吗？研究炼金术真的很有意思耶！", "最近我在进行#b#o5110301##k的研究。#o5110301#是卡帕莱特的炼金术士制造的机器人，真的很有意思哦。但是……实际上，因为这件事情我碰到了一点困难……所以，您能帮助我进行#p2111005#的研究吗？"], ["请您帮我从#o5110301#身上搜集#b80个#k#b#t4000364##k吧。如果能研究#o5110301#内部的复杂的电线的话，应该可以更容易地理解#o5110301#的整体构造。", "如果被蒙特鸠的其他炼金术士叔叔知道的话，他们一定不会让我研究#o5110301#的，所以您一定要帮我保密哦！那就拜托您了！"], "咦？看来您好像很忙的样子。难道也是因为研究？那就让我们一起研究吧！", "请先完成任务条件。"],
[3329, 1, "琦尼的洛伊德研究", ["哇！#b80个#t4000364##k您都搜集齐了！哇~您真了不起！有了这些的话，我应该很快就能知道#o5110301#的构造了。真的真的非常感谢！"], [], "", "呜呜……您好像还没搜集到#b80个#t4000364##k啊？#t4000364#是研究#o5110301#必须要有的东西。"],
[3330, 0, "琦尼的氯化洛伊德研究", ["啊！您是之前帮助我进行#o5110301# 的那位冒险家！见到您真高兴！多亏您我现在完全掌握了#o5110301#的构造。不过……最近我进行的其他研究中又需要别的材料……您能再帮我一次吗？"], ["哇！真是谢谢您！那就请您帮我搜集#b160个#k#r#o5110302##k的#b#t4000365##k吧。#o5110302#是在#o5110301#基础上研制的更高级的机器人。大多都带着的动力源。", "如果能研究连接#o5110302#的动力源和动体之间的#t4000365#的话，应该能知道在传达力量的时候最大限度地减少损耗的方法。"], "唉。您很忙吗？那就没办法了。呜呜……让我上哪里去找#t4000365#啊？", "请先完成任务条件。"],
[3330, 1, "琦尼的氯化洛伊德研究", ["哇！是#t4000365#耶，#t4000365#！真是谢谢您！有了这些，我就能精确地分析#o5110302#的能量传导方法了！"], ["哦，对了。#p2111005#拜托您做的事情一定要和其他炼金术士叔叔们保密。实际上我是向蒙特鸠的叔叔们学习的炼金术。机器人的研究是卡帕莱特的研究内容。如果被叔叔们知道的话，会狠狠地教训我的。所以一定要保密！说好了哦？"], "", "呜呜……#b160个#t4000365##k还没搜集到吗？您和#r#o5110302##k战斗起来也很吃力吗？"],
[3331, 0, "琦尼的D．洛伊研究！！！", ["哇！是亲切的冒险家！您好吗？多亏了您我才能完美地对#o5110301#和#o5110302#进行研究。真的真的非常感谢。所有的一切都是托您的福！\r\n#b#L0#你的劲头可真不小啊。#l", "嗯？嘿嘿嘿。当然啦！#p2111005#进行研究是有原因的。所以……您能不能再帮我一次啊？"], ["哇！真的吗，冒险家？真开心！那就请您帮我搜集#r#o7110300##k的#b破烂的机器心脏#k吧。那是非常强悍的家伙，我还担心怎么才能弄到呢。有您这样既强悍又勇敢的人帮我……真是太幸运了！"], "也是……您已经帮了我这么多次了……不能再帮一次忙吗？那这次我只好自己想办法了。", "请先完成任务条件。"],
[3331, 1, "琦尼的D．洛伊研究！！！", ["您把破烂的机器心脏带回来了吗？哇……真是了不起！您已经帮了我这么多次，这次又帮我找到了破烂的机器心脏……这段时间我能一直毫不费心地进行研究，全是托您的福！真是谢谢您了。您真是帮了我的大忙了。"], ["机器人的研究绝对不容易，但是想到您帮助我的恩惠，我也绝对不会放弃，一直会继续下去。这样坚持下去的话，应该总有一天能完成#b#p2111003#的愿望#k吧？", "#p2111003#是个机器人。不过不是#o5110301#那样不能思考的人偶，而是和人类很接近的机器人……但是他想要成为人类。", " #p2111003#是个非常诚实善良的好人。虽然他不是人类，但就和人类一样。而且……#p2111005#希望可以帮助#p2111003#实现愿望。", "啊，如果您能从#o7110300#那里弄到更多的#t4000362#的话，就帮我多搜集一些吧。因为完全地进行分解研究之后如果再需要进行研究，就需要新的#t4000362#。因此，如果又有#t4000362#的话，请在3天之后给我。进行一次需要3天时间，所以请在这之后给我！"], "", "您没能弄到#b#t4000362##k吗？#r#o7110300##k非常强悍，您搜集的时候一定要小心。"],
[3333, 1, "给琦尼的礼物", ["嗯？你有话要和#p2111005#说吗？咦……这是什么？哇！这不是#t4031693#吗？真漂亮！……但是您这是……要把它送给#p2111005#吗？", "啊哈。原来是#p2111003#的礼物啊。嘿嘿嘿嘿。我一直想要的东西……他是怎么知道的？是您帮忙制作的……真是谢谢您。我实在太高兴了。"], ["哎呀。得赶紧去向#p2111003#道声谢才行！"], "", "嗯？您有话要和#p2111005#说吗？"],
[3357, 1, "德朗博士和人造人A", ["您好，冒险家！嗯？这是什么啊？看上去像是药……嗯？是#p2111001#大人让您交给#p2111005#的药吗？他说吃了这个我的身体就会恢复健康？哇……真的非常感谢！"], ["等我身体好了之后我就能好好进行研究了吧？真开心啊。我要努力研究，总有一天我要让#p2111003#变成人类！"], "", "啊？冒险家？您找#p2111005#有什么事吗？"],
[3363, 0, "法兰肯研究1", ["您好，冒险家！这段时间您还好吧？多亏您的帮忙，我的机器人研究才能取得这么大的进展。继续这样下去的话，应该很快就能取得好的成果。但是……冒险家。您知道犹泰这个人吗？", "琦尼虽然不是很清楚，但是据说他是过去玛加提亚非常有名的炼金术士。虽然很多炼金术士都说他的坏话……但是研究不能带有偏见，不是吗？不管他是怎么样的一个人。", "事实上，我听说他制造出了叫做法兰肯洛伊德的机器人。据说是和人类非常接近的机器人。如果能够研究那种机器人的话，应该可以更快地实现让人造人A变成人类的愿望……您能帮帮我吗？"], ["啊！真是太好了！很多人一听到犹泰的名字就皱起了眉头，我还以为没有人愿意帮我呢。您能帮我真是太让人高兴了。那就请你去找到犹泰，然后转达琦尼的请求好吗？", "现在没有人知道犹泰在什么地方。因为玛加提亚的其他炼金术士们都很讨厌他……但是听说玛加提亚村里的什么地方有人在寻找犹泰，请您通过他们找到犹泰。"], "啊……您也不喜欢犹泰吗？其他的炼金术士都很讨厌他，我也不能请他们帮我……", "请先完成任务条件。"],
[3364, 1, "法兰肯研究2", ["冒险家！谢谢您！您见到犹泰了吗？啊……？这就是法兰肯洛伊德的设计图？真了不起。您见到犹泰了啊！"], ["哇……粗看一下就知道是非常精巧复杂的洛伊德的设计图。那位名叫犹泰的人，果然是了不起的炼金术士。而且人也很亲切……嘿嘿嘿。什么时候我得当面向他表示感谢才行。", "也很感谢您。您帮了我这么多次忙……嘿嘿。真的非常感谢。为了人造人A，还有心帮助我的人，我的研究一定要取得成功！"], "", "您还没见到#b犹泰#k吗？呜呜……虽然很多人都说他不好，但是琦尼相信他应该不是那么坏的人。"]
];
var choices=[],picked=null,page=0,closed=false,started=false;
function finish(){closed=true;cm.dispose();}
function valid(){return cm.getNpc()==2111005 && cm.getMapId()==261000000;}
function ready(row){
    var q=Packages.server.quest.MapleQuest.getInstance(row[0]);
    return row[1]==0?q.canStart(cm.getPlayer(),cm.getNpc()):q.canComplete(cm.getPlayer(),cm.getNpc());
}
function start(){
    if(started||closed)return;
    started=true;
    if(!valid()){finish();return;}
    var menu="";
    for(var i=0;i<entries.length;i++){
        var row=entries[i];
        if(row[1]==0?!ready(row):cm.getQuestStatus(row[0])!=1)continue;
        menu+="#L"+choices.length+"#"+(row[1]==0?"[接受] ":"[完成] ")+row[2]+"#l\r\n";
        choices.push(row);
    }
    if(!choices.length){closed=true;greeting();return;}
    cm.sendSimple(menu+"#L"+choices.length+"#其他对话#l");
}
function show(){
    var before=picked[3];
    if(page>=before.length)cm.sendNext(picked[4][page-before.length]);
    else if(before[page].indexOf("#L0#")>=0)cm.sendSimple(before[page]);
    else if(page==before.length-1)cm.sendYesNo(before[page]);
    else cm.sendNext(before[page]);
}
function action(mode,type,selection){
    if(closed)return;
    if(!started||!valid()){finish();return;}
    if(mode!=1){
        if(mode==0 && picked && page==picked[3].length-1 && picked[5])cm.sendOk(picked[5]);
        finish();return;
    }
    if(!picked){
        if(selection==choices.length){closed=true;greeting();return;}
        if(selection!=Math.floor(selection)||selection<0||selection>=choices.length){finish();return;}
        picked=choices[selection];
        if(!ready(picked)){cm.sendOk(picked[6]);finish();return;}
        show();return;
    }
    if(page<picked[3].length && picked[3][page].indexOf("#L0#")>=0 && selection!=0){finish();return;}
    if(++page<picked[3].length+picked[4].length){show();return;}
    if(!ready(picked)){finish();return;}
    closed=true;
    if(picked[1]==0)cm.startClientNpcQuest(picked[0]);
    else cm.completeClientNpcQuest(picked[0]);
}
