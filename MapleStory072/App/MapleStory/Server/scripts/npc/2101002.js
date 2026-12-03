/*
	This file is part of the OdinMS Maple Story Server
    Copyright (C) 2008 Patrick Huy <patrick.huy@frz.cc> 
                       Matthias Butz <matze@odinms.de>
                       Jan Christian Meyer <vimes@odinms.de>

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU Affero General Public License version 3
    as published by the Free Software Foundation. You may not use, modify
    or distribute this program under any other version of the
    GNU Affero General Public License.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU Affero General Public License for more details.

    You should have received a copy of the GNU Affero General Public License
    along with this program.  If not, see <http://www.gnu.org/licenses/>.
*/

/* 	Eleska
	Ariant
	Created by Cody(shotdownsoul) - www.flowsionms.net
	
*/


function start() {
    qfresh = true;
    if (qQuestAction(1, 0, 0)) return;
	cm.sendOk ("不想遇到危险的话，就离我远点。");
}

function action() {
    if (qQuestAction(arguments[0], arguments[1], arguments[2])) return;
	cm.dispose()
}
/* AUTO-QUEST-BEGIN */
/* CMS client Quest.wz Check/QuestInfo/Say; server validates requirements and applies Act rewards. */
var qstatus=-1, qactive=false, qfresh=false, qchosen=null, qchoices=[];
var qdata=[[2124, 1, "沙子图团的补给品", ""], [2126, 1, "沙子图团的补给品！", ""], [3934, 0, "拥有短剑的女子", "……为什么这么盯着我呢？如果不转移视线的话，他会认为我在找茬吧…… 什么？沙子图团？你怎么知道这个名称？你是王妃的奸细吗？\\r\\n#L0##b#p2101000#告诉我墙壁的事，我是看到上面的字找到了您。#l"], [3935, 1, "呃拉斯卡的考验", "……你……拿到了#t4031574#。真是没有想到啊…… 了不起。你这种实力…… 完全有资格成为沙子图团员……"], [3936, 0, "呃拉斯卡的沙子图团", "我以为是外来人靠着稚气想进入沙子图团…… 对不起。是我低估你了。想进入沙子图团吗？那再考验你一次吧。"], [3936, 1, "呃拉斯卡的沙子图团", "拿来了两个#t4011008#啊。只能在阿里安特找到的宝石是非常坚硬，不好加工的。一旦加工就能长期保持形状。外表看起来和玻璃一样脆弱，但事实上比钻石还要坚硬。"]];
var questOptionPages = {
    "3934:0": [["……为什么这么盯着我呢？如果不转移视线的话，他会认为我在找茬吧…… 什么？沙子图团？你怎么知道这个名称？你是王妃的奸细吗？\r\n#L0##b#p2101000#告诉我墙壁的事，我是看到上面的字找到了您。#l", 0, {}], ["...#p2101000#？那孩子老是做那些没用的事儿。很高心你帮沙子图团做事，但是怎么能托付这么重要的事呢…… 那么，你为什么来这儿？想得到什么呢？\r\n#L0##b我想加入沙子图团。#l", 0, {}], ["真是好笑。你一个外来人对#m260000000#一无所知，凭什么加入沙子图团？你知道王妃吗？你可以从王妃的宝物仓库偷到宝物吗？如果你有这种能力和勇气的话，我认可你。"]]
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
/* AUTO-QUEST-END */
