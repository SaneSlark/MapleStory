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

/*
-- JavaScript -----------------
Muirhat - Nautilus' Port
-- Created By --
Cody/Cyndicate
-- Function --
No specific function, useless text.
-- GMS LIKE --
*/

// CMS072 client-backed ordinary quest entry. Native checks/actions own all rewards.
var npcId=1092007, maps=[120000100], entries=[[2198, 0, "消灭石头人", ["好久不见了。来找我有什么事啊？呵呵……我最近感觉不是太好。你看起来很忧心，看起来传闻传得太厉害了，让这么远的你都来找我了……呼……", "也没什么别的事情，就是黑魔法师的恶势力已经在金银岛中广泛传开这件事让我很担心。如果你帮助我去岛里使恶势力不再传播的话就好了……我都来到这儿了，你就帮帮我吧。"], "", ["谢谢，那这样的话首先制服#r石头人#k好了。像石头一样坚硬的家伙最近有点着急。制服100个#r石头人#k以后再回到我这里来吧。哈哈。"], {}, []], [2198, 1, "消灭石头人", ["好快啊，你果然不简单。如果这次你能快一点把金银岛的和平找回来就好了。"], "", ["你如果再强大一点的话还会有事情拜托你的。"], {}, []], [2199, 0, "消灭黑暗石头人", ["上次的事情谢谢你了，不过虽然你很尽力还是没有能彻底阻止恶势力。所以你能再帮帮我吗？"], "", ["谢谢，帮我制服100个 #r黑暗石头人 #k。他们和上次对抗的石头人相比是更厉害的家伙。小心啊，注意安全。"], {}, []], [2199, 1, "消灭黑暗石头人", ["好快啊，你果然不简单。如果这次你能快一点把金银岛的和平找回来就好了。"], "", ["你如果再强大一点的话还会有事情拜托你的。"], {}, []], [2200, 0, "消灭混种石头人", ["上次的事情谢谢你了，不过虽然你很尽力还是没有能彻底阻止恶势力。所以你能再帮帮我吗？"], "", ["谢谢，帮我制服100个 #r混种石头人#k。他们和上次对抗的石头人相比是更厉害的家伙。小心啊，注意安全。"], {}, []], [2200, 1, "消灭混种石头人", ["好快啊，你果然不简单。如果这次你能快一点把金银岛的和平找回来就好了。"], "", ["你如果再强大一点的话还会有事情拜托你的。"], {}, []], [2201, 0, "消灭骷髅", ["上次的事情谢谢你了，不过虽然你很尽力还是没有能彻底阻止恶势力。所以你能再帮帮我吗？"], "", ["谢谢，帮我制服50个 #r骷髅士兵 #k和骷髅士官。他们和上次对抗的石头人们相比是更厉害的家伙。小心啊，注意安全。"], {}, []], [2201, 1, "消灭骷髅", ["好快啊，你果然不简单。如果这次你能快一点把金银岛的和平找回来就好了。"], "", ["你如果再强大一点的话还会有事情拜托你的。"], {}, []], [2202, 0, "消灭青龙", ["上次的事情谢谢你了，不过虽然你很尽力还是没有能彻底阻止恶势力。所以你能再帮帮我吗？"], "", ["谢谢，帮我制服50个 #r青龙#k和50个 #r冰龙#k。他们和上次对抗的骷髅相比是更厉害的家伙。小心啊，注意安全。"], {}, []], [2202, 1, "消灭青龙", ["好快啊，你果然不简单。如果这次你能快一点把金银岛的和平找回来就好了。"], "", ["你如果再强大一点的话还会有事情拜托你的。"], {}, []], [2203, 0, "消灭月牙牛魔王", ["上次的事情谢谢你了，不过虽然你很尽力还是没有能彻底阻止恶势力。所以你能再帮帮我吗？"], "", ["谢谢，帮我制服30个 #r月牙牛魔王#k和100个 #r冰独眼兽#k。他们和上次对抗的家伙相比是更厉害的家伙。小心啊，注意安全。"], {}, []], [2203, 1, "消灭月牙牛魔王", ["好快啊，你果然不简单。如果这次你能快一点把金银岛的和平找回来就好了。"], "", ["什么时候把和平找回来了的话你的功劳也是很大的。那么直到那天的到来为止一起努力吧。"], {}, []]], greeting="黑夜，不是所有人都了解。";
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
    if(choices.length==0){cm.sendOk(greeting+"\r\n\r\n当前没有可以交接的普通任务。");finish();return;}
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
    if(!validPlace() || mode!=1){finish();return;}
    if(stage=="menu"){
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
