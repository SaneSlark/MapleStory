/* ============================================================
   自动生成NPC任务接线脚本 - 重新生成会被覆盖
   NPC: 2111001
   覆盖任务: 3304, 3306, 3315, 3316, 3348, 3354, 3355, 3356, 3357, 9879
   ============================================================ */
importPackage(net.sf.odinms.client);

var status = -1;

function start() {
    status = -1;
    qfresh = true;
    action(1, 0, 0);
}

function action(mode, type, selection) {
    if (qQuestAction(mode, type, selection)) return;
    cm.sendOk("……");
    cm.dispose();
}


/* CMS client Quest.wz Check/QuestInfo/Say; server validates requirements and applies Act rewards. */
var qstatus=-1, qactive=false, qfresh=false, qchosen=null, qchoices=[];
var qdata=[[3304, 1, "卡帕莱特披风", "你来是想加入卡帕莱特吗？不知道你来之前是否对卡帕莱特有所了解。卡帕莱特虽然是研究炼金术的学派之一……但是不仅仅研究通过魔法制造新的物质，还进行生命和机械融合的相关研究。你真的想加入卡帕莱特吗？\\r\\n#b#L0#我想加入卡帕莱特。#l"], [3306, 0, "重新获取卡帕莱特披风", ""], [3306, 1, "重新获取卡帕莱特披风", "既然你把材料都拿来了，我会给你重新发放卡帕莱特披风……但是你要注意。卡帕莱特披风是证明卡帕莱特身份的重要的东西，而且附有特殊的魔法。以后绝对不能弄丢。重新制作只能每3天制作一次。"], [3315, 0, "麦麦德的考试", "你是……不久之前刚拿到#t1102136#的年轻炼金术士啊……有什么事吗？是研究的过程中需要帮助吗？嗯？失踪的炼金术士？失踪的炼金术士……的话……是#r#p2111002##k吧。关于他的事情，你知道得越少越好。他曾经做过非常危险的研究……\\r\\n#b#L0#即使知道危险也要追根究底不正是卡帕莱特的炼金术士应有的精神吗？#l"], [3315, 1, "麦麦德的考试", "#o7110301#已经都除掉了啊……我不是对你没有怀疑……不过至少证明了你不是蒙特鸠的人。这就足够了。反正想继续保密已经不可能了……那我就委托你去对#p2111002#进行调查吧。"], [3316, 0, "后街小贩的情报", "我并不完全信任你。不过正因为如此，我才能把这件事情托付给你。让你从和蒙特鸠和卡帕莱特任何一方都无关的第三者的视角来审视#p2111002#，对他希望的是什么，他的希望是正当的，还是错误的……作一个判断。"], [3348, 0, "为了卡帕莱特", "我一直都在等你。等你发现所有的真相……看来你很想知道手上那本#t4161034#的内容……好吧……说不定你真能挖掘出所有关于#p2111002#的、关于#m261000000#的所有真相。"], [3348, 1, "为了卡帕莱特", "来，快把#t4161034#给我……"], [3354, 1, "德朗博士的药", "……你为什么会来这里……什么？你见到了#p2111002#的思念？他提到了有关#p2111005#的药的事情……？"], [3355, 0, "人造人A的记忆", "琦尼的药……他是这么说的吧。虽然不知道你见到的那个#p2111002#是不是真的思念……即使是真的，在#p2111002#的实验室里也没有发现什么药。根本没人知道。不过……"], [3356, 1, "德朗博士是谁", "快过来。你去见过#p2111003#了吗？他那里有#p2111005#的药吗？……这就是他拿着的药？快给我看看。"], [3357, 0, "德朗博士和人造人A", "……原来如此。果然是这样。呼……这个药确实是为#p2111005#配制的药。吃了这个药，#p2111005#的病应该就能完全好起来。可以想象#p2111002#配制出了药之后会是怎么样的表情。可怜的人……"]];
var questOptionPages = {
    "3304:1": [["你来是想加入卡帕莱特吗？不知道你来之前是否对卡帕莱特有所了解。卡帕莱特虽然是研究炼金术的学派之一……但是不仅仅研究通过魔法制造新的物质，还进行生命和机械融合的相关研究。你真的想加入卡帕莱特吗？\r\n#b#L0#我想加入卡帕莱特。#l", 0, {}], ["哼。又有一个想加入被排斥的研究之路的人。不过光有勇气是无法加入卡帕莱特的。光有报告书是不够的。因为真正的能力无法通过文件来进行确认……我给你出几个题目，看看你有没有加入卡帕莱特的资格，你要好好地回答。\r\n#b#L0#好的。#l", 0, {}], ["卡帕莱特正在研究如何将机械转化为生命。研究的其中一环是制造各种形态的机器人，像洛伊德、氯化洛伊德之类的东西。好，问题是……是机器人运动的动力源是使用哪种矿石的呢？\r\n#L0# #黑暗水晶#l\r\n#L1#银#l\r\n#L2#召回石#l\r\n#L3#锂#l", 3, {"0": "黑暗水晶的性质和机械不相配。那是需要人类的力量持续进行控制的矿石。所以不是正确答案。", "1": "错了。银是可以刻印特殊的魔法，具有发动魔法的特殊力量的原石。虽然在机器人身上也经常使用，但是是用来进行魔法控制，而不是用作动力。", "2": "召回石是用于召唤对象的东西。不是能用作机器人的动力源。但是里面蕴含的魔力太少了。因此不是正确答案。"}], ["使用锂作为原动力的机器人是使用魔法阵控制的。要想创建控制机器人的魔法阵，应该参考什么书呢？如果你曾经学习过炼金术的知识，这是最基本应该知道的东西。\r\n#L0# #b汉斯的基础魔力式整理#l\r\n#L1#鲁碧的魔法入门#l\r\n#L2#简的猴子也能看懂的初学者炼金术！#l\r\n#L3#阿尔卡斯特的炼金术魔法式整理<基础篇>#l", 0, {"1": "鲁碧的书虽然是本好书，但是太难，刚刚迈进炼金术门槛的人很难读懂。所以不是正确答案。", "2": "那个叫简的小姑娘写的书与其说是学问书籍，不如说是小说或者日记……这不是正确答案。", "3": "错了。阿尔卡斯特的书当然写得很不错，但是写这本书的时候，卡帕莱特式的机械研究还没开始。"}], ["说出最早制造出可以漂浮的魔法石，完成飞行船的基础研究，证明魔力可以对生命力产生影响的伟大的炼金术士的名字。他曾经是玛加提亚炼金术协会的第3代会长……\r\n#L0# #b格里特#l\r\n#L1#金博士#l\r\n#L2#阿尔卡斯特#l\r\n#L3#巴缇#l", 2, {"0": "格里特……你知道他吗？他看上去好像不是那么了不起的人啊……不管怎样，不是他。", "1": "金博士……？那是人的名字吗？这个名字可真奇怪。不管怎样，也不是这个人。", "3": "巴缇？是你的女朋友吗？"}], ["……年轻人，你的聪明出乎我的意料。最后再问你一个问题……和蒙特鸠不同，卡帕莱特还研究并未为人所知的隐秘的学问。这样的研究会遇到很多困难。即使是这样，你还能保持卡帕莱特人的自信心，继续进行研究吗？\r\n#b#L0#当然可以。#l", 0, {}], ["呵呵……好的。从现在看是，你就是#b卡帕莱特的炼金术士了#k……希望你不管多么困难，都要全力投身到研究中去。"]],
    "3315:0": [["你是……不久之前刚拿到#t1102136#的年轻炼金术士啊……有什么事吗？是研究的过程中需要帮助吗？嗯？失踪的炼金术士？失踪的炼金术士……的话……是#r#p2111002##k吧。关于他的事情，你知道得越少越好。他曾经做过非常危险的研究……\r\n#b#L0#即使知道危险也要追根究底不正是卡帕莱特的炼金术士应有的精神吗？#l", 0, {}], ["……呼……要是那么说的话我也没办法。不过，我不能告诉你所有关于#p2111002#的事情。你没有知道的资格，我这个协会会长也没有说的资格……没有人真正了解那个家伙所做的事情。也没办法知道。\r\n#b#L0#装作不知道，以此掩盖真实是没有用的。#l", 0, {}], ["……话是没错。不，你说的对。也许到了该揭示真实的时候了……这样的话就需要一个去做这件事情的人……但是并不是说我这就必须告诉你关于德朗博士的事情。你要证明自己是可信任的。如果可以的话，我再告诉你关于#p2111002#的事情。"]]
};
var optionPages, optionPage;
function showQuestOptionPage() {
    var row = optionPages[optionPage];
    if (row.length == 1) {
        qstatus = 1;
        cm.sendYesNo(row[0]);
    } else {
        qstatus = 3;
        cm.sendSimple(row[0]);
    }
}
function qQuestAction(mode,type,selection) {
    if (!qactive) {
        if (!qfresh || mode!=1) return false;
        qfresh=false; qchoices=[];
        var menu="";
        for(var i=0;i<qdata.length;i++) {
            var d=qdata[i], state=cm.getQuestStatus(d[0]);
            var quest=Packages.server.quest.MapleQuest.getInstance(d[0]);
            if ((d[1]==0 && quest.canStart(cm.getPlayer(),cm.getNpc())) || (d[1]==1 && state==1)) {
                menu+="\r\n#L"+qchoices.length+"#"+(d[1]==0?"[接受] ":"[完成] ")+d[2]+"#l";
                qchoices.push(d);
            }
        }
        menu+=lostMenu(qchoices);
        if(qchoices.length==0) return false;
        if(typeof qOrigAction=="function") menu+="\r\n#L"+qchoices.length+"#其他服务与对话#l";
        qactive=true; qstatus=0; cm.sendSimple(menu); return true;
    }
    if(mode!=1) { qactive=false; qfresh=false; cm.dispose(); return true; }
    if(qstatus==0) {
        if(selection==qchoices.length && typeof qOrigAction=="function") {qactive=false;return false;}
        if(selection!=Math.floor(selection) || selection<0 || selection>=qchoices.length) { cm.dispose(); return true; }
        qchosen=qchoices[selection]; qstatus=1;
        optionPages = questOptionPages[qchosen[0] + ":" + qchosen[1]];
        if (optionPages) {
            optionPage = 0;
            showQuestOptionPage();
        } else {
            cm.sendYesNo(qchosen[3] || qchosen[2]);
        }
        return true;
    }
    if (qstatus == 3) {
        var row = optionPages[optionPage];
        if (selection != row[1]) {
            var reply = row[2][selection];
            if (reply) cm.sendOk(reply);
            qactive = false;
            cm.dispose();
            return true;
        }
        optionPage++;
        showQuestOptionPage();
        return true;
    }
    if(qstatus==1) {
        qstatus=2;
        if(qchosen[1]==2){recover(qchosen);return true;}
        var q=Packages.server.quest.MapleQuest.getInstance(qchosen[0]);
        if(qchosen[1]==0) {
            if(q.canStart(cm.getPlayer(),cm.getNpc())) { cm.startClientNpcQuest(qchosen[0]); return true; }
        } else {
            if(q.canComplete(cm.getPlayer(),null)) { cm.completeClientNpcQuest(qchosen[0]); return true; }
            else cm.sendOk("任务条件尚未完成，请查看任务栏中的物品和狩猎要求。");
        }
        cm.dispose(); return true;
    }
    cm.dispose(); return true;
}

// Recover only the native start item of an active delivery.
var lostRows=[[3357, 2, 4031738, "你把#t4031738#弄丢了？幸好卡帕莱特的炼金术士捡到了交给了我……但是你要好好保管。这是非常重要的药。"]];
function lostReady(row){
    if(cm.getNpc()!=2111001 || cm.getMapId()!=261000020 || cm.getQuestStatus(row[0])!=1 || cm.haveItem(row[2]))return false;
    var storage=cm.getPlayer().getStorage();
    if(storage!=null){
        var it=storage.getItems().iterator();
        while(it.hasNext())if(it.next().getItemId()==row[2])return false;
    }
    return true;
}
function lostMenu(list){
    var menu="";
    for(var j=0;j<lostRows.length;j++){
        var row=lostRows[j];
        if(!lostReady(row))continue;
        menu+="\r\n#L"+list.length+"#补领#t"+row[2]+"##l";
        list.push(row);
    }
    return menu;
}
function recover(row){
    if(lostReady(row)){
        if(cm.canHold(row[2],1)){
            Packages.server.quest.MapleQuest.getInstance(row[0]).RestoreLostItem(cm.getPlayer(),row[2]);
            cm.sendOk(cm.haveItem(row[2])?"请收好#t"+row[2]+"#。":"未能补领，请稍后重试。");
        }else cm.sendOk("请在其他栏留出一个空位。");
    }
    cm.dispose();
}
