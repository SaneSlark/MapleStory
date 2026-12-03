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

/* NLC ticket gate
	Warp NPC to Subway Ticketing Booth (103000100)
	located in NLC Subway Station (600010001)
*/

var status = 0;
var done=false,origin=-1;

function serviceStart() {
    done=false;origin=cm.getMapId();
	status = -1;
	serviceAction(1, 0, 0);
}

function serviceAction(mode, type, selection) {
    if(done)return;
    if(mode!=1||cm.getMapId()!=origin){done=true;cm.dispose();return;}
	if (mode == -1) {
		cm.dispose();
	} else {
		if (status >= 2 && mode == 0) {
			cm.sendOk("你想学习骑宠和新手砸卷技能么？");
			cm.dispose();
			return;
		}
		if (mode == 1)
			status++;
		else
			status--;
		if (status == 0) {
			cm.sendNext("你想学习骑宠和新手砸卷技能么？");
		} else if (status == 1) {
			cm.sendNextPrev("到70级再来找我吧！.")
		} else if (status == 2) {
			if (cm.getMeso() < 5000000) {
				cm.sendOk("很抱歉，你没有足够的金币.")
				cm.dispose();
			} else {
				cm.sendYesNo("学习技能不是白学的喔,给我#b5000000#k，我就传授给你！");
			}
		} else if (status == 3) {
			done=true;
            if(cm.getLevel()<70||cm.getMeso()<5000000||cm.getInventory(1).getNumFreeSlot()<3||!cm.canHold(1902000,1)||!cm.canHold(1902001,1)||!cm.canHold(1912000,1)){cm.sendOk("请确认达到70级、金币充足，并留出三个装备空位。");cm.dispose();return;}
            cm.gainMeso(-5000000);
			cm.teachSkill(1004,1,0);
			cm.teachSkill(1003,1,0);
			cm.gainItem(1902000,1);
			cm.gainItem(1902001,1);
			cm.gainItem(1912000,1);
			cm.dispose();
		}
	}
}

var usingService=false;
// CMS072 client-backed ordinary quest entry. Native checks/actions own all rewards.
var npcId=2060005, maps=[230000003], entries=[[2181, 1, "章鱼娃的信", ["你说你是为了转交他的信来这儿的？"], "坎特在水下世界的动物园里。他在那里照看动物。", ["因为维尔族的特殊饮食十分苦恼。因为他们的口味很难伺候啊。我会去确认一下还剩没剩食材。"], {}, []], [2182, 0, "掉了的晚餐材料", ["这种……食材中没有海马的尾巴了。"], "", ["啊~你能亲自替我去找吗？#b海马的尾巴#k可以从水下世界里的#b小海马#k那里弄到。能弄到50个吧？"], {}, []], [2182, 1, "掉了的晚餐材料", ["啊~终于来啦。现在把海马的尾巴放进去煮，料理就完成了。"], "没有凑齐50条海马的尾巴啊。如果不到50个的话，做不出料理啊。", ["来，把海马尾巴放进去……要一起等等看吗？"], {}, []], [2183, 0, "为维尔族准备的晚餐", ["来，料理完成了。你能尽快把这料理带给他吗？"], "", ["喏，这就是了。除了料理也帮我转告一句话。就说只要食物不够了就随时来找我。"], {}, []]], greeting="看看有什么可以帮忙的。";
var choices=[], picked=null, page=0, stage="menu", closed=false, started=false, origin=-1, rewardIndex=-1;

function deliveryIsMissing(){
    if(cm.getMapId()!=230000003 || cm.getNpc()!=2060005 || cm.getQuestStatus(2183)!=1 || cm.haveItem(4031851))return false;
    var storage=cm.getPlayer().getStorage();
    if(storage!=null){
        var stored=storage.getItems().iterator();
        while(stored.hasNext())if(stored.next().getItemId()==4031851)return false;
    }
    return true;
}
function restoreDelivery(){
    if(!deliveryIsMissing()){finish();return;}
    if(!cm.canHold(4031851,1)){
        cm.sendOk("请先在其他栏留出一个空位。");
        finish();return;
    }
    var quest=Packages.server.quest.MapleQuest.getInstance(2183);
    quest.RestoreLostItem(cm.getPlayer(),4031851);
    cm.sendOk(cm.haveItem(4031851) ? "#t4031851#已补领。" : "补领失败，请检查背包后重试。");
    finish();
}
function askDeliveryRecovery(){
    cm.sendYesNo("什么？你说丢失了？还有其他的我会再给你一次。");
}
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
    if(!validPlace()){usingService=true;serviceStart();return;}
    origin=cm.getMapId();
    var menu="";
    for(var i=0;i<entries.length;i++){
        var d=entries[i],q=Packages.server.quest.MapleQuest.getInstance(d[0]);
        if((d[1]==0 && q.canStart(cm.getPlayer(),cm.getNpc())) || (d[1]==1 && cm.getQuestStatus(d[0])==1)){
            menu+="\r\n#L"+choices.length+"#"+(d[1]==0?"[接受] ":"[继续] ")+d[2]+"#l";
            choices.push(d);
        }
    }
    var recover=deliveryIsMissing();
    if(choices.length==0 && !recover){usingService=true;serviceStart();return;}
    menu+="\r\n#L"+choices.length+"#学习技能#l";
    if(recover)menu+="\r\n#L"+(choices.length+1)+"#补领#t4031851##l";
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
    if(usingService){serviceAction(mode,type,selection);return;}
    if(closed)return;
    if(!validPlace() || mode!=1){finish();return;}
    if(stage=="recover"){restoreDelivery();return;}
    if(stage=="menu"){
        if(selection==choices.length+1 && deliveryIsMissing()){stage="recover";askDeliveryRecovery();return;}
        if(selection==choices.length){usingService=true;serviceStart();return;}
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
