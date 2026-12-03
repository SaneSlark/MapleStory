// CMS072 client-backed ordinary quest entry. Native checks/actions own all rewards.
var npcId=2043000, maps=[922020300], entries=[[6361, 1, "帕普拉图斯的钥匙", ["怎么会到这里来的？你是谁？你手里的钥匙……我手里也有一副……你怎么拿到那个呢？这钥匙世上只有一副啊……", "把你拿在手上的钥匙给我看看。"], "帕普拉图斯的钥匙", ["确实是我的钥匙。这怎么会有2个呢？真是好神奇啊。"], {}, []], [6362, 0, "过去的帕普拉图斯", ["你说你见过我？奇怪了。我还是第一次见到你……而且这段期间也从来没有出去过。最近总有一种什么事情正在进行中的感觉。是说很好奇在做什么吗？恩……这个怎么讲呢？稍等……"], "过去的帕普拉图斯", ["你转头看看这个房间。你看完以后我自然会告诉你我正在干什么。"], {}, []], [6362, 1, "过去的帕普拉图斯", ["怎么样？这些奇怪的装置……难道不想去过去或是未来看看吗？我研究的项目就是这个。去往过去或未来的方法。要问我怎么去啊？恩……我在这附近转悠发现了所谓的“次元空间的龟裂”。当然了，这个名字是我起的……但是从龟裂中呢产生了时空的扭曲。利用这个扭曲，无论过去还是未来，我想去哪段时间都可以", "现在研究完成了百分之九十九了。恩……你说什么你说我的研究会成功哦？你怎么知道的呢？你还说见过我……我不是说了是第一次见你么！这么看来这钥匙……你到底是在哪里弄到的？你好像是从未来来的？", "从我这拿到钥匙，知道我的未来……你真的是见到未来的我然后来到这里的吗？不能相信啊。未来的我在做什么呢？你既然说研究成功了……我的心怦怦直跳啊。"], "过去的帕普拉图斯", ["我有很多关于未来的事情想问你。你又是怎么样来到了过去……但是！如果事先知道未来的话就没什么意思了。不管怎么样既然你认识未来的我，那么不得不说见到你很愉快。"], {}, []], [6363, 0, "新认识", ["恩……无论如何你总得回到未来去不是吗？虽然能够随心所欲的参与时空变形是件好事，但是这样也会扰乱时空。如果你一直停在这个时代的话，如果未来的你和过去的你见面了，不知道会发生什么样的事情啊。", "我的研究还差百分之一就能完成了。别人都说百分之一的可能性实际上没尝试过。你一定得回未来去……所以说你能不能帮助我找到再把你送回原来的时间的方法？"], "新认识", ["真的很相信我啊？怎么想也觉得可以当作实验对象……但是肯定是百分之百的成功。你刚才不也说了吗？我会成功的……", "来，我已经做好再把你送回原来的时间的准备了。为了打开次元空间还需要点时间。如果你回到未来以后又见到我的话，就打声招呼说见到你很愉快吧。也许那时候我就会记得你了也说不定呢……"], {}, []]], greeting="你是谁？怎么来到这里的？";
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
    cm.sendSimple(greeting+"\r\n"+menu+"\r\n#L"+choices.length+"#返回原来的时间#l");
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
    if(stage=="return"){
        var player=cm.getPlayer();
        var mark=cm.getQuestStatus(6363)==1;
        finish();
        cm.warp(220080000,0);
        if (mark && cm.getMapId()==220080000) player.updateInfoQuest(6364,"2");
        return;
    }
    if(stage=="menu"){
        if(selection==choices.length){
            stage="return";
            cm.sendYesNo("要返回原来的时间吗？");
            return;
        }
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
