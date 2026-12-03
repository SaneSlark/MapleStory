/* Author: aaroncsn(MapleSea Like)(Incomplete)
	NPC Name: 		Pam
	Map(s): 		Leafre: Pam's House(240000006)
	Description: 		Unknown
*/

// CMS072 client-backed ordinary quest entry. Native checks/actions own all rewards.
var npcId=2081004, maps=[240000006], entries=[[3703, 0, "潘姆的任务", ["啦啦啦~你好，我正在给这些蛋唱摇篮曲呢。听摇篮曲蛋也许能睡的更香。听村长说多听好听的歌有好处。", "我不但给蛋唱歌还想给它们演奏乐器，可是村子里没有我能演奏的乐器。听说树林里的变种侏儒怪有小排笛，你有没有见过?我觉得把那些小排笛收集起来可以做个大排笛，可以帮我收集吗?"], "在#m240000000#见到在给蛋唱歌的 #p2081004#。 #p2081004#既爱唱歌也爱演奏，他希望制作一支长笛，并委托我去找暴躁的妖怪 #r#o7130004#，收集回来 50个#b#t4000231#。\\n\\n#t4000231#  #b#c4000231##k / 50", [], {}, []], [3703, 1, "潘姆的任务", ["谢谢。那是变种侏儒怪的排笛吗?虽然不太好，修一修也能做个很棒的排笛。谢谢。"], "在#m240000000#见到在给蛋唱歌的 #p2081004#。 #p2081004#既爱唱歌也爱演奏，他希望制作一支长笛，并委托我去找暴躁的妖怪 #r#o7130004#，收集回来 50个#b#t4000231#。\\n\\n#t4000231#  #b#c4000231##k / 50", [], {}, []], [3704, 0, "制药的材料", ["好担心。不久前有人到森林里被卷入半人马的领土争夺战争，受伤回来了。听说住在塔林深处的半人马之间的关系不太好...真另人担心。", "听村长说只有邪恶绵羊嚼过的草能制作治疗药。可是我们刺猬族讨厌打仗，所以无法靠近邪恶绵羊。能为我们村里的人收集#b#t4000241#80个#k?"], "神木村好像出了什么事。询问潘姆后得知村里的刺猬族在森林里遇到了凶恶的半人马，受伤严重。与村长对话后得知要配制刺猬族的疗伤药需要80个 #b#t4000241#，为了拯救受伤的刺猬族，去收集80个 #b#t4000241#吧。\\n\\n#t4000241#  #b#c4000241##k / 80", [], {}, []], [3704, 1, "制药的材料", ["天啊!这么快就拿到了?制作治疗药这些就足够了。非常感谢。"], "神木村好像出了什么事。询问潘姆后得知村里的刺猬族在森林里遇到了凶恶的半人马，受伤严重。与村长对话后得知要配制刺猬族的疗伤药需要80个 #b#t4000241#，为了拯救受伤的刺猬族，去收集80个 #b#t4000241#吧。\\n\\n#t4000241#  #b#c4000241##k / 80", [], {}, []]], greeting="我正给龙蛋唱歌呢。";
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
