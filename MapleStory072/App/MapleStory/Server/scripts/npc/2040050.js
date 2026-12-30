var done=false,origin=-1,choices=null;
function close(){done=true;cm.dispose();}
function showMenu(text){choices=[];var match,pattern=/#L(-?\d+)#/g;while((match=pattern.exec(text))!=null)choices.push(Number(match[1]));cm.sendSimple(text);}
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
	Eurek the Alchemist - Multiple Place
-- By ---------------------------------------------------------------------------------------------
	Information
-- Version Info -----------------------------------------------------------------------------------
	1.0 - First Version by Information
---------------------------------------------------------------------------------------------------
**/

var status = 0;
var menu = "";
var set;
var makeitem;
var access = true;
var reqitem = new Array();
var cost = 4000;
var makeditem = new Array(4006000,4006001);
var reqset = new Array([[[4000046,20],[4000027,20],[4021001,1]],
						[[4000025,20],[4000049,20],[4021006,1]],
						[[4000129,15],[4000130,15],[4021002,1]],
						[[4000074,15],[4000057,15],[4021005,1]],
						[[4000054,7],[4000053,7],[4021003,1]]],
						
						[[[4000046,20],[4000027,20],[4011001,1]],
						[[4000014,20],[4000049,20],[4011003,1]],
						[[4000132,15],[4000128,15],[4011005,1]],
						[[4000074,15],[4000069,15],[4011002,1]],
						[[4000080,7],[4000079,7],[4011004,1]]]);

// CMS072 Quest.wz notebook dialogue. Leave the original service menu intact.
var notes=[[3341, 1, "德朗博士的秘密记事本", ["您……对于#p2111002#了解到了些什么了吗？他到底去了什么地方？为什么会突然消失……你找到线索了吗……那本书……那不就是#t4161031#的样子吗？让我小看一会#t4161031#，可以吧？"], [], "", 4161031], [3342, 0, "德朗博士的真实", ["#p2111002#所希望的……果然是这个。说什么有了喜欢的人，满心欢喜……又怎么能做出这么绝断的选择呢……#p2111002#所希望的东西，最后却不过是一场虚无。是爱情将#p2111002#慢慢逼上了绝路……", "稍等。这本笔记的后面还有很多东西。奇怪，看样子应该是炼金术……真不好意思，我能力有限，解读不出来了。除非……除非能找到能够解读这些隐藏部分的人…… "], ["能够解读笔记本中隐藏部分的人。这个人就是#b#p2020005##k。炼金术协会的三大会长之一。他肯定能帮你解读出其中的奥秘。"], "您要是不愿意，我也无话可说了…… ", 4161032], [3342, 2, "德朗博士的真实", ["听说你把#t4161032#给弄丢了。看你云游甚广，认识的人也很多，怎么就让你打听到了笔记本的下落呢？这可不是一件容易的事情，以后可一定小心不要再给弄丢了。"], [], "", 4161032]], note=null, notePage=0, noteMenu=false;
function noteReady(row){
    if(cm.getNpc()!=2040050 || cm.getMapId()!=origin || [105040300, 220000000, 211000000, 240000000].indexOf(origin)<0)return false;
    var q=Packages.server.quest.MapleQuest.getInstance(row[0]);
    if(row[1]==0)return q.canStart(cm.getPlayer(),cm.getNpc());
    if(cm.getQuestStatus(row[0])!=1)return false;
    if(row[1]==1)return q.canComplete(cm.getPlayer(),cm.getNpc());
    if(cm.haveItem(row[6]))return false;
    var storage=cm.getPlayer().getStorage();
    if(storage!=null){
        var it=storage.getItems().iterator();
        while(it.hasNext())if(it.next().getItemId()==row[6])return false;
    }
    return true;
}
function offerNote(){
    for(var i=0;i<notes.length;i++){
        var row=notes[i];
        if(!noteReady(row))continue;
        note=row;noteMenu=true;
        cm.sendSimple("#L90#"+["[接受] ","[完成] ","[补领] "][row[1]]+row[2]+"#l\r\n#L91#其他服务与对话#l");
        return true;
    }
    return false;
}
function showNote(){
    var pages=note[3];
    if(notePage<pages.length && pages[notePage].indexOf('#L0#')>=0)cm.sendSimple(pages[notePage]);
    else if(notePage<pages.length-1)cm.sendNext(pages[notePage]);
    else if(notePage==pages.length-1)cm.sendYesNo(pages[notePage]);
    else cm.sendNext(note[4][notePage-pages.length]);
}
function noteAction(mode,selection){
    if(mode!=1){
        if(mode==0 && !noteMenu && notePage==note[3].length-1 && note[5])cm.sendOk(note[5]);
        close();return;
    }
    if(noteMenu && selection==91){
        note=null;noteMenu=false;action(1,0,0);return;
    }
    if(!noteReady(note) || (noteMenu && selection!=90)){close();return;}
    if(noteMenu){noteMenu=false;showNote();return;}
    if(notePage<note[3].length && note[3][notePage].indexOf('#L0#')>=0 && selection!=0){close();return;}
    if(++notePage<note[3].length+note[4].length){showNote();return;}
    if(note[0]==3346 && note[1]==1 && !cm.canHold(4161034,1)){
        cm.sendOk("请在其他栏留出一个空位。");close();return;
    }
    if(note[1]!=1 && note[6] && !cm.canHold(note[6],1)){
        cm.sendOk("请在其他栏留出一个空位。");close();return;
    }
    done=true;
    if(note[1]==0)cm.startClientNpcQuest(note[0]);
    else if(note[1]==1)cm.completeClientNpcQuest(note[0]);
    else{
        Packages.server.quest.MapleQuest.getInstance(note[0]).RestoreLostItem(cm.getPlayer(),note[6]);
        cm.sendOk(cm.haveItem(note[6])?"请收好记事本。":"补领失败，请检查背包。");close();
    }
}
function start() {
    if(done || origin!=-1)return;
    done=false;origin=cm.getMapId();choices=null;status=0;menu="";access=true;reqitem=[];
	if(!offerNote())action(1, 0, 0);
}

function action(mode, type, selection) {
    if(done)return;
    if(mode!=1||cm.getMapId()!=origin){close();return;}
    if(note!=null){noteAction(mode,selection);return;}
    if(choices!=null){var allowed=choices;choices=null;if(!isFinite(selection)||Math.floor(selection)!=selection||allowed.indexOf(selection)<0){close();return;}}

	if(mode == -1 || (mode == 0 && (status ==1 || status == 2))) {
		close();
		return;
	}
	if(mode == 0) {
		cm.sendNext("没有足够的材料? 不用担心,其实还有许多方法来获取.");
		close();
	}
	if(mode == 1) {
		status++;
	}
	if(status == 0) {
		cm.sendNext("好了,只要有白色粉末就行.");
	} else if(status == 1) {
		showMenu("正如你所看到的,我只是一个流浪炼金术士,即使如此?我还是可以帮你做一些事情.你要我帮你做什么?\r\n\r\n#L0##b制作魔法石#k#l\r\n#L1##b制作召唤石#k#l");
	} else if(status == 2) {
		if(!isFinite(selection)||Math.floor(selection)!=selection||selection<0||selection>=makeditem.length){close();return;}
        set = selection;
		makeitem = makeditem[set];
		for(i=0; i < reqset[set].length; i++) {
			menu += "\r\n#L"+i+"##b #t"+reqset[set][i][0][0]+"# + #t"+reqset[set][i][1][0]+"##k#l";
		}
		showMenu(" #b#t"+makeitem+"##k 只有我能制造,而且我有5种方法制作这些 #t"+makeitem+"#. 你要选取哪种呢?"+menu);
	} else if(status == 3) {
		if(!isFinite(selection)||Math.floor(selection)!=selection||selection<0||selection>=reqset[set].length){close();return;}
        set = reqset[set][selection];
		reqitem[0] = new Array(set[0][0],set[0][1]);
		reqitem[1] = new Array(set[1][0],set[1][1]);
		reqitem[2] = new Array(set[2][0],set[2][1]);
		menu = "";
		for(i=0; i < reqitem.length; i++) {
			menu += "\r\n#v"+reqitem[i][0]+"# #b"+reqitem[i][1]+" #t"+reqitem[i][0]+"##k";
		}
		menu += "\r\n#i4031138# #b"+cost+" 金币#k";
		cm.sendYesNo("制作 #b5个 #t"+makeitem+"##k需要如下材料.其中大多数都可以通过打猎获取,所以你只要努力下就可以获取,你现在就想要么?\r\n"+menu);
	} else if(status == 4) {
        done=true;access=true;
		for(i=0; i < reqitem.length; i++) {
			if(!cm.haveItem(reqitem[i][0],reqitem[i][1]))
				access = false;
		}
		if(access == false || !cm.canHold(makeitem,5) || cm.getMeso() < cost) {
			cm.sendNext("请确认你是否已集齐材料,或是你的包裹窗已满");
		} else {
			cm.sendOk("这里是 #b#t"+makeitem+"##k. 好了,如果你还需要我的帮助,你还可以来找我.");
			cm.gainItem(reqitem[0][0],-reqitem[0][1]);
			cm.gainItem(reqitem[1][0],-reqitem[1][1]);
			cm.gainItem(reqitem[2][0],-reqitem[2][1]);
			cm.gainMeso(-cost);
			cm.gainItem(makeitem,5);
		}
		close();
	}
}
