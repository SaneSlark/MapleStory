var done=false,origin=-1;
function close(){done=true;cm.dispose();}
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

/* Arwen
	Victoria Road: Ellinia (101000000)
	
	Refining NPC: 
	* Moon/Star Rocks
	* Special: Black Feather - Flaming Feather + Moon Rock + Black Crystal
	* Only available to Lv. 40+
*/

importPackage(net.sf.odinms.client);

var status = 0;
var selectedItem = -1;
var item;
var mats;
var matQty;
var cost;
var qty = 1;
var equip = false;

function start() {
    origin=cm.getMapId();
	status = -1;
	action(1, 0, 0);
}

function action(mode, type, selection) {
    if(done)return;
    if(mode!=1||cm.getMapId()!=origin){close();return;}

	if (mode == 1)
		status++;
	else
		close();
	if (status == 0 && mode == 1) {
		if (cm.getLevel() >= 40) {
			var selStr = "我只做极其#r稀有#k的物品#b"
			var options = new Array("提炼月石","提炼星石","创造黑羽毛");
			for (var i = 0; i < options.length; i++){
				selStr += "\r\n#L" + i + "# " + options[i] + "#l";
			}
				
			cm.sendSimple(selStr);
		}
		else
		{
			cm.sendOk("不，我不知道你在说些什么");
			close();
		}
	}
	else if (status == 1 && mode == 1) {
		selectedItem = selection;
		var itemIDs = new Array(4011007,4021009,4031042);
		var matIDs = new Array(new Array(4011000,4011001,4011002,4011003,4011004,4011005,4011006), new Array(4021000,4021001,4021002,4021003,4021004,4021005,4021006,4021007,4021008),
			new Array(4001006,4011007,4021008));
		var matQtySet = new Array(new Array(1,1,1,1,1,1,1),new Array(1,1,1,1,1,1,1,1,1),new Array(1,1,1));
		var costSet = new Array(10000,15000,30000);
		
		item = itemIDs[selection];
		mats = matIDs[selection];
		matQty = matQtySet[selection];
		cost = costSet[selection];
		
		if (selection == 2) {
			equip = true;
			cm.sendNext("... #t" + item + "#? 我有一段时间未做那些当中的一个…给我一秒钟刷新我的记忆… ");
		}
		else {
			equip = false;
			cm.sendGetNumber("我很熟悉 #t" + item + "#, 那些您要我做多少",1,1,100);
		}
	}
	else if (status == 2 && mode == 1) {
		if(selection!=Math.floor(selection)||selection<1||selection>100){close();return;}
        qty = selection;
		var prompt = "您要我做 "
		
		if (equip) {
			qty = 1;
		}
			
		if (qty == 1) {
			prompt += "#r #t" + item + "##k？"
		}
		else {
			prompt += qty + " #t" + item + "#s?";
		}
		 
		 prompt += " 只有那些毅力不倒的人有可能拥有，只要你能收集到地上#r所有的金属#k，我会帮制作，我相信你可以做到。#b";
		
		if (mats instanceof Array){
			for(var i = 0; i < mats.length; i++){
				prompt += "\r\n#i"+mats[i]+"# " + matQty[i] * qty + " #t" + mats[i] + "#";
			}
		}
		else {
			prompt += "\r\n#i"+mats+"# " + matQty * qty + " #t" + mats + "#";
		}
		
		if (cost > 0)
			prompt += "\r\n#i4031138# " + cost * qty + " 金币";
		
		cm.sendYesNo(prompt);
	}
	else if (status == 3 && mode == 1) {
		var complete = true;
        done=true;
        if(typeof qty!="number"||qty!=Math.floor(qty)||qty<1||qty>100||typeof cost!="number"||cost<0||cost*qty>2147483647||!isFinite(cost*qty)||typeof item!="number"){close();return;}
        if(!cm.canHold(item,qty)){cm.sendOk("请先为制作成品留出足够的背包空间。");close();return;}
		
		if (cm.getmeso() < cost * qty)
			{
                complete=false;
				cm.sendOk("对不起,制作东东可不是是免费的.")
                close();return;
			}
			else
			{
				if (mats instanceof Array) {
					for(var i = 0; complete && i < mats.length; i++)
					{
						if (matQty[i] * qty == 1){
							if (!cm.haveItem(mats[i]))
							{
								complete = false;
							}
						}
						else {
							var count = 0;
							var iter = cm.getChar().getInventory(Packages.client.inventory.MapleInventoryType.ETC).listById(mats[i]).iterator();
							while (iter.hasNext()) {
								count += iter.next().getQuantity();
							}
							if (count < matQty[i] * qty)
								complete = false;
						}					
					}
				}
				else {
					var count = 0;
					var iter = cm.getChar().getInventory(Packages.client.inventory.MapleInventoryType.ETC).listById(mats).iterator();
					while (iter.hasNext()) {
						count += iter.next().getQuantity();
					}
					if (count < matQty  * qty)
						complete = false;
				}
			}
			
			if (!complete) 
				cm.sendOk("我抱歉，但是我需要那些项目做您要的项目.");
			else {
				if (mats instanceof Array) {
					for (var i = 0; i < mats.length; i++){
						cm.gainItem(mats[i], -matQty[i] * qty);
					}
				}
				else
					cm.gainItem(mats, -matQty * qty);
					
				if (cost > 0)
					cm.gainMeso(-cost * qty);
				
				cm.gainItem(item, qty);
				cm.sendOk("明智地使用它.");
			}
		close();
	}
}

var craftStart=start, craftAction=action, usingCraft=false;
var ewennDialogue=(function(){
// CMS072 client-backed ordinary quest entry. Native checks/actions own all rewards.
var npcId=1032100, maps=[101000000], entries=[[2017, 0, "艾温的玻璃鞋", ["几天前我去#m102000000#的时候，路上遇到了全身冒火的怪物。那时我丢失了我贵重的#b玻璃鞋#k…...这是我珍藏很久的东西。真想把它找回来……", "我们妖精族非常喜欢闪闪发光而美丽的东西，虽然你们人类觉得不那么贵重，但是对我来说这是非常重要的。我真不想求人类，但是……还是请你帮我吧……"], "", [], {}, []], [2017, 1, "艾温的玻璃鞋", ["哎呀...！那个闪闪发光的东西就是我丢的玻璃鞋呀…...！你…...可以把那个鞋子还给我吗？求你了！"], "你好象还没找到我的玻璃鞋吧！在#m102000000# 周围出没的全身都是火焰的怪物抢走了我的玻璃鞋。一定要帮我找到啊…拜托你…", ["我送你这个只有我们妖精族能做的特别的物品。那是非常贵重的，所以你要把它用在重要的事情上。再见…"], {}, []]], greeting="需要制作物品，或是找我谈谈玻璃鞋？";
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
    if(!validPlace()){started=false;finish();return;}
    origin=cm.getMapId();
    var menu="";
    for(var i=0;i<entries.length;i++){
        var d=entries[i],q=Packages.server.quest.MapleQuest.getInstance(d[0]);
        if((d[1]==0 && q.canStart(cm.getPlayer(),cm.getNpc())) || (d[1]==1 && cm.getQuestStatus(d[0])==1)){
            menu+="\r\n#L"+choices.length+"#"+(d[1]==0?"[接受] ":"[继续] ")+d[2]+"#l";
            choices.push(d);
        }
    }
    cm.sendSimple(greeting+"\r\n"+menu+"\r\n#L"+choices.length+"#制作物品#l");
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
        if(selection==choices.length){usingCraft=true;craftStart();return;}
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

    return {start:start, action:action};
})();
start=function(){usingCraft=false;ewennDialogue.start();};
action=function(mode,type,selection){
    if(usingCraft)craftAction(mode,type,selection);
    else ewennDialogue.action(mode,type,selection);
};
