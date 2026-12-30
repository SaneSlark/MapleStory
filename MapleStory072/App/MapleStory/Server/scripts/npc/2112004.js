function start(){cm.dispose();cm.openNpc(2112004,"pq072_rnj_npc");}
function action(mode,type,selection){cm.dispose();}

// Ordinary native quests coexist with the original service; Check/Act own conditions and rewards.
var linkOriginalStart=start,linkOriginalAction=typeof action=="function"?action:null;
var linkData=[[3369, 1, "罗密欧的礼物"], [3369, 0, "罗密欧的礼物"], [3370, 0, "罗密欧的花束"], [3373, 1, "朱丽叶的答礼"], [3374, 1, "为罗密欧写信"], [3374, 0, "为罗密欧写信"], [3375, 0, "罗密欧的情书"], [3378, 1, "朱丽叶的盒饭"], [3379, 1, "罗密欧的求婚"], [3379, 0, "罗密欧的求婚"]],linkMaps=[261000011],linkChoices=[],linkPicked=null,linkStage=-1,linkOrigin=-1;
function linkPlace(){return linkMaps.indexOf(cm.getMapId())>=0&&cm.getMapId()==linkOrigin&&cm.getPlayer().getEventInstance()==null;}
start=function(){linkOrigin=cm.getMapId();linkChoices=[];linkStage=-1;if(!linkPlace()){linkOriginalStart();return;}var menu="";for(var i=0;i<linkData.length;i++){var d=linkData[i],q=Packages.server.quest.MapleQuest.getInstance(d[0]);if(q.hasStartScript()||q.hasEndScript())continue;if(d[1]==0?q.canStart(cm.getPlayer(),cm.getNpc()):cm.getQuestStatus(d[0])==1){menu+="\r\n#L"+linkChoices.length+"#"+(d[1]==0?"[接受] ":"[继续] ")+d[2]+"#l";linkChoices.push(d);}}menu+=lostMenu(linkChoices);if(linkChoices.length==0){linkOriginalStart();return;}linkStage=0;cm.sendSimple("有什么需要帮助的吗？"+menu+"\r\n#L"+linkChoices.length+"#其他服务与对话#l");};
action=function(mode,type,selection){if(linkStage<0){if(linkOriginalAction!=null)linkOriginalAction(mode,type,selection);else cm.dispose();return;}if(linkStage==2)return;if(mode!=1||!linkPlace()){linkStage=2;cm.dispose();return;}
    if(linkStage==3){
        linkStage=2;
        var current=proposalRewards();
        if(selection!=Math.floor(selection) || selection<0 || selection>=rewards.length ||
           current[selection]!=rewards[selection]){cm.dispose();return;}
        if(!cm.canHold(current[selection],1)){cm.sendOk("请在消耗栏留出一个空位。");cm.dispose();return;}
        var player=cm.getPlayer(),client=cm.getClient();
        cm.dispose();client.removeClickedNPC();
        Packages.server.quest.MapleQuest.getInstance(3379).complete(player,2112004,java.lang.Integer.valueOf(selection),false);
        return;
    }
    if(linkStage==0){if(selection==linkChoices.length){linkStage=-1;linkOriginalStart();return;}if(selection!=Math.floor(selection)||selection<0||selection>=linkChoices.length){linkStage=2;cm.dispose();return;}linkPicked=linkChoices[selection];
        if(linkPicked[1]==2){
            linkStage=1;
            cm.sendYesNo(linkPicked[3]);
            return;
        }
        if(linkPicked[1]==1 && !Packages.server.quest.MapleQuest.getInstance(linkPicked[0]).canComplete(cm.getPlayer(),cm.getNpc())){
            linkStage=2;
            cm.sendOk("请先完成任务栏中的条件，物品和进度会保留。");
            cm.dispose();
            return;
        }
        storyPages=storyDialog[linkPicked[0]+":"+linkPicked[1]];
        storyPage=0;
        showStoryPage();
        return;
    }
    if(linkStage==4){
        var replies=storyPages[storyPage][1];
        if(replies.length && (selection!=Math.floor(selection) || selection<0 || selection>=replies.length || replies[selection]!=null)){
            linkStage=2;
            if(replies[selection])cm.sendOk(replies[selection]);
            cm.dispose();return;
        }
        storyPage++;
        showStoryPage();
        return;
    }
    linkStage=2;if(linkPicked[1]==2){recover(linkPicked);return;}var q=Packages.server.quest.MapleQuest.getInstance(linkPicked[0]);if(q.hasStartScript()||q.hasEndScript()){cm.dispose();return;}if(linkPicked[1]==0&&q.canStart(cm.getPlayer(),cm.getNpc())){cm.startClientNpcQuest(linkPicked[0]);return;}if(linkPicked[1]==1&&q.canComplete(cm.getPlayer(),cm.getNpc())){
        if(linkPicked[0]==3379){
            rewards=proposalRewards();
            if(!rewards.length){cm.dispose();return;}
            var menu="请选择一张卷轴。";
            for(var i=0;i<rewards.length;i++)
                menu+="\r\n#L"+i+"##i"+rewards[i]+"# #t"+rewards[i]+"##l";
            linkStage=3;cm.sendSimple(menu);return;
        }
        cm.completeClientNpcQuest(linkPicked[0]);return;}cm.sendOk("请先完成任务栏中的条件，物品和进度会保留。");cm.dispose();};

// Recover only the native start item of an active delivery.
var lostRows=[[3370, 2, 4031799, "冒、冒、冒险家？您把花送给朱丽叶了吗？嗯？您把雪原玫瑰弄丢了？怎、怎么会这样……没办法。我再做一朵花给您。这一次千万不要又弄丢了。快去帮我送给朱丽叶吧。"], [3375, 2, 4031778, "嗯？您把给朱丽叶的信弄丢了？啊，那请您不要担心。我仔细地看过好几遍，已经全都背下来了。不管要多少，我都能给您写。"]];
function lostReady(row){
    if(cm.getNpc()!=2112004 || cm.getMapId()!=261000011 || cm.getQuestStatus(row[0])!=1 || cm.haveItem(row[2]))return false;
    var storage=cm.getPlayer().getStorage();
    if(storage!=null){
        var it=storage.getItems().iterator();
        while(it.hasNext())if(it.next().getItemId()==row[2])return false;
    }
    return true;
}
function lostMenu(list){
    var menu="";
    for(var j=0;j<lostRows.length;j++){
        var row=lostRows[j];
        if(!lostReady(row))continue;
        menu+="\r\n#L"+list.length+"#补领#t"+row[2]+"##l";
        list.push(row);
    }
    return menu;
}
function recover(row){
    if(lostReady(row)){
        if(cm.canHold(row[2],1)){
            Packages.server.quest.MapleQuest.getInstance(row[0]).RestoreLostItem(cm.getPlayer(),row[2]);
            cm.sendOk(cm.haveItem(row[2])?"请收好#t"+row[2]+"#。":"未能补领，请稍后重试。");
        }else cm.sendOk("请在其他栏留出一个空位。");
    }
    cm.dispose();
}

// Quest 3379 indexes choices after filtering the native Act items by job.
var rewards=[];
function proposalRewards(){
    if(cm.getNpc()!=2112004 || cm.getMapId()!=261000011)return [];
    var q=Packages.server.quest.MapleQuest.getInstance(3379);
    if(!q.canComplete(cm.getPlayer(),cm.getNpc()) || !cm.haveItem(4031806))return [];
    var group=Math.floor(cm.getPlayer().getJob()/100);
    if(group<0 || group>5 && (group<10 || group>15))return [];
    var result=[],actions=q.getCompleteActs().iterator();
    while(actions.hasNext()){
        var items=actions.next().getItems();
        if(items==null)continue;
        for(var i=0;i<items.size();i++){
            var item=items.get(i);
            if(item.prop==-1 && (item.job<=0 || (item.job & (1<<group))!=0))result.push(item.itemid);
        }
    }
    return result;
}


// Quest.wz Say pages by quest and phase. Null marks the accepted option.
var storyPages=[],storyPage=0,storyDialog={
    "3369:1": [
        ["哇啊啊！您帮我找到５月的露水了啊！真是太谢谢您了！有了这个的话，我就能让雪原玫瑰开花了！", []]
    ],
    "3369:0": [
        ["您好，冒险家……之前多谢您的帮助，现在我和朱丽叶的关系得到了认可……呼……您问我为什么要叹气？这个嘛……就是因为那个啦……\r\n#b#L0# (……？)#l", [null]],
        ["以前和朱丽叶谈恋爱，因为很难见面，所以没多大感觉……不过正式开始恋爱之后，困难的事情反而比以前更多了！应该去哪里约会，应该送什么礼物给她，在纪念日应该带她去哪里……呃啊啊啊！\r\n#b#L0# (……这人，一定是头一次谈恋爱！)#l", [null]],
        ["我想给朱丽叶送礼物，但不知道该送什么好。朱丽叶喜欢蝎子，我在想是不是可以把它作为礼物……不过总觉得很奇怪！应该送什么给女孩子才好啊～！！！\r\n#b#L0#送花不是很好吗？#l", [null]],
        ["花，送花吗？但是花能用来干什么啊……？啊，看来女人们一般都喜欢话啊……我还一次都没给朱丽叶送过礼物。花的话……到底应该怎么办才好呢……您，您能帮帮我吗？", []]
    ],
    "3370:0": [
        ["啊！冒险家！我正在等着您呢！我想按您说的那样，送花给朱丽叶做礼物。所以我试着炼成雪原玫瑰……嗯？你问我是不是失败了？怎么可能！当然成功了！", []],
        ["不过……要给要送花给朱丽叶的话，还有一个问题。只有您能帮我解决这个问题。冒险家……请您帮帮我！", []]
    ],
    "3373:1": [
        ["啊……冒险家。按您说的送了花给朱丽叶，听说朱丽叶非常高兴。这都是托您的福。真是谢谢……哎……但是，您手里拿着的什么啊？", []]
    ],
    "3374:1": [
        ["好了，现在开始，我要用适合朱丽叶的词语组合出一些赞美她的句子。请您帮我选择一下合适的单词。\r\n#b#L0#美丽高贵的朱丽叶#l  \r\n#b#L1#像恐龙一样美丽的朱丽叶#l  \r\n#b#L2#想猫一样美丽的朱丽叶#l  \r\n#b#L3#像红薯一样美丽的朱丽叶#l", [null, "嗯……您觉得这真的合适吗？我是因为之前配制过恐龙用的试剂，所以才想起了这个单词……真的合适吗？", "嗯……您觉得这真的合适吗？我是因为之前配制过猫咪用的试剂，所以才想起了这个单词……真的合适吗？", "嗯……您觉得这真的合适吗？我是因为之前配制用在红薯上的试剂，所以才想起了这个单词……真的合适吗？"]],
        ["接着是下一组单词。请您看清楚，然后把适合写进信里的挑选出来。\r\n#b#L0#看着你那像洛伊德一样的目光#l  \r\n#b#L1#看着你那像麦麦德一样的目光#l  \r\n#b#L2#看着你那像星光一样闪亮的目光?#l  \r\n#b#L3#看着你那像激光一样的目光#l", ["当然，朱丽叶是很喜欢洛伊德，不过……这么比喻真的没关系吗？", "当然，朱丽叶是和麦麦德关系很好，不过……这么比喻真的没关系吗？", null, "虽然有的时候会有错觉，感觉朱丽叶的眼睛里好像射出了激光，不过…………这么比喻真的没关系吗？"]],
        ["接着是下一组单词。请您看清楚，然后把适合写进信里的挑选出来。\r\n#b#L0#我的心像暴风雨中的大海一样上下翻腾。#l  \r\n#b#L1#突然很想吃鲶鱼。#l  \r\n#b#L2#很想和你一起研究炼金术。#l  \r\n#b#L3#害怕得想要逃跑。#l", [null, "虽然朱丽叶很喜欢吃鲶鱼料理，不过……这么些真的没关系吗？", "我真的很喜欢和朱丽叶在一起研究炼金术！……虽然呆一段时间，就会因为意见不合而吵架。", "虽然有时候会觉得她有点可怕，不过我还是很爱她。"]],
        ["接着是下一组单词。请您看清楚，然后把适合写进信里的挑选出来。\r\n#b#L0#像阿里安特的风沙一样可怕地#l  \r\n#b#L1#像蝙蝠怪一样邪恶地#l  \r\n#b#L2#像沙漠土拨鼠一样躲着#l  \r\n#b#L3#像一对白雪人和企鹅王一样情意绵绵地#l", ["嗯……这个单词真的适合用作情书里吗？", "嗯……这个单词真的适合用作情书里吗？", "嗯……这个单词真的适合用作情书里吗？", null]],
        ["接着是下一组单词。请您看清楚，然后把适合写进信里的挑选出来。\r\n#b#L0#和你永远在一起玩小游戏。#l  \r\n#b#L1#和你永远在一起打猎。#l  \r\n#b#L2#和你永远在一起。#l  \r\n#b#L3#和你永远在一起交易。#l  ", ["和朱丽叶一起玩小游戏当然会很快乐……不过信里面真的适合用这个单词吗？", "和朱丽叶一起打猎……？一起研究也许还行。我们都是炼金术士，让我们去打猎？", null, "嗯……交易吗？这个单词虽然不坏，不过应该会有更好的吧？"]],
        ["然后再写上最后一句话，应该就行了。最后一句应该些什么呢？这个……应该有固定的格式吧？#b朱丽叶，我爱你。#k ", []]
    ],
    "3374:0": [
        ["您好，冒险家……呼……原来世界上真的还有比炼金术公式更难的事啊……没想到恋爱竟然会这么困难。\r\n#b#L0# (看来果然是穿不上朱丽叶做的衣服！)#l", [null]],
        ["收到了朱丽叶的礼物，我当然非常高兴。既然收到了礼物，我该怎么向她表达我的心情呢……真让人头疼。花已经送了，我想做点别的事情,所以我正在写信……\r\n#b#L0# (不是为衣服而头疼，这更让人吃惊。)#l", [null]],
        ["该写些什么东西完全找不到感觉。冒险家……您写过#b情书#k吗？如果写过的话，这次希望您能帮我一次！", []]
    ],
    "3375:0": [
        ["冒险家，您看！终于把信写完了。为了写出这封信，我不知道浪费了多少张纸……呵呵呵。收到这封信的话，朱丽叶一定会很高兴吧？好了……冒险家，请您帮我把这封信交给#b朱丽叶#k吧。", []]
    ],
    "3378:1": [
        ["写了信之后，我说怎么朱丽叶不给我回信呢。原来是在准备这个啊。朱丽叶亲手制作的料理……真的好期待。谢谢您把盒饭送过来，冒险家。", []]
    ],
    "3379:1": [
        ["啊……这就是那个戒指啊。真是谢谢您，冒险家。我和朱丽叶之间的爱可以变得这么深，全都是托您的福。真是谢谢您。", []],
        ["现在……就剩下向朱丽叶求婚了。虽然不知道她会怎么回答……但是不管她会怎么回答，我一定会在您的面前保持坚强。", []]
    ],
    "3379:0": [
        ["呼……呼……呼……冒险家。我做出了一个重大决定。我、我想向朱丽叶……求婚。是不是太快了点啊？也许会有点……不过我还是想向她求婚。我已经决定了。", []],
        ["虽然我有很多的缺点和不足，但是朱丽叶的话，我相信她应该会理解我的。即使不能马上结婚，我也想尽快和她订婚，然后把这个好消息告诉大家。", []],
        ["您一直看着我们两个走到了现在。您能……理解我的心吗？", []]
    ]
};
function showStoryPage(){
    var row=storyPages[storyPage];
    if(storyPage==storyPages.length-1){
        linkStage=1;
        cm.sendYesNo(row[0]);
    }else{
        linkStage=4;
        if(row[1].length)cm.sendSimple(row[0]);
        else cm.sendNext(row[0]);
    }
}
