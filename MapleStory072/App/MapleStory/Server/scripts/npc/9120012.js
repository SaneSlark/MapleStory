// CMS072 client-backed ordinary quest entry. Native checks/actions own all rewards.
var npcId=9120012, maps=[801000000], entries=[[8007, 0, "受伤的猫", ["喂一些饲料给受伤的猫好吗？感觉它遍体鳞伤，而且好像还饿着肚子…。"], "给了可怜的#b受伤的猫#k一些食物。", ["抱歉提出过分的请求。那样的话…原来你是真的很忙…知道啦~！ 不过，如果下次有空的话能不能帮我忙啊？"], {}, []], [8007, 1, "受伤的猫", ["因为肚子饿，现在连动都动不了。快给我一些吃的…。"], "给了可怜的#b受伤的猫#k一些食物。", ["哇啊~！ 谢谢…。也有亲切的人啊…。嗯？ 因为猫咪说人话而惊讶吗~？ 对~我，是怪物猫咪~！ 谁会喜欢这样~？ 为什么都认为我是怪物而伤害我啊~！ 不过，你却帮助了我~。你是我的恩人~。如果有什么困难，无论是什么只要我能做到的都会帮你~。"], {}, []], [8018, 0, "哭泣的美代子", ["去看一看美代子正在哭泣的地方吧。"], "跟哭泣的美代子说话。", [" 好像美代子还在哭泣。问一问是什么事。"], {}, []], [8009, 1, "学猫语", ["学猫语"], "", ["有什么困难的事吗~？……喵~呜~~，那是这个村里的头目猫咪~！ 也许头目要跟你说什么吧~。那么，我教你一些猫语~。不过，猫语也有方言喵~呜。能听懂的，也只有这个村里的猫咪，要注意啊！"], {}, []], [8019, 0, "用猫语与波斯猫对话", ["既然现在学会了猫语，就去波斯猫那吧。"], "", ["那么，加油啊~！"], {}, []]], greeting="好痛！！…喵喵";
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
