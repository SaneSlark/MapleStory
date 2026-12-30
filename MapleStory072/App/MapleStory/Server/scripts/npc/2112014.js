// CMS client Quest Check/Say/Act relationships; no invented rewards.
function start() { qfresh=true; if (!qQuestAction(1,0,0)) { cm.sendOk("我正在继续研究炼金术。有什么事情的话，再来找我吧。"); cm.dispose(); } }
function action(mode,type,selection) { qQuestAction(mode,type,selection); }
/* AUTO-QUEST-BEGIN */
/* CMS client Quest.wz Check/QuestInfo/Say; server validates requirements and applies Act rewards. */
var qstatus=-1, qactive=false, qfresh=false, qchosen=null, qchoices=[];
var qdata=[[3363, 1, "法兰肯研究1", ""], [3364, 0, "法兰肯研究2", "抱歉让你久等了！来，这是#b法兰肯洛伊德的设计图#k！这应该会对琦尼研究法兰肯洛伊德有很多帮助。你能帮我把法兰肯洛伊德的设计图交给琦尼吗？"], [3365, 1, "犹泰的委托", "这段时间谢谢你帮助我进行研究。这对我的研究帮助很大。真的，好像总是要你帮忙，真是对不起……"], [3365, 0, "犹泰的委托", "你问我为什么现在还呆在这种地下研究室里？这个嘛……虽然我把偷的东西都还了回去，也获得了协会会长们的原谅，但是我没有站出来的勇气。之前一直发疯似的想要制造出新的东西，现在我想在这里静静地从事研究，顺便整理一下过去的研究。"], [3366, 1, "制作试剂", "试剂配好了啊……真了不起。应该是挺不容易的事，做得挺不错。有了这个我就不用为接下去的实验中要用到的试剂担心了。"], [3366, 0, "制作试剂", "我想拜托你的事情是制作试剂。制作试剂需要精确的计算，但是那一部分我已经计算过了，你只要留意速度就行了。怎么样？你能帮我吗？"], [3367, 1, "整理研究文件", "哦哦！书房里的研究文件全都找到了啊！真是谢谢你。书房里堆得乱七八糟的，一定挺不容易找的吧……辛苦了。"], [3367, 0, "整理研究文件", "我要拜托你的事情是整理研究文件。这段时间以来，研究用的文件都随便散放在各个地方，我完全没办法整理出来。你只要帮我把过去的文件都找出来就行了。怎么样？你能帮我吗？"], [3368, 1, "去除研究妨碍物", "啊……看来你把妨碍研究的家伙全都清除了啊。我就知道像你这么强壮的冒险家应该没有问题。真是谢谢你。"], [3368, 0, "去除研究妨碍物", "我要拜托你的事情是清除怪物。你问我实验室里为什么会有怪物？这个么……都是过去做实验的时候制造出来的怪物，操纵用的炼成阵坏了……我想请你帮我清除#r研究妨碍物#k，怎么样？可以吗？"], [3382, 1, "犹泰的报答", ""], [3382, 0, "犹泰的报答", "好久不见。对了，#m261000000#没出什么事吧？我一直呆在家里看书，完全不知道外面发生了什么……嗯……？干嘛突然问起我的研究啊？……！你手里拿着的难道是#t4001159#和#t4001160#吗……？"]];
var researchIntro = ["啊……你是……很高兴见到你。我一直在等你来找我的研究室。多亏你我才能打起精神，连谢谢都没能和你说一声，让我觉得很过意不去。真是太谢谢你了。有什么我可以帮忙的吗？只要是我犹泰做得到的，不管什么事情我都可以帮你。\r\n#b#L0# 有个叫琦尼的孩子想了解你的法兰肯洛伊德。#l", "哦哦，是吗？这真让人高兴……！我的研究一直得不到人们的认可，居然有人想要学习……我真的，真的非常高兴……啊，不对。法兰肯洛伊德对吧？你稍微等一会儿！"];
function qQuestAction(mode,type,selection) {
    if (!qactive) {
        if (!qfresh || mode!=1) return false;
        qfresh=false; qchoices=[];
        var menu="";
        for(var i=0;i<qdata.length;i++) {
            var d=qdata[i], state=cm.getQuestStatus(d[0]);
            var quest=Packages.server.quest.MapleQuest.getInstance(d[0]);
            if ((d[1]==0 && quest.canStart(cm.getPlayer(),cm.getNpc())) || (d[1]==1 && state==1)) {
                menu+="\r\n#L"+qchoices.length+"#"+(d[1]==0?"[接受] ":"[完成] ")+d[2]+"#l";
                qchoices.push(d);
            }
        }
        if(needsReagents()){
            menu+="\r\n#L"+qchoices.length+"#领取实验室试剂材料#l";
            qchoices.push([3366,3]);
        }
        menu+=lostMenu(qchoices);
        if(qchoices.length==0) return false;
        if(typeof qOrigAction=="function") menu+="\r\n#L"+qchoices.length+"#其他服务与对话#l";
        qactive=true; qstatus=0; cm.sendSimple(menu); return true;
    }
    if(mode!=1) { qactive=false; qfresh=false; cm.dispose(); return true; }
    if(qstatus==0) {
        if(selection==qchoices.length && typeof qOrigAction=="function") {qactive=false;return false;}
        if(selection!=Math.floor(selection) || selection<0 || selection>=qchoices.length) { cm.dispose(); return true; }
        qchosen=qchoices[selection]; qstatus=1;
        if(researchPages[qchosen[0]]){
            if(!labPlace()){qactive=false;cm.dispose();return true;}
            if(qchosen[1]==0){
                qstatus=6;
                researchPage=0;
                showResearch();
            }else if(qchosen[0]==3382){
                qactive=false;
                if(cm.getQuestStatus(3365)==2 && cm.getQuestStatus(3382)==1)
                    cm.completeClientNpcQuest(3382);
                else cm.dispose();
            }else if(Packages.server.quest.MapleQuest.getInstance(3365).canComplete(cm.getPlayer(),cm.getNpc())){
                cm.sendYesNo("这段时间谢谢你帮助我进行研究。这对我的研究帮助很大。真的，好像总是要你帮忙，真是对不起……");
            }else{
                qactive=false;
                cm.sendOk("好像帮助研究的工作还有没做完的……再努把力。");
                cm.dispose();
            }
            return true;
        }
        if(labTasks[qchosen[0]]){
            if(!labPlace()){qactive=false;cm.dispose();return true;}
            var lines=labTasks[qchosen[0]];
            if(qchosen[1]==0){
                qstatus=5;
                cm.sendYesNo(qchosen[3]);
            }else if(Packages.server.quest.MapleQuest.getInstance(qchosen[0]).canComplete(cm.getPlayer(),cm.getNpc())){
                cm.sendYesNo(lines[1]);
            }else{
                qactive=false;
                cm.sendOk(lines[2]);
                cm.dispose();
            }
            return true;
        }
        if(qchosen[0]==3366 && qchosen[1]!=1){
            labPage=0;
            qstatus=4;
            cm.sendYesNo(labIntro[0]);
            return true;
        }
        if (qchosen[0] == 3363) {
            qstatus = 3;
            cm.sendSimple(researchIntro[0]);
            return true;
        }
        cm.sendYesNo(qchosen[3] || qchosen[2]); return true;
    }
    if((researchPages[qchosen[0]] || labTasks[qchosen[0]]) && !labPlace()){qactive=false;cm.dispose();return true;}
    if(qstatus==6){
        if(++researchPage<researchPages[qchosen[0]].length){
            showResearch();return true;
        }
        qstatus=1;
    }
    if(qstatus==5){
        qstatus=1;
        cm.sendNext(labTasks[qchosen[0]][0]);
        return true;
    }
    if(qstatus==4){
        if(cm.getNpc()!=2112014 || cm.getMapId()!=926130000){
            qactive=false;cm.dispose();return true;
        }
        if(++labPage<labIntro.length){
            cm.sendNext(labIntro[labPage]);return true;
        }
        qstatus=2;
        qactive=false;
        giveReagents(qchosen[1]==0);
        return true;
    }
    if (qstatus == 3) {
        if (selection != 0) { qactive=false; cm.dispose(); return true; }
        qstatus = 1;
        cm.sendNext(researchIntro[1]);
        return true;
    }
    if(qstatus==1) {
        qstatus=2;
        if(qchosen[1]==2){recover(qchosen);return true;}
        var q=Packages.server.quest.MapleQuest.getInstance(qchosen[0]);
        if(qchosen[1]==0) {
            if(q.canStart(cm.getPlayer(),cm.getNpc())) { cm.startClientNpcQuest(qchosen[0]); return true; }
        } else {
            if(q.canComplete(cm.getPlayer(),null)) { cm.completeClientNpcQuest(qchosen[0]); return true; }
            else cm.sendOk("任务条件尚未完成，请查看任务栏中的物品和狩猎要求。");
        }
        cm.dispose(); return true;
    }
    cm.dispose(); return true;
}
/* AUTO-QUEST-END */

// Recover only the native start item of an active delivery.
var lostRows=[[3364, 2, 4031775, "嗯……？你把法兰肯洛伊德的设计图弄丢了？怎么会这样……琦尼那个孩子该等得着急了。幸好我有好几份设计图，快把它交给琦尼吧。"]];
function lostReady(row){
    if(cm.getNpc()!=2112014 || cm.getMapId()!=926130000 || cm.getQuestStatus(row[0])!=1 || cm.haveItem(row[2]))return false;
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

var labPage=0,labIntro=["我想拜托你的事情是制作试剂。制作试剂需要精确的计算，但是那一部分我已经计算过了，你只要留意速度就行了。怎么样？你能帮我吗？", "你去左边，可以看到三个通向实验室的门。进入#b第一扇门#k，可以看到烧杯。在烧杯里倒入准备好的液体，就能制作出#b完成的试剂#k。但是把材料随便乱放进去是不行的。", "必须把我给你的试剂材料按#b红色、绿色、橙色、蓝色、紫色#k的顺序放进去。如果顺序错了的话就需要从头开始重新配制试剂，所以顺序一定忘记！顺序是红色、绿色、橙色、蓝色、紫色！", "只要注意顺序，配制试剂应该不是什么困难的事。那就拜托了！"];
function needsReagents(){
    if(!cm.isQuestActive(3366) || cm.haveItem(4031798))return false;
    var data=cm.getQuestRecord(3366).getCustomData();
    return data==null || String(data)=="";
}
function giveReagents(starting){
    var q=Packages.server.quest.MapleQuest.getInstance(3366),p=cm.getPlayer();
    if(starting ? !q.canStart(p,cm.getNpc()) : !needsReagents()){cm.dispose();return;}
    var missing=[];
    if(!cm.haveItem(4031798)){
        for(var id=4031780;id<=4031784;id++)if(!cm.haveItem(id))missing.push(id);
    }
    if(p.getInventory(Packages.client.inventory.MapleInventoryType.ETC).getNumFreeSlot()<missing.length){
        cm.sendOk("请在其他栏留出"+missing.length+"个空位。");cm.dispose();return;
    }
    if(starting)cm.startClientNpcQuest(3366);
    else cm.dispose();
    if(!needsReagents())return;
    for(var i=0;i<missing.length;i++){
        cm.gainItem(missing[i],1);
        if(!cm.haveItem(missing[i]))return;
    }
    cm.getQuestRecord(3366).setCustomData("reagents");
}

var labTasks={"3367": ["你去左边，可以看到三个通向实验室的门。其中#b中间#k的门是通往实验室2的门。请你把宽阔的书房里四处散落的文件统统搜集起来，然后交给我。只要帮我找到#b研究文件20个#k就行了。那就拜托你了。", "哦哦！书房里的研究文件全都找到了啊！真是谢谢你。书房里堆得乱七八糟的，一定挺不容易找的吧……辛苦了。", "嗯……你还没找到全部的#b研究文件#k啊？也是。#b20个#k全都找到可不太容易……请你快一点吧。"], "3368": ["那就请你进入实验室里的三个门里的最后一扇。里面的#r妨碍物螺母#k都是研究所不必要的东西，把它们清除掉就行了。那就拜托你了。", "啊……看来你把妨碍研究的家伙全都清除了啊。我就知道像你这么强壮的冒险家应该没有问题。真是谢谢你。", "你还没把#r障碍物螺母#k除掉啊……虽然慢慢清理没有问题，不过请你清理得干净一点。"]};
function labPlace(){return cm.getNpc()==2112014 && cm.getMapId()==926130000;}

var researchPage=0,researchPages={"3365": ["你问我为什么现在还呆在这种地下研究室里？这个嘛……虽然我把偷的东西都还了回去，也获得了协会会长们的原谅，但是我没有站出来的勇气。之前一直发疯似的想要制造出新的东西，现在我想在这里静静地从事研究，顺便整理一下过去的研究。", "可以确定的是，我不想再为了获得人们的认可而进行研究。而是要为自己，为了增长自己的知识而进行研究。这应该是我犹泰最需要的东西。", "但是这并不容易。现在我才知道，一个人独自研究是多么辛苦的事情。不知道以前是怎么乱七八糟地进行研究的……嗯……如果可以的话，你能帮帮我吗？啊……不要担心。我不是要做以前那种危险的研究。", "谢谢你……我要整理一下那些部分拜托你去做，你过一会儿再来找我吧。"], "3382": ["好久不见。对了，#m261000000#没出什么事吧？我一直呆在家里看书，完全不知道外面发生了什么……嗯……？干嘛突然问起我的研究啊？……！你手里拿着的难道是#t4001159#和#t4001160#吗……？", "啊……是你的话，能拥有这些珠子的话也并不奇怪。我是陷身于#m261000000#长久以来的反目，不被人所接受的人……多亏了你，我才可以重新开始新的研究。我再次向你表示感谢。", "虽然不足以表达我对你的感谢……不过我的研究应该会对你有所帮助。我对蒙特鸠和卡帕莱特全都进行过研究，应该可以#b将两派的精髓结合，创造新的力量#k……怎么样？你想试试看吗？", "那就请你再去搜集更多的#b#t4001159##k和#b#t4001160##k。要想把两种力量合起来的话，需要更多的珠子。如果能搜集到足够的珠子，我就能帮你做出想要的东西。"]};
function showResearch(){
    var id=qchosen[0],text=researchPages[id][researchPage];
    if(researchPage==(id==3365?2:0))cm.sendYesNo(text);
    else cm.sendNext(text);
}
