function start(){qfresh=true;if(!qQuestAction(1,0,0)){cm.sendOk("请通过任务栏查看当前的新手任务。");cm.dispose();}}
function action(mode,type,selection){qQuestAction(mode,type,selection);}

/* CMS client Quest.wz Check/QuestInfo/Say; server validates requirements and applies Act rewards. */
var qstatus=-1, qactive=false, qfresh=false, qchosen=null, qchoices=[];
var qdata=[[1005, 1, "传递信件", ""], [1006, 0, "长老的回信", "这确实是#p2103#的信件！哦哦。。。谢谢你呀。我正在为没收到这封信担心呢！来！这是我的#b回信#k，把这封#b回信#k交给#p2103#吧。"], [1022, 0, "路卡斯可爱的女儿", "恩……你看起来还像个菜鸟冒险家，但逛得很悠闲啊。我的女儿还小而且胆子小，不能像你那样…… \\r\\n#b#L0# 有女儿吗？#l"], [1027, 1, "麦加的请求", "恩…… 你是谁？是#p12100#派来的？#p12100#为什么派你来？\\r\\n#b#L0# #p12100#想加工资？#l\\r\\n#L1# 因为逛彩虹岛的菜鸟冒险家增多，#p12100#一个人做有些困难。#l\\r\\n#L2# #p12100#说想和#p12000#对练，让我传话。#l"]];
var questOptionPages = {
    "1022:0": [["恩……你看起来还像个菜鸟冒险家，但逛得很悠闲啊。我的女儿还小而且胆子小，不能像你那样…… \r\n#b#L0# 有女儿吗？#l", 0, {}], ["有啊。是个很善良、漂亮的孩子。但是不久之前说想去看海去了#b#m60000##k，却无法回来。去的时候倒还好，回来的时候因为怕森林中的怪兽，不敢回。你能帮帮忙吗？"]],
    "1027:1": [["恩…… 你是谁？是#p12100#派来的？#p12100#为什么派你来？\r\n#b#L0# #p12100#想加工资？#l\r\n#L1# 因为逛彩虹岛的菜鸟冒险家增多，#p12100#一个人做有些困难。#l\r\n#L2# #p12100#说想和#p12000#对练，让我传话。#l", 1, {"0": "要加薪水？！麦加不可能说这些。你想用麦加的名义骗钱吗？！", "2": "……对练？麦加？虽然彩虹岛没有很强的人，但也不用向我这个老人申请对练啊……"}], ["恩…… 是#p12100#说的是吧？他是责任心很强的人，应该没有说谎。那得先救人啊。你可以给#b#m104000000##k的#b#p1002101##k传话吗？反正你也是顺路经过的人，去#b金银岛#k的路上帮我传话吧，我将不胜感激。"]]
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
