// CMS072 client-backed ordinary quest entry. Native checks/actions own all rewards.
var npcId=2101001, maps=[260000200], entries=[[3906, 0, "智由拉的姐姐", ["你好…… 这个，探险家进过宫殿了吗？什么？为什么问这个？这个…… 事实上，我姐姐住在宫殿。所以想打听一下…… \r\n#L0# #b 姐姐在宫殿里，不是很好吗？#l", "不是！姐姐讨厌去宫殿！但士兵们过来强行把她带过去了…… 姐姐是不想去的…… 因为王妃知道姐姐很会讲故事，所以才强行把她拉进宫内。探险家…… 如果您能进宫，请代我问个好吧。"], "", ["真是感谢您。姐姐会讲很多故事。声音也很动听…… 姐姐讲的故事比别人的更加动听…… 一定要找到我姐姐把#p2101001#的祝福传给她。"], {"0": {"options": [0], "correct": 0, "wrong": []}}, []], [3907, 1, "姐姐的信", ["探险家先生？见到姐姐了吗？啊…… 这是姐姐的信？！幸好，姐姐平安无事！因为听说王妃是很可怕的人，我一直在担心！真是万幸啊……！"], "还没见到姐姐吗？姐姐应该在宫殿。", ["我先看姐姐的信，可以稍等一下吗？"], {}, []], [3908, 0, "为姐姐准备的礼物", ["探险家先生。很感谢您代我向我姐姐问好。而且还帮忙递信…… 真是感谢您。这个…… 如果去宫殿的话，可以再请求您一件事情吗？"], "", ["依信的内容来看，姐姐好像一直在给王妃讲故事。一直讲故事，嗓子一定很痛吧？想给姐姐送润喉的，以#t4000331#制成的茶。但#o2100104#太强了……", "哪怕是#r#o2100104##k，探险家先生应该也可以抓住吧？请给姐姐#b#t4000331# 20个#k吧。求您了。"], {}, []]], greeting="太想念姐姐了......为什么王妃把姐姐抓起来呢？姐姐也没有犯任何罪......";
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
