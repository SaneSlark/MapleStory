// CMS072 client-backed ordinary quest entry. Native checks/actions own all rewards.
var npcId=9250013, maps=[500000000], entries=[[4213, 1, "加入水上市场维护队3", ["（呼呼。。）啊~好困~你有什么事？拿来了维护队加入许可证？我看看。。。"], "#b#p9250005##k盖上了确认印章后告诉我，下一名队员 #b#p9250013##k在等我，嘿嘿。。就剩下了3名队员了。", ["想加入维护队的新。。。（呼呼）成员（呼呼）啊！现在太困了，我休息一下再慢慢看许可证，你过一会儿再来吧。"], {}, []], [4214, 0, "加入水上市场维护队4", ["唔。看完了许可证了，也不知道你有没有资格加入，既然其他人已经认可了，我也没话说。相信你盖章了。"], "#b#p9250013##k告诉我村里的长老#b#p9250014##k也是队员。听说长老住的地方在通过沼泽地带的孤立的一个地方，出发！！！", ["2504年那场起义， #b#p9250014##k发起的。来来往往很多人，长老聚集了很多人商议村里的政策。。。然后。。。记性不好想不起来了。。。", "反正#b#p9250014##k是村里的重要人物，任何事情都要通过他的同意，你拿着许可证去找他吧。"], {}, []]], greeting="天气越热，越犯困~呼~呼~";
var choices=[], picked=null, page=0, stage="menu", closed=false, started=false, origin=-1, rewardIndex=-1;
function finish(){closed=true;cm.dispose();}
function validPlace(){
    return cm.getNpc()==npcId && maps.indexOf(cm.getMapId())>=0 && (origin<0 || origin==cm.getMapId());
}
var supplyRecovery=[[4214, 2, 4031385, "什么？把加入许可证弄丢了？这么重要的东西。。。再给你一个别再弄丢了，去吧！"]];

    function supplyIsMissing(recovery){
        if(!validPlace() || cm.getQuestStatus(recovery[0])!=1 || cm.haveItem(recovery[2]))return false;
        var storage=cm.getPlayer().getStorage();
        if(storage!=null){
            var stored=storage.getItems().iterator();
            while(stored.hasNext())if(stored.next().getItemId()==recovery[2])return false;
        }
        return true;
    }

    function recoverSupply(){
        if(!supplyIsMissing(picked)){finish();return;}
        var item=picked[2];
        if(!cm.canHold(item,1)){
            cm.sendOk("请先在其他栏留出一个空位。");
            finish();return;
        }
        Packages.server.quest.MapleQuest.getInstance(picked[0]).RestoreLostItem(cm.getPlayer(),item);
        cm.sendOk(cm.haveItem(item) ? "#t"+item+"#已补领。" : "补领失败，请稍后重试。");
        finish();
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
    for(var j=0;j<supplyRecovery.length;j++){
            var recovery=supplyRecovery[j];
            if(supplyIsMissing(recovery)){
                menu+="\r\n#L"+choices.length+"#补领#t"+recovery[2]+"##l";
                choices.push(recovery);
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
            if(picked[1]==2){
                if(!supplyIsMissing(picked)){finish();return;}
                stage="recover";cm.sendYesNo(picked[3]);return;
            }
        if(!ready()){cm.sendOk(picked[4] || "任务条件尚未完成，请查看任务栏中的要求。");finish();return;}
        stage="before";page=0;showBefore();return;
    }
    if(stage=="recover"){recoverSupply();return;}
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
