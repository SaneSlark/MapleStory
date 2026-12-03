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
	Le Petit Prince
	Son of King and Queen.
*/


// CMS072 client-backed ordinary quest entry. Native checks/actions own all rewards.
var npcId=2101006, maps=[260010500], entries=[[3917, 0, "爱玫瑰的小王子", ["沙漠…… 为什么这么辽阔呢。因为太大，反而什么都看不到…… \r\n#L0# #b 为什么待在这种地方呢？你不口渴吗？#l", "渴…… 这么看来玫瑰一直在枯萎。沙漠的太阳对它来说太灼热了。您可以为这玫瑰找#t2022155#吗？"], "", ["哇啊…… 非常感谢。那请找玫瑰喜欢喝的#b#t2022155##k #b5个#k吧。因为它很小，这些应该可以解渴了。"], {"0": {"options": [0], "correct": 0, "wrong": []}}, []], [3917, 1, "爱玫瑰的小王子", ["找到#t2022155#了啊…… 看来，你也担心花儿啊？\r\n#L0# #b (不是担心花，是担心你……)#l", "有了这个，玫瑰不会再发火了。因为口渴，刚才它一直在发火。真是幸运啊…… 谢谢您。"], "还没找到#b#t2022155# 5个#k是吗…… 对不起，这个孩子…… 比较贪心。", ["冒险岛所有玫瑰中，最美、最善良的玫瑰就是它……"], {"0": {"options": [0], "correct": 0, "wrong": []}}, []], [3918, 0, "爱星星的小王子", ["......  \r\n#L0# #b 为什么呆呆地看着天空呢？#l", "哦…… 是上一次为玫瑰找来#t2022155#的那位先生啊…… 非常感谢。您问我为什么看着天空是吗？那是因为…… 天空里有星星。\r\n#L0# #b 星星？你在看星星？#l", "嗯…… 那边，那个星星…… 我在看那个星星。很漂亮吧？\r\n#L0# #b 看不太清楚哦……#l", "对…… 最近因为沙漠上的沙尘，看不太清楚。能再看清楚一点就好了…… 如果可以的话…… 您可以帮我看得更清楚吗？希望不会太难……"], "", ["噢…… 那么…… 可以帮我找#b#t4000333# 20个#k吗？好像#r#o2100108##k们有这些…… 有这些的话，我就可以更加清晰地看星星了。那么…… 拜托您了。"], {"0": {"options": [0], "correct": 0, "wrong": []}, "1": {"options": [0], "correct": 0, "wrong": []}, "2": {"options": [0], "correct": 0, "wrong": []}}, []], [3918, 1, "爱星星的小王子", ["……啊，这就是#t4000333#。有了这个可以看星星了。好高兴噢。"], "还没找到#b#t4000333# 20个#k是吗…… 是个过分的请求吗？", ["你看，那边那个星星。那个美丽的星星就是我的故乡。希望有一天可以回到那个星星上。"], {}, []], [3919, 1, "回收小王子童话书1", ["啊…… 您是上次为玫瑰找了#t2022155#给我…… 为了让我看星星又找#t4000333#给我的那位。很高兴见到您。"], "", [], {}, []], [3920, 0, "回收小王子童话书2", ["我长时间坐在沙漠里，但也没有人来搭话。除了你之外…… 没有一个人像您这么热情地帮助我…… \r\n#L0# #b 有没有见过狐狸？#l", "狐狸？沙漠兔子或#o2100108#倒是看过，狐狸还没见过…… 为什么找狐狸呢？我可以帮您做任何事。\r\n#L0# #b 不用了。你一个人在沙漠，不觉得孤单吗？#l", "孤单…… 不，不孤独。不是有您在吗？有时我会想，我可能是为了见您，才来到这个沙漠的。 \r\n#L0# #b不想回到原来的地方吗？#l", "不知道…… 想回到原来的星星上…… 但又怕再也见不到您。这个广阔却见不到任何东西的沙漠，之所以这么美丽，是因为有您在身边。\r\n#L0# #b 和你成为朋友了吗？#l", "……朋友……？这就是朋友吗？"], "", ["我是第一次交朋友。交朋友…… 真是件幸福的事情。我第一次感觉这么温馨。真是好高兴哦，您是我朋友。", "为纪念我们成为朋友，我把这本书送给您。您可能需要这个。希望对你有用。"], {"0": {"options": [0], "correct": 0, "wrong": []}, "1": {"options": [0], "correct": 0, "wrong": []}, "2": {"options": [0], "correct": 0, "wrong": []}, "3": {"options": [0], "correct": 0, "wrong": []}}, []]], greeting="家里真无聊……父母对我漠不关心，实在让人受不了。自从我们搬离#r阿里安特#k以后，他们就一直想盖一座新宫殿，这样就不用住在户外了。可是我喜欢户外……";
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
