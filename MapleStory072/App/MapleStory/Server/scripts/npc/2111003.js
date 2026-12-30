/* Author: aaroncsn(MapleSea Like)(Incomplete)
	NPC Name: 		Humanoid A
	Map(s): 		Sunset Road: Magatia(2610000000)
	Description: 		Unknown
*/

function start(){
	cm.sendOk("我想是一个人，一个人有着温暖的心脏......这样也许我可以牵她的手。不幸的是，现在这是不可能的.");
	cm.dispose();
	}
// Ordinary native quests coexist with the original service; Check/Act own conditions and rewards.
var linkOriginalStart=start,linkOriginalAction=typeof action=="function"?action:null;
var linkData=[[3332, 1, "琦尼的朋友人造人A"], [3332, 0, "琦尼的朋友人造人A"], [3333, 0, "给琦尼的礼物"], [3334, 0, "人造人A"], [3334, 1, "人造人A"], [3335, 0, "雪原玫瑰"], [3355, 1, "人造人A的记忆"], [3356, 0, "德朗博士是谁"]],linkMaps=[261000000],linkChoices=[],linkPicked=null,linkStage=-1,linkOrigin=-1;
function linkPlace(){return linkMaps.indexOf(cm.getMapId())>=0&&cm.getMapId()==linkOrigin&&cm.getPlayer().getEventInstance()==null;}
start=function(){linkOrigin=cm.getMapId();linkChoices=[];linkStage=-1;if(!linkPlace()){linkOriginalStart();return;}var menu="";for(var i=0;i<linkData.length;i++){var d=linkData[i],q=Packages.server.quest.MapleQuest.getInstance(d[0]);if(q.hasStartScript()||q.hasEndScript())continue;if(d[1]==0?q.canStart(cm.getPlayer(),cm.getNpc()):cm.getQuestStatus(d[0])==1){menu+="\r\n#L"+linkChoices.length+"#"+(d[1]==0?"[接受] ":"[继续] ")+d[2]+"#l";linkChoices.push(d);}}menu+=lostMenu(linkChoices);if(linkChoices.length==0){linkOriginalStart();return;}linkStage=0;cm.sendSimple("有什么需要帮助的吗？"+menu+"\r\n#L"+linkChoices.length+"#其他服务与对话#l");};
action=function(mode,type,selection){if(linkStage<0){if(linkOriginalAction!=null)linkOriginalAction(mode,type,selection);else cm.dispose();return;}if(linkStage==2)return;if(mode!=1||!linkPlace()){linkStage=2;cm.dispose();return;}if(linkStage==0){if(selection==linkChoices.length){linkStage=-1;linkOriginalStart();return;}if(selection!=Math.floor(selection)||selection<0||selection>=linkChoices.length){linkStage=2;cm.dispose();return;}linkPicked=linkChoices[selection];linkStage=1;if(linkPicked[1]==2){cm.sendYesNo(linkPicked[3]);return;}cm.sendYesNo("要"+(linkPicked[1]==0?"接受":"完成")+"任务【"+linkPicked[2]+"】吗？");return;}linkStage=2;if(linkPicked[1]==2){recover(linkPicked);return;}var q=Packages.server.quest.MapleQuest.getInstance(linkPicked[0]);if(q.hasStartScript()||q.hasEndScript()){cm.dispose();return;}if(linkPicked[1]==0&&q.canStart(cm.getPlayer(),cm.getNpc())){cm.startClientNpcQuest(linkPicked[0]);return;}if(linkPicked[1]==1&&q.canComplete(cm.getPlayer(),cm.getNpc())){cm.completeClientNpcQuest(linkPicked[0]);return;}cm.sendOk("请先完成任务栏中的条件，物品和进度会保留。");cm.dispose();};

// Recover only the native start item of an active delivery.
var lostRows=[[3333, 2, 4031693, "您把#t4031693#弄丢了？怎么会这样……幸亏我之前多做了几个。请您把这个送给#p2111005#吧。"], [3356, 2, 4031743, "您把我之前给您的药弄丢了啊。幸亏有认识的人捡到了交给了我。虽然不知道是什么药，但也许是很重要的东西，所以请您小心保管。快送到#b#m261000000##k大人那里去吧。"]];
function lostReady(row){
    if(cm.getNpc()!=2111003 || cm.getMapId()!=261000000 || cm.getQuestStatus(row[0])!=1 || cm.haveItem(row[2]))return false;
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
