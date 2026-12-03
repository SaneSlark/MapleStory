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

/**
-- Odin JavaScript --------------------------------------------------------------------------------
	Wiz the Librarian - Helios Tower <Library>(222020000)
-- By ---------------------------------------------------------------------------------------------
	Information
-- Version Info -----------------------------------------------------------------------------------
	1.0 - First Version by Information
---------------------------------------------------------------------------------------------------
**/

var status = 0;
var questid = new Array(3615,3616,3617,3618,3630,3633,3639);
var questitem = new Array(4031235,4031236,4031237,4031238,4031270,4031280,4031298);
var counter = 0;
var books;
var i;

function startBooks() {
	status = -1;
	actionBooks(1, 0, 0);
}

function actionBooks(mode, type, selection) {
	if (mode == -1) {
		cm.dispose();
	} else {
		if (mode == 1)
			status++;
		else
			status--;
		if (status == 0) {
			if(counter == 0) {
				books = "";
				for(i=0; i < questid.length; i++) {
					if(cm.getQuestStatus(questid[i]) == 2) {
						counter += 1;
						books += "\r\n#v"+questitem[i]+"# #b#t"+questitem[i]+"##k";
					}
				}
				if(counter == 0)
					counter = 99;
			}
			if(counter == 99) {
				cm.sendOk("#b#h ##k 您还没有回收的童话书.");
				cm.dispose();
			} else {
				cm.sendNext("让我看看.. #b#h ##k 你已回收#b"+counter+"#k 本童话书. 这是书的列表:"+books);
			}
		} else if (status == 1) {
			cm.sendNextPrev("图书馆已安定下来,多亏有你的帮助.");
		} else if (status == 2) {
			cm.dispose();
		}
	}
}
// CMS072 client-backed ordinary quest entry. Native checks/actions own all rewards.
var npcId=2040052, maps=[222020000], entries=[[3913, 1, "世赫拉的不安", ["欢迎来到#m222020000#。冒险岛的所有知识都在这里。您需要什"], "", [], {}, []], [3914, 0, "向威兹借书", ["#m260000000#的 #p2101008#，看来正处在困境中…… 居然有人可以讲那么多故事，真是让人惊叹啊！可能也有很多#m222020000#里没有的故事。故事书？可以借给您。", "但是…… 这赫丽奥斯塔图书馆有一个规定。借出一本书的话，一定要再补充一本书。所以探险家先生需要准备新的故事书…… 可以吗？"], "", ["找到不在这个图书馆的书很难。很高兴您答应这个请求。那么您回来之前，我把给#p2101008#的书先挑好吧…… 啊！还有更好的方法。", "把#b#p2101008##k知道的故事写成书不就可以了？那比找本书简单多了。看样子您急需要找书，这么做的话，您可以更快地把书交到她手中了。"], {}, []], [3915, 1, "世赫拉的故事书", ["您去了#p2101008#所在的#m260000000#了！一看肩膀上的沙子就知道。那么…… 这个就是以#p2101008#的故事编成的书？噢噢…… 果然，原来有这么多没被人发掘的宝藏哦。"], "#b#p2101008##k的故事书什么时候能拿到呢？我很想看看是什么样的故事……", ["那么，我去把送给#p2101008#的书拿来。我放哪儿了…… 请稍等好吗？"], {}, []], [3916, 0, "讲故事的人世赫拉", ["来，这里的书籍有些是#p2101008#不知道的，离沙漠很远的其他地区的故事合集。有很多故事，她可以安心待一段时间了。来，给你。"], "", ["在这么艰苦的日子，竟然还有人不断地讲有趣的故事…… 真是让人赞叹。到#b#m260000000##k之后，请告诉#b#p2101008##k，若日后被王妃释放，一定要来这#m222020000#。"], {}, []], [3919, 0, "回收小王子童话书1", ["这下…… 糟了。#p2101006#故事书因玩具城震荡波的影响，整个内容混在一起了。到底#p2101006#在哪儿…… 见到过#p2101006#吗？一个戴着长围巾，喜爱玫瑰的少年…… \r\n#L0# #b 好像在尼哈沙漠上见到过类似的少年哦？#l", "什么？尼哈沙漠上？那个喜爱玫瑰的少年是不是显得有些呆滞？噢噢！#p2101006#原来在那儿啊。但是…… 他和谁在一起呢？除了玫瑰没有其他人吗？ \r\n#L0# #b #p2101006#旁边没有其他人。#l", "啊……#p2101006#得在沙漠中遇到狐狸…… 果然童话书中的内容都混乱了。如果可以的话，您可以去#p2101006#那儿，把#p2101006#童话书收回吗？"], "", ["怎么做才能把#p2101006#的内容还原…… 我也不知道。怎么做才能给他找狐狸呢…… 您想办法给#b#p2101006##k找朋友吧。那样的话，童话书有可以被收回。"], {"0": {"options": [0], "correct": 0, "wrong": []}, "1": {"options": [0], "correct": 0, "wrong": []}}, []], [3920, 1, "回收小王子童话书2", ["您找到了#p2101006#童话书喔。#p2101006#怎么样？和狐狸在一起吗？你说要成为 #p2101006#的朋友，他就把#p2101006#童话书给了您？噢噢…… 童话书又找到了平衡。真是幸运。"], "还没有收回#b#p2101006# 童话书#k啊。观察#b#p2101006##k所需要的东西…… 只要找到这个就可以得到#p2101006# 童话书。", ["您成为了#p2101006#的狐狸，#p2101006#童话书才得以恢复原貌。非常感谢。#m222020000#也多少恢复了原样。"], {}, []]], greeting="欢迎来到赫丽奥斯塔图书馆。";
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
    if(choices.length==0){stage="books";startBooks();return;}
    menu+="\r\n#L"+choices.length+"#查看已回收的童话书#l";
    choices.push(null);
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
    if(!validPlace()){finish();return;}
    if(stage=="books"){actionBooks(mode,type,selection);return;}
    if(mode!=1){finish();return;}
    if(stage=="menu"){
        if(selection<0 || selection>=choices.length || selection!=Math.floor(selection)){finish();return;}
        picked=choices[selection];
        if(picked==null){stage="books";startBooks();return;}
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
