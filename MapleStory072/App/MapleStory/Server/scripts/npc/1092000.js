/*
	This file is part of the odinms Maple Story Server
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

/**
-- Odin JavaScript ---------------------------------------------------------------------------
	Tangyoon - Nautilus Cook
-- By ---------------------------------------------------------------------------------------------
	xQuasar
**/

// CMS072 client-backed ordinary quest entry. Native checks/actions own all rewards.
var npcId=1092000, maps=[120000103], entries=[[2179, 0, "保卫粮食仓库", ["我们的粮食！这些混蛋猪。一定又是半夜过来偷偷地吃光了。那边的家伙。帮帮我来。实在是没有人了只得向你拜托了。"], "", ["哈哈哈，看起来还真是个乖孩子。我要拜托你去做的事情，就是把这附近活动的#r猪猪#k和#r漂漂猪#k都收拾了。这些家伙食量太大总在半夜来粮食仓库偷吃，我们都快饿死了。凡是这附近能看见的猪和漂漂猪都给我干掉。大概各有30头。哈哈哈、"], {}, []], [2179, 1, "保卫粮食仓库", ["啊……今天晚饭是用什么做呢？……呃！你来了？！"], "收拾30头猪猪和30头漂漂猪。一会儿来不了粮食仓库附近。", ["已经打退了。了不起！年轻就是好啊？你整治了猪猪和漂漂猪，现在一时半会儿来不了粮食仓库附近的。松了口气。"], {}, []], [2204, 0, "奇怪的料理1", ["哦~是寻找新的食物正在犹豫的青年啊。那来帮帮我吧。我最近也在研究新口味的食物……"], "", ["好啊。我正在用别人都不吃的材料来试验新的食物。虽然并不是总能成功的但大部分还是成功了。来到了金银岛以后我想用这里特有的食物来做菜试一试。这个材料就是火独眼兽的尾巴。请给我找50个火独眼兽的尾巴，我会用它做出新的食物来。"], {}, []], [2204, 1, "奇怪的料理1", ["好了~要做饭吗？（吱吱~唧唧~哈哈~）", "啊！用火独眼兽胖胖尾巴上的肉做成了汉堡包啊。因为直接把肉放在炭火上烤的，这个汉堡包还真是香啊。嗯~不过啊，下次只要用肉做汉堡包就好了。"], "请帮我找来50个火独眼兽的尾巴。", ["哈哈哈~好了，把这个汉堡包也分给你一点吧，就作为你帮我找材料的报答。尝一尝吧。哈哈~再尝尝别的东西吧？不过我不会用火独眼兽的尾巴来做菜了。", "（嘛嘛……好奇怪啊，这个汉堡包里有牛肉的味道啊？）"], {}, []], [2205, 0, "奇怪的料理2", ["好久不见了啊，这次也是因为想找新的食物材料所以叫你出来的，哈哈~这次你也会帮我的吧？"], "", ["好的，这次我选定的材料就是风独眼兽的尾巴。火独眼兽的尾巴实在是不怎么样……这次我会做出好吃的菜的。那么请给我50个 #r风独眼兽#k的尾巴。"], {}, []], [2205, 1, "奇怪的料理2", ["好了~现在开始做菜？（吱吱~唧唧~哈哈~）", "啊！这是真的吗！我真的研究出来了。风独眼兽的尾巴做成的烤鳗鱼终于成功了。尝一尝味道再闻闻它的香味吧，几乎和真正的鳗鱼区分不开了。现在我们也可以很容易就吃到价格不菲的鳗鱼了。我果然是做饭的天才！"], "请帮我找来50个风独眼兽的尾巴。", ["哈哈哈~虽然是用风独眼兽的尾巴做出来的，可是外表看起来和真鳗鱼没有什么两样。这个也给我一个吧，我想尝一尝。不过不要再做这个菜了，用风独眼兽的尾巴做菜感觉真……", "（嘛嘛……真像烤鳗鱼啊……真的是用风独眼兽的尾巴做的吗？还是做菜的时候做失败了？）"], {}, []], [2206, 0, "奇怪的料理3", ["又是为了找人帮忙来找我的？好！这次一定会做成功让你尝尝好吃的食物，你期待着吧。"], "", ["这次我要用冰独眼兽的尾巴做菜。以前用火独眼兽和风独眼兽的尾巴做的菜也就那样吧……冰独眼兽的尾巴不知道为什么给我很好的感觉，总觉得会取得大大的成功的。那么，请给我找50个冰独眼兽的尾巴。"], {}, []], [2206, 1, "奇怪的料理3", ["好了~现在开始做菜？（吱吱~唧唧~哈哈~）", "哦~冰独眼兽的尾巴跟它的名字一样是凉凉的啊。这次要和牛奶一起把尾巴冻起来做成棒棒冰。呃~很值得一试啊。不过我可不想再做一次了。"], "请帮我找来50个冰独眼兽的尾巴。", ["好了~我也给你点，尝一尝味道吧。怎么样？冰独眼兽的尾巴做成的菜味道怎么样？", "（嘛嘛……什么嘛……只不过是草莓味的棒棒冰嘛……这确实是用冰独眼兽的尾巴做的吗？）"], {}, []]], greeting="要看看粮食仓库的委托吗？";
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
