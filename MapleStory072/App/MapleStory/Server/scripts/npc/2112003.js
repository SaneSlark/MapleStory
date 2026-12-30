function start(){cm.dispose();cm.openNpc(2112003,"pq072_rnj_npc");}
function action(mode,type,selection){cm.dispose();}

// Ordinary native quests coexist with the original service; Check/Act own conditions and rewards.
var linkOriginalStart=start,linkOriginalAction=typeof action=="function"?action:null;
var linkData=[[3370, 1, "罗密欧的花束"], [3371, 0, "朱丽叶的心"], [3372, 1, "西琳的裁缝法"], [3373, 0, "朱丽叶的答礼"], [3375, 1, "罗密欧的情书"], [3376, 1, "朱丽叶的感动"], [3376, 0, "朱丽叶的感动"], [3378, 0, "朱丽叶的盒饭"]],linkMaps=[261000021],linkChoices=[],linkPicked=null,linkStage=-1,linkOrigin=-1;
function linkPlace(){return linkMaps.indexOf(cm.getMapId())>=0&&cm.getMapId()==linkOrigin&&cm.getPlayer().getEventInstance()==null;}
start=function(){linkOrigin=cm.getMapId();linkChoices=[];linkStage=-1;if(!linkPlace()){linkOriginalStart();return;}var menu="";for(var i=0;i<linkData.length;i++){var d=linkData[i],q=Packages.server.quest.MapleQuest.getInstance(d[0]);if(q.hasStartScript()||q.hasEndScript())continue;if(d[1]==0?q.canStart(cm.getPlayer(),cm.getNpc()):cm.getQuestStatus(d[0])==1){menu+="\r\n#L"+linkChoices.length+"#"+(d[1]==0?"[接受] ":"[继续] ")+d[2]+"#l";linkChoices.push(d);}}menu+=lostMenu(linkChoices);if(linkChoices.length==0){linkOriginalStart();return;}linkStage=0;cm.sendSimple("有什么需要帮助的吗？"+menu+"\r\n#L"+linkChoices.length+"#其他服务与对话#l");};
action=function(mode,type,selection){if(linkStage<0){if(linkOriginalAction!=null)linkOriginalAction(mode,type,selection);else cm.dispose();return;}if(linkStage==2)return;if(mode!=1||!linkPlace()){linkStage=2;cm.dispose();return;}if(linkStage==0){if(selection==linkChoices.length){linkStage=-1;linkOriginalStart();return;}if(selection!=Math.floor(selection)||selection<0||selection>=linkChoices.length){linkStage=2;cm.dispose();return;}linkPicked=linkChoices[selection];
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
    linkStage=2;if(linkPicked[1]==2){recover(linkPicked);return;}var q=Packages.server.quest.MapleQuest.getInstance(linkPicked[0]);if(q.hasStartScript()||q.hasEndScript()){cm.dispose();return;}if(linkPicked[1]==0&&q.canStart(cm.getPlayer(),cm.getNpc())){cm.startClientNpcQuest(linkPicked[0]);return;}if(linkPicked[1]==1&&q.canComplete(cm.getPlayer(),cm.getNpc())){cm.completeClientNpcQuest(linkPicked[0]);return;}cm.sendOk("请先完成任务栏中的条件，物品和进度会保留。");cm.dispose();};

// Recover only the native start item of an active delivery.
var lostRows=[[3373, 2, 4031777, "冒险家……您怎么能这样呢？竟然把我竭尽心力制作出来的世界上仅此一件的衣服丢了……幸好我在上面装了#r位置追踪珠#k，还算万幸……这次我就再拜托您一次，请您一定要小心一点，尽快帮我交给罗密欧。"], [3378, 2, 4031779, "我担心您把盒饭弄丢，所以在盒饭上安装了追踪装置。没想但您真的弄丢了。这是要送给罗密欧的盒饭，请您别又在路上弄丢了。"]];
function lostReady(row){
    if(cm.getNpc()!=2112003 || cm.getMapId()!=261000021 || cm.getQuestStatus(row[0])!=1 || cm.haveItem(row[2]))return false;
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

// Quest.wz Say pages by quest and phase. Null marks the accepted option.
var storyPages=[],storyPage=0,storyDialog={
    "3370:1": [
        ["您好，冒险家……？有什么事吗……？嗯？您是说罗密欧让您把这朵花送给我吗？哎呀……", []]
    ],
    "3371:0": [
        ["您好，冒险家……之前是您帮罗密欧送的礼物吧？那个时候我太开心了，没来得及和您道谢。真是谢谢您。呵呵，罗密欧竟然给我准备了那样的礼物。真是让我既吃惊又高兴。所以我想回送罗密欧什么礼物。", []],
        ["答礼的话，最后应该是亲手制作的东西，所以我想为罗密欧做一件衣服。虽然我之前没做过裁缝活……罗密欧收到礼物的话，一定也会非常开心的。所以我想努力试试！所以……您能稍微帮帮我吗？", []]
    ],
    "3372:1": [
        ["冒险家……您帮我找到了西琳了吗？啊……这就是写着西琳的裁缝秘方的服装样纸啊。真是太感谢了。", []]
    ],
    "3373:0": [
        ["呼……冒险家！看！送给罗密欧的衣服做好了！很漂亮吧？\r\n#b#L0# (漂亮是很漂亮……)#l", [null]],
        ["西琳在样纸上写了详细的制作方法，所以做起来要比想象的快得多。真是既特别又漂亮的衣服啊。呵呵。\r\n#b#L0# (说的是没错，不过……)#l", [null]],
        ["我一边想象罗密欧穿着衣服的样子一边做，做的时候真的很快乐。我一直以为只有炼金术很有意思呢。没想到做裁缝也挺有意思的。\r\n#b#L0#(穿着女人衣服的罗密欧？！)#l", [null]],
        ["现在只要把衣服送给罗密欧就行了。罗密欧收到了衣服之后会是怎么样的表情呢？一定会很吃惊，不过一定也会很高兴的，对吧？啊啊，好期待……\r\n#b#L0# (真的要把女人衣服送给罗密欧做礼物吗！)#l", [null]],
        ["哈，不过当面把礼物交给罗密欧，还是觉得很难为情。如果可以的话，冒险家您……能帮我把这件衣服送给罗密欧吗？", []]
    ],
    "3375:1": [
        ["咦，冒险家。这次又有什么事情呢？该不会又是罗密欧……？罗密欧这次让您把信交给我？", []]
    ],
    "3376:1": [
        ["啊，您去后街小贩那里把菜单买回来啦。真是谢谢您！我得赶紧照着它开始做料理了。满怀着对罗密欧的爱～", []]
    ],
    "3376:0": [
        ["冒险家。#r爆炒蝎尾#k和#r烤沙漠蛇#k中间，罗密欧会喜欢哪个呢？啊啊，虽然得去很远的地方找材料，不过清蒸紫刺豚会不会更好啊～？您觉得呢？\r\n#b#L0# 您、您在说什么啊？#l", [null]],
        ["从罗密欧那里收到了那样的信，我怎么能没有一点表示呢？所以我在想要不要给罗密欧做一些特别的料理，作为答礼。如果能做一个美味的盒饭给他的话，罗密欧一定会很高兴吧？\r\n#b#L0#……(还能活着就算万幸了！)#l", [null]],
        ["我虽然一次都没做过料理，不过既然有做衣服的先例，应该不必太担心，努力试着去做就行。但是我不知道应该做什么料理好……您是怎么想的呢？\r\n#b#L0#普通的料理难道不好吗？#l", [null]],
        ["普通的料理？也对……有时平凡的东西反而可以成为最特别的东西，那也不坏。嗯……可以的话，你能帮我去购买美味的料理菜单吗？", []]
    ],
    "3378:0": [
        ["您看，冒险家。给罗密欧的盒饭做好了。是酸甜可口的蛋包饭。呵呵，虽然担心是不是太平常了，不过我想罗密欧的话，一定会喜欢的，对吧？请您赶快帮我把它送给罗密欧吧", []]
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
