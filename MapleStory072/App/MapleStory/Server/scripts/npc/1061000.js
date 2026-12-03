var done=false,origin=-1,choices=null;
function close(){done=true;cm.dispose();}
function showMenu(text){choices=[];var match,pattern=/#L(-?\d+)#/g;while((match=pattern.exec(text))!=null)choices.push(Number(match[1]));cm.sendSimple(text);}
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

/* Chrishrama
	Dungeon: Sleepywood (105040300)
	
	Refining NPC: 
	* Shoes - All classes, 25 (20 for magicians)-60
*/

importPackage(net.sf.odinms.client);

var oldSwordPages=[["是#b#t1302014##k呀...几十年前，我听说特里斯坦牺牲的消息时,当时我真的无法相信。那时候帮他做#b#t1302014##k的人就是我。我相信用这把剑他能打退任何怪物。后来又听说这把剑变了…难道变旧了？", "你想唤醒这把剑吗？那可不是件容易的事。不但需要稀有而名贵的材料，还需要很难寻找的卷轴。如果你还想唤醒这把剑，就注意听好我说的材料，必须都拿来。说实话，我对你不是太有信心…", "需要#b#t4021009##k、#b#t4003002##k、#b#t4001005##k、#b#t4001006##k各一个。但我也不知道怎么才能得到这些材料。啊，对了！守卫迷宫入口的#p1040001#肯定知道些什么。你还是快去收集材料吧。"], ["哎呀！1个#b#t4021009##k ，1个#b#t4003002##k，1个#b#t4001005##k，1个#b#t4001006##k。你真的都收集完了！好，你稍等一会儿。我好久没用过这个的技术了，能不能成功还说不准。但是用这些材料，肯定能够把#b#t1302014##k唤醒。"]];
var oldSwordBlocked="虽然我已经年纪大了，但你还不能欺骗我。你应该拿#b#t4021009##k、#b#t4003002##k、#b#t4001005##k、#b#t4001006##k各一个。你肯定还没收集完这些材料。";
var oldSwordPage=0, oldSwordFinishing=false;
var oldSwordQuest=2048;
var oldSwordSelection=4;

function showOldSwordPage() {
    var pages=oldSwordPages[oldSwordFinishing ? 1 : 0];
    if(oldSwordPage<pages.length-1)cm.sendNext(pages[oldSwordPage]);
    else cm.sendYesNo(pages[oldSwordPage]);
}

var status = 0;
var selectedType = -1;
var selectedItem = -1;
var item;
var mats;
var matQty;
var cost;

function start() {
    done=false;origin=cm.getMapId();choices=null;
	status = -1;
	action(1, 0, 0);
}

function action(mode, type, selection) {
    if(done)return;
    if(mode!=1||cm.getMapId()!=origin){close();return;}
    if(choices!=null){var allowed=choices;choices=null;if(!isFinite(selection)||Math.floor(selection)!=selection||allowed.indexOf(selection)<0){close();return;}}

	if (mode == 1)
		status++;
	else
		close();
	if (status == 0 && mode == 1) {
		var selStr = "我居住这里。 我可以帮你做一双新鞋子!"
		var options = new Array("#b制作战士鞋子","制作弓手鞋子","制作法师鞋子","制作飞侠鞋子");
		for (var i = 0; i < options.length; i++){
			selStr += "\r\n#L" + i + "# " + options[i] + "#l";
		}
			
        if(origin==105040300 && cm.getNpc()==1061000){
            var quest=Packages.server.quest.MapleQuest.getInstance(oldSwordQuest);
            if(cm.getQuestStatus(oldSwordQuest)==1 || quest.canStart(cm.getPlayer(),cm.getNpc())){
                selStr+="\r\n#L"+oldSwordSelection+"#旧战剑唤醒办法#l";
            }
        }
        showMenu(selStr);
    }
    else if(status==1 && selection==oldSwordSelection){
        var quest=Packages.server.quest.MapleQuest.getInstance(oldSwordQuest);
        oldSwordFinishing=cm.getQuestStatus(oldSwordQuest)==1;
        if(oldSwordFinishing && !quest.canComplete(cm.getPlayer(),cm.getNpc())){
            cm.sendOk(oldSwordBlocked);
            close();return;
        }
        if(!oldSwordFinishing && !quest.canStart(cm.getPlayer(),cm.getNpc())){
            close();return;
        }
        oldSwordPage=0;
        status=100;
        showOldSwordPage();
    }
    else if(status==101){
        oldSwordPage++;
        if(oldSwordPage<oldSwordPages[oldSwordFinishing ? 1 : 0].length){
            status=100;
            showOldSwordPage();return;
        }
        done=true;
        var quest=Packages.server.quest.MapleQuest.getInstance(oldSwordQuest);
        if(oldSwordFinishing && quest.canComplete(cm.getPlayer(),cm.getNpc())){
            cm.completeClientNpcQuest(oldSwordQuest);return;
        }
        if(!oldSwordFinishing && quest.canStart(cm.getPlayer(),cm.getNpc())){
            cm.startClientNpcQuest(oldSwordQuest);return;
        }
        close();
    }
    else if (status == 1 && mode == 1) {
		selectedType = selection;
		var selStr;
		var shoes;
		if (selectedType == 0){ //warrior shoe
			selStr = "制作战士的鞋子? 材料带齐了吗?#b";
			shoes = new Array ("银战斗鞋#k - 携带等级. 25#b","金战斗鞋#k - 携带等级. 25#b","黑战斗鞋#k - 携带等级. 25#b",
				"绿斗士鞋#k - 携带等级. 30#b","蓝斗士鞋#k - 携带等级. 30#b","银斗士鞋#k - 携带等级. 30#b","红斗士鞋#k - 携带等级. 30#b",
				"铁头皮鞋#k - 携带等级. 35#b","蓝铁头鞋#k - 携带等级. 35#b","黑铁头鞋#k - 携带等级. 35#b",
				"黄金月长靴#k - 携带等级. 40#b","紫金月鞋#k - 携带等级. 40#b","蓝金月鞋#k - 携带等级. 40#b",
				"祖母绿将军靴#k - 携带等级. 50#b","锂矿蓝将军靴#k - 携带等级. 50#b","紫矿将军靴#k - 携带等级. 50#b","黄金将军靴#k - 携带等级. 50#b",
				"蓝十字鞋#k - 携带等级. 60#b","紫十字鞋#k - 携带等级. 60#b","红十字鞋#k - 携带等级. 60#b");;
		}
		else if (selectedType == 1){ //bowman shoe
			selStr = "制作弓手的鞋子? 材料带齐了吗?#b";
			shoes = new Array ("皮质鞋子#k - 携带等级. 25#b","绿皮质鞋子#k - 携带等级. 25#b","红皮质鞋子#k - 携带等级. 25#b",
				"红打猎鞋#k - 携带等级. 30#b","蓝打猎鞋#k - 携带等级. 30#b","绿打猎鞋#k - 携带等级. 30#b","黑打猎鞋#k - 携带等级. 30#b","褐打猎鞋#k - 携带等级. 30#b",
				"蓝锦丝鞋#k - 携带等级. 35#b","绿锦丝鞋#k - 携带等级. 35#b","红锦丝鞋#k - 携带等级. 35#b",
				"红精灵鞋#k - 携带等级. 40#b","黄精灵鞋#k - 携带等级. 40#b","褐精灵鞋#k - 携带等级. 40#b","蓝精灵鞋#k - 携带等级. 40#b",
				"褐空空鞋#k - 携带等级. 50#b","绿空空鞋#k - 携带等级. 50#b","蓝空空鞋#k - 携带等级. 50#b","紫空空鞋#k - 携带等级. 50#b",
				"紫花精鞋#k - 携带等级. 60#b","蓝花精鞋#k - 携带等级. 60#b","绿花精鞋#k - 携带等级. 60#b");
		}
		else if (selectedType == 2){ //magician shoe
			selStr = "制作法师的鞋子? 材料带齐了吗?#b";
		 shoes = new Array ("蓝宝石鞋#k - 携带等级. 20#b","紫宝石鞋#k - 携带等级. 20#b","红宝石鞋#k - 携带等级. 20#b",
				"银飘风鞋#k - 携带等级. 25#b","黄飘风鞋#k - 携带等级. 25#b","黑飘风鞋#k - 携带等级. 25#b",
				"红魔法鞋#k - 携带等级. 30#b","蓝魔法鞋#k - 携带等级. 30#b","白魔法鞋#k - 携带等级. 30#b","黑魔法鞋#k - 携带等级. 30#b",
				"紫守护鞋#k - 携带等级. 35#b","红守护鞋#k - 携带等级. 35#b","黑守护鞋#k - 携带等级. 35#b",
				"红月鞋#k - 携带等级. 40#b","蓝月鞋 #k - 携带等级. 40#b","黄月鞋#k - 携带等级. 40#b","黑月鞋#k - 携带等级. 40#b",
				"粉红黄金风#k - 携带等级. 50#b","蓝黄金风#k - 携带等级. 50#b","紫黄金风#k - 携带等级. 50#b","绿黄金风#k - 携带等级. 50#b",
				"粉红天使靴#k - 携带等级. 60#b","绿天使鞋#k - 携带等级. 60#b","黄天使鞋#k - 携带等级. 60#b","蓝天使鞋#k - 携带等级. 60#b");
		}
		else if (selectedType == 3){ //thief shoe
			selStr = "制作飞侠的鞋子? 材料带齐了吗?#b";
			shoes = new Array ("蓝追击鞋#k - 携带等级. 25#b","红追击鞋#k - 携带等级. 25#b","绿追击鞋#k - 携带等级. 25#b","黑追击鞋#k - 携带等级. 25#b",
				"青铜链鞋#k - 携带等级. 30#b","钢铁链鞋#k - 携带等级. 30#b","银链鞋#k - 携带等级. 30#b","金链鞋#k - 携带等级. 30#b",
				"红杨柳鞋#k - 携带等级. 35#b","绿杨柳鞋#k - 携带等级. 35#b","绿杨柳鞋#k - 携带等级. 35#b",
				"红流星鞋#k - 携带等级. 40#b","绿流星鞋#k - 携带等级. 40#b","黄流星鞋#k - 携带等级. 40#b","蓝流星鞋#k - 携带等级. 40#b",
				"蓝雷电鞋#k - 携带等级. 50#b","红雷电鞋#k - 携带等级. 50#b","绿雷电鞋#k - 携带等级. 50#b","紫雷电鞋#k - 携带等级. 50#b",
				"红无痕之鞋#k - 携带等级. 60#b","金无痕之鞋#k - 携带等级. 60#b","黑无痕之鞋#k - 携带等级. 60#b");
		}
		
		for (var i = 0; i < shoes.length; i++){
			selStr += "\r\n#L" + i + "# " + shoes[i] + "#l";
		}
		showMenu(selStr);
	}
	else if (status == 2 && mode == 1) {
		selectedItem = selection;
		if (selectedType == 0){ //warrior shoe
			var itemSet = new Array(1072051,1072053,1072052,1072003,1072039,1072040,1072041,1072002,1072112,1072113,1072000,1072126,1072127,1072132,1072133,1072134,1072135,1072147,1072148,1072149);
			var matSet = new Array(new Array(4011004,4011001,4000021,4003000),new Array(4011006,4011001,4000021,4003000),new Array(4021008,4011001,4000021,4003000),new Array(4021003,4011001,4000021,4003000),new Array(4011002,4011001,4000021,4003000),
				new Array(4011004,4011001,4000021,4003000),new Array(4021000,4011001,4000021,4003000),new Array(4011001,4021004,4000021,4000030,4003000),new Array(4011002,4021004,4000021,4000030,4003000),new Array(4021008,4021004,4000021,4000030,4003000),
				new Array(4011003,4000021,4000030,4003000,4000033),new Array(4011005,4021007,4000030,4003000,4000042),new Array(4011002,4021007,4000030,4003000,4000041),new Array(4021008,4011001,4021003,4000030,4003000),
				new Array(4021008,4011001,4011002,4000030,4003000),new Array(4021008,4011001,4011005,4000030,4003000),new Array(4021008,4011001,4011006,4000030,4003000),new Array(4021008,4011007,4021005,4000030,4003000),
				new Array(4021008,4011007,4011005,4000030,4003000),new Array(4021008,4011007,4021000,4000030,4003000));
			var matQtySet = new Array(new Array(2,1,15,10),new Array(2,1,15,10),new Array(1,2,20,10),new Array(4,2,45,15),new Array(4,2,45,15),new Array(4,2,45,15),new Array(4,2,45,15),new Array(3,1,30,20,25),new Array(3,1,30,20,25),new Array(2,1,30,20,25),
				new Array(4,100,40,30,100),new Array(4,1,40,30,250),new Array(4,1,40,30,120),new Array(1,3,6,65,45),new Array(1,3,6,65,45),new Array(1,3,6,65,45),new Array(1,3,6,65,45),new Array(1,1,8,80,55),new Array(1,1,8,80,55),new Array(1,1,8,80,55));
			var costSet = new Array(10000,10000,12000,20000,20000,20000,20000,22000,22000,25000,38000,38000,38000,50000,50000,50000,50000,60000,60000,60000);
			item = itemSet[selectedItem];
			mats = matSet[selectedItem];
			matQty = matQtySet[selectedItem];
			cost = costSet[selectedItem];
		}
		else if (selectedType == 1){ //bowman shoe
			var itemSet = new Array(1072027,1072034,1072069,1072079,1072080,1072081,1072082,1072083,1072101,1072102,1072103,1072118,1072119,1072120,1072121,1072122,1072123,1072124,1072125,1072144,1072145,1072146);
			var matSet = new Array(new Array(4000021,4011000,4003000),new Array(4000021,4021003,4003000),new Array(4000021,4021000,4003000),new Array(4000021,4021000,4003000),new Array(4000021,4021005,4003000),new Array(4000021,4021003,4003000),
				new Array(4000021,4021004,4003000),new Array(4000021,4021006,4003000),new Array(4021002,4021006,4000030,4000021,4003000),new Array(4021003,4021006,4000030,4000021,4003000),new Array(4021000,4021006,4000030,4000021,4003000),
				new Array(4021000,4003000,4000030,4000024),new Array(4021006,4003000,4000030,4000027),new Array(4011003,4003000,4000030,4000044),new Array(4021002,4003000,4000030,4000009),new Array(4011001,4021006,4021008,4000030,4003000,4000033),
				new Array(4011001,4021006,4021008,4000030,4003000,4000032),new Array(4011001,4021006,4021008,4000030,4003000,4000041),new Array(4011001,4021006,4021008,4000030,4003000,4000042),new Array(4011006,4021000,4021007,4000030,4003000),
				new Array(4011006,4021005,4021007,4000030,4003000),new Array(4011006,4021003,4021007,4000030,4003000));
			var matQtySet = new Array(new Array(35,3,10),new Array(35,1,10),new Array(35,1,10),new Array(50,2,15),new Array(50,2,15),new Array(50,2,15),new Array(50,2,15),new Array(50,2,15),
				new Array(3,1,15,30,20),new Array(3,1,15,30,20),new Array(3,1,15,30,20),new Array(4,30,45,20),new Array(4,30,45,20),new Array(5,30,45,40),new Array(5,30,45,120),
				new Array(3,3,1,60,35,80),new Array(3,3,1,60,35,150),new Array(3,3,1,60,35,100),new Array(3,3,1,60,35,250),new Array(5,8,1,75,50),new Array(5,8,1,75,50),new Array(5,8,1,75,50));
			var costSet = new Array(9000,9000,9000,19000,19000,19000,19000,19000,19000,20000,20000,20000,32000,32000,40000,40000,50000,50000,50000,50000,60000,60000,60000);
			item = itemSet[selectedItem];
			mats = matSet[selectedItem];
			matQty = matQtySet[selectedItem];
			cost = costSet[selectedItem];
		}
		else if (selectedType == 2){ //magician shoe
			var itemSet = new Array(1072019,1072020,1072021,1072072,1072073,1072074,1072075,1072076,1072077,1072078,1072089,1072090,1072091,1072114,1072115,1072116,1072117,1072140,1072141,1072142,1072143,1072136,1072137,1072138,1072139);
			var matSet = new Array(new Array(4021005,4000021,4003000),new Array(4021001,4000021,4003000),new Array(4021000,4000021,4003000),new Array(4011004,4000021,4003000),new Array(4021006,4000021,4003000),new Array(4021004,4000021,4003000),
				new Array(4021000,4000021,4003000),new Array(4021002,4000021,4003000),new Array(4011004,4000021,4003000),new Array(4021008,4000021,4003000),new Array(4021001,4021006,4000021,4000030,4003000),new Array(4021000,4021006,4000021,4000030,4003000),
				new Array(4021008,4021006,4000021,4000030,4003000),new Array(4021000,4000030,4000043,4003000),new Array(4021005,4000030,4000037,4003000),new Array(4011006,4021007,4000030,4000027,4003000),new Array(4021008,4021007,4000030,4000014,4003000),
				new Array(4021009,4011006,4021000,4000030,4003000),new Array(4021009,4011006,4021005,4000030,4003000),new Array(4021009,4011006,4021001,4000030,4003000),new Array(4021009,4011006,4021003,4000030,4003000),
				new Array(4021009,4011006,4011005,4000030,4003000),new Array(4021009,4011006,4021003,4000030,4003000),new Array(4021009,4011006,4011003,4000030,4003000),new Array(4021009,4011006,4021002,4000030,4003000));
			var matQtySet = new Array(new Array(1,30,5),new Array(1,30,5),new Array(1,30,5),new Array(1,35,10),new Array(1,35,10),new Array(1,35,10),new Array(2,50,15),new Array(2,50,15),new Array(2,50,15),
				new Array(1,50,15),new Array(3,1,30,15,20),new Array(3,1,30,15,20),new Array(2,1,40,25,20),new Array(4,40,35,25),new Array(4,40,70,25),new Array(2,1,40,20,25),new Array(2,1,40,30,30),
				new Array(1,3,3,60,40),new Array(1,3,3,60,40),new Array(1,3,3,60,40),new Array(1,3,3,60,40),new Array(1,4,5,70,50),new Array(1,4,5,70,50),new Array(1,4,5,70,50),new Array(1,4,5,70,50));
			var costSet = new Array(3000,3000,3000,8000,8000,8000,18000,18000,18000,18000,20000,20000,22000,30000,30000,35000,40000,50000,50000,50000,50000,60000,60000,60000,60000);
			item = itemSet[selectedItem];
			mats = matSet[selectedItem];
			matQty = matQtySet[selectedItem];
			cost = costSet[selectedItem];
		}
		else if (selectedType == 3){ //thief shoe
			var itemSet = new Array(1072084,1072085,1072086,1072087,1072032,1072033,1072035,1072036,1072104,1072105,1072106,1072107,1072108,1072109,1072110,1072128,1072130,1072129,1072131,1072150,1072151,1072152);
			var matSet = new Array(new Array(4021005,4000021,4003000),new Array(4021000,4000021,4003000),new Array(4021003,4000021,4003000),new Array(4021004,4000021,4003000),new Array(4011000,4000021,4003000),new Array(4011001,4000021,4003000),new Array(4011004,4000021,4003000),new Array(4011006,4000021,4003000),new Array(4021000,4021004,4000021,4000030,4003000),new Array(4021003,4021004,4000021,4000030,4003000),new Array(4021002,4021004,4000021,4000030,4003000),new Array(4021000,4000030,4000033,4003000),new Array(4021003,4000030,4000032,4003000),new Array(4021006,4000030,4000040,4003000),new Array(4021005,4000030,4000037,4003000),new Array(4011007,4021005,4000030,4000037,4003000),new Array(4011007,4021000,4000030,4000043,4003000),new Array(4011007,4021003,4000030,4000045,4003000),new Array(4011007,4021001,4000030,4000036,4003000),new Array(4021008,4011007,4021005,4000030,4003000),new Array(4021008,4011007,4011005,4000030,4003000),new Array(4021008,4011007,4021000,4000030,4003000));
			var matQtySet = new Array(new Array(1,35,10),new Array(1,35,10),new Array(1,35,10),new Array(1,35,10),new Array(3,50,15),new Array(3,50,15),new Array(2,50,15),new Array(2,50,15),new Array(3,1,30,15,20),new Array(3,1,30,15,20),new Array(3,1,30,15,20),
				new Array(5,45,50,30),new Array(4,45,30,30),new Array(4,45,3,30),new Array(4,45,70,30),new Array(2,3,50,200,35),new Array(2,3,50,150,35),new Array(2,3,50,80,35),new Array(2,3,50,80,35),new Array(1,1,8,75,50),new Array(1,1,5,75,50),new Array(1,1,1,75,50));
			var costSet = new Array(9000,9000,9000,9000,19000,19000,19000,21000,20000,20000,20000,40000,32000,35000,35000,50000,50000,50000,50000,60000,60000,60000);
			item = itemSet[selectedItem];
			mats = matSet[selectedItem];
			matQty = matQtySet[selectedItem];
			cost = costSet[selectedItem];
		}
		
		var prompt = "你要做这个鞋子?材料带齐了我们就开始做吧!#b";

		if (mats instanceof Array){
			for(var i = 0; i < mats.length; i++){
				prompt += "\r\n#i"+mats[i]+"# " + matQty[i] + " #t" + mats[i] + "#";
			}
		}
		else {
			prompt += "\r\n#i"+mats+"# " + matQty + " #t" + mats + "#";
		}
		
		if (cost > 0)
			prompt += "\r\n#i4031138# " + cost + " 金币";
		
		cm.sendYesNo(prompt);
	}
	else if (status == 3 && mode == 1) {
		var complete = true;
			
		done=true;
        if(typeof item!="number"||!isFinite(item)||Math.floor(item)!=item||typeof cost!="number"||!isFinite(cost)||cost<0||cost>2147483647||!isFinite(1)||1<1||Math.floor(1)!=1){close();return;}
        if(!Packages.server.MapleItemInformationProvider.getInstance().itemExistsInClient(item)||!cm.canHold(item,1)){cm.sendOk("请确认当前客户端支持成品，并为成品留出足够的背包空间。");close();return;}
        if (cm.getMeso() < cost)
			{
				cm.sendOk("很抱歉,你没带够钱.")
                complete=false;close();return;
			}
			else
			{
				if (mats instanceof Array) {
					for(var i = 0; complete && i < mats.length; i++)
					{
						if (matQty[i] == 1)	{
							if (!cm.haveItem(mats[i]))
							{
								complete = false;
							}
						}
						else {
							var count = 0;
							var iter = cm.getChar().getInventory(Packages.constants.GameConstants.getInventoryType(mats[i])).listById(mats[i]).iterator();
							while (iter.hasNext()) {
								count += iter.next().getQuantity();
							}
							if (count < matQty[i])
								complete = false;
						}					
					}
				}
				else {
					var count = 0;
					var iter = cm.getChar().getInventory(Packages.constants.GameConstants.getInventoryType(mats)).listById(mats).iterator();
					while (iter.hasNext()) {
						count += iter.next().getQuantity();
					}
					if (count < matQty)
						complete = false;
				}
			}
			
			if (!complete) 
				cm.sendOk("对不起，你的材料不齐，请带齐材料再来吧.");
			else {
				if (mats instanceof Array) {
					for (var i = 0; i < mats.length; i++){
						cm.gainItem(mats[i], -matQty[i]);
					}
				}
				else
					cm.gainItem(mats, -matQty);
					
				cm.gainMeso(-cost);
				cm.gainItem(item, 1);
				
				cm.sendOk("制作好了，真精美啊，拿去吧!");
			}
		close();
	}
}