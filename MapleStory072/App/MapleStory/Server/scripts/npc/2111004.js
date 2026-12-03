/* ============================================================
   自动生成NPC任务接线脚本 - 重新生成会被覆盖
   NPC: 2111004
   覆盖任务: 3322, 3323, 3325, 3326, 3328, 3335, 3339, 3340, 3349, 10098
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
var qdata=[[3322, 0, "琵丽雅的银坠饰", "您这是……有什么事情吗？您是来询问有关#p2111002#那个孩子的事情的吧？我不想再谈关于他的任何事情了！对他一点都不了解，就在那里说三道四的话……我不想听。\\r\\n#b#L0#我见到了#p2111002#。也和他说过话。#l"], [3322, 1, "琵丽雅的银坠饰", "这是……这上面雕刻的图案是雪原玫瑰。#p2111002#第一次送给我的花……雕刻着雪原玫瑰的银坠饰……以前#p2111002#说要送给我的……您能在#p2111002#的家里发现这个……看样子您真的和他见过面。"], [3323, 0, "琵丽雅的担忧", "啊啊……怎么办呢……这种时候要是他在就好了……怎么办才好呢……"], [3325, 1, "藏有月光的瓶子", "啊……您好。旅行者……见到#p2012018#了吗？啊，这就是给孩子配的药啊。还有信……很久没有和弟弟联系，觉得很对不起他。真是太好了……现在有了药，应该能松一口气了。"], [3326, 0, "琦尼的秘密", "啊，您是……前些时间为#p2111005#去配药的旅行者啊。真是谢谢您。不过……\\r\\n#b#L0##p2111005#怎么样了？#l"], [3328, 1, "妖精的藏有阳光的瓶子", "旅行者……您从#p2012018#那里回来了吗？啊……这就是#p2012018#配的药啊。真是辛苦您了……您帮了我这么多的忙，真是太感谢您了。"], [3335, 1, "雪原玫瑰", "……您有什么事情吗？这个……花？是#t4031695#啊……这是很名贵的花，您为什么要送给我啊……嗯？您说是#p2111003#的礼物？"], [3339, 0, "德朗博士的地下书库", "就算是#p2111002#真犯下了什么罪刑，我也不在乎。因为我对他的爱，不会因为他是个罪犯就有所改变。绝对不会……能帮我调查一下\\r\\n#b#L0# #p2111002#吗？#l"], [3340, 0, "秘密书的钥匙", "去地下书库看过了吗？我都好久没去了，那里肯定早就乱得不成样子了……您在那里难道没有发现什么吗？\\r\\n#b#L0#发现了一本奇怪的书。#l"], [3349, 0, "为了琵丽雅", "啊……终于来了。在#p2111002#的家里发现什么了吗？他到底想要的是什么……有没有发现什么线索啊？"], [3349, 1, "为了琵丽雅", "这个笔记本……是#p2111002#失踪前使用过的……笔记本？啊啊……真是太感谢了！只要有这个，就能明白#p2111002#的真实想法了？"]];
var questOptionPages = {
    "3322:0": [["您这是……有什么事情吗？您是来询问有关#p2111002#那个孩子的事情的吧？我不想再谈关于他的任何事情了！对他一点都不了解，就在那里说三道四的话……我不想听。\r\n#b#L0#我见到了#p2111002#。也和他说过话。#l", 0, {}], ["……你是和#p2111002#之前认识的人吗？看起来不像啊……#p2111002#失踪已经很久了。你什么时候，在哪里见到#p2111002#的呢？\r\n#b#L0#我是根据#p2111006#的回忆，看到了过去的影像……#l", 0, {}], ["我不知道你在说些什么……请不要再说关于他的话了。您难道不是假装好意，但是却想让他变成罪人吗？我没办法相信您的话！如果您想让我相信您，就拿出证据来。"]],
    "3326:0": [["啊，您是……前些时间为#p2111005#去配药的旅行者啊。真是谢谢您。不过……\r\n#b#L0##p2111005#怎么样了？#l", 0, {}], ["还是不见好……刚开始好像有点效果，但是不久又回到了老样子……哈……旅行者。您能再帮我一次吗？"]],
    "3339:0": [["就算是#p2111002#真犯下了什么罪刑，我也不在乎。因为我对他的爱，不会因为他是个罪犯就有所改变。绝对不会……能帮我调查一下\r\n#b#L0# #p2111002#吗？#l", 0, {}], ["#m261000000#一带没有可以证明#p2111002#的清白的人。如果您愿意对#p2111002#进行调查的话，我们当然是欢迎之至。请一定帮我们弄清楚在#p2111002#身上到底发生了些什么？"]],
    "3340:0": [["去地下书库看过了吗？我都好久没去了，那里肯定早就乱得不成样子了……您在那里难道没有发现什么吗？\r\n#b#L0#发现了一本奇怪的书。#l", 0, {}], ["你说什么？一本有洞的书？那么多的书，我从来都没翻开看过，所以也不知道还有这么一本书。这本书说不定就是解开#p2111002#之谜的线索。不过，有什么东西能刚好和那个洞配上呢……\r\n#b #L0##b放入金币好像正合适。#l\r\n#L1# 把你的拳头放进去正好合适。#l\r\n#L2# 放枚药丸进去好像蛮合适的。#l\r\n#L3#放 #t4031744#进去似乎比较合适。#l", 3, {"0": "金币？这个……我只有些纸币，没有硬币啊……", "1": "您这是在开玩笑吧？呵呵呵……真是一位有趣的游客！", "2": "德朗博士曾经是卡帕莱特的炼金术士，说不定那本书就是用来放置什么丹药的。"}], ["你说……#t4031744#？#p2111002#亲手制作的#t4031744#，说不定还真可能就是这本书的钥匙呢。不过那可是德朗博士留下来的唯一的东西……不过要解开德朗博士的谜团，也顾不得许多了。我会把#t4031744#给你的，你可一定要把#p2111002#给调查清楚啊。"]]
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
