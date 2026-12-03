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
	Areda
	Queen
*/


// CMS072 client-backed ordinary quest entry. Native checks/actions own all rewards.
var npcId=2101007, maps=[260000303], entries=[[3903, 0, "王妃的茶1", ["真是的…… 还是没有味道！人类的茶真是，再高级的也不合我口味。味觉灵敏的精灵怎么能喝用#t4000331#制成的茶呢。来，那个平民。你去取一些#b#t4031577##k来吧。"], "", ["你怎么敢违抗王妃的命令呢，呼呼呼！#b#t4031577##k说 去#b#m200000000##k的#b#p2012012##k那儿就可以找到。不知会不会卖给人类…… 那是你的事了。我现在就想喝茶，快去#m200000000#吧。"], {}, []], [3905, 1, "王妃的茶3", ["找到#t4031577#了吗？呼呼～ 这就是#t4031577#啊。香味与#t4000331# 真是没法比啊。这个还是值得喝的，呼呼呼。"], "什么？还没找到#b#t4031577##k？我就知道会这样。还是不能相信人类啊～", ["作为平民还是很了不起哦。当然和精灵相比就差远了。呵！呵！呵！"], {}, []], [3902, 0, "王妃的化妆品", ["让人厌恶的沙漠！让人厌恶的尘土！沙漠真不是适合精灵生活的地方！我#p2101007#怎么会来这个地方受苦呢…… 又伤到皮肤了！得用更贵的化妆品了。那边，你，准备好接受王妃的命令了吗？"], "", ["呵呵呵。当然要这样。虽然满地都是无用的沙子，但偶尔会有很好的化妆品材料哦…… 哦，对了。#b#t4000332##k! 据说那个对皮肤美容非常有效…… 你去取#b20个#k给我吧。", "到哪儿取金沙？这些也要教你吗？当然是#r#o4230600##k那儿了。虽然那家伙比较强，但为了我#p2101007#王妃，这点事情还是可以做吧？"], {}, []], [3902, 1, "王妃的化妆品", ["噢～ 这就是#t4000332#啊。像金子一样闪亮，应该有助于上妆？而且还这么温柔…… 肯定对皮肤很好。"], "还没找到 #b#t4000332# 20个#k吗？也不是什么难事，怎么花这么长时间呢？这些人真是的……", ["……你在干嘛？尽完忠就赶紧滚出宫殿！让你这种平民能进入宫殿，应该感谢我。你不是想要什么回报吧？"], {}, []]], greeting="不行！阿卜杜拉，我说的是17间卧室、23间浴室！马上叫建筑公司来改！";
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
    if(choices.length==0){stage="greeting";cm.sendNext(greeting);return;}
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
    if(stage=="greeting"){finish();return;}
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
