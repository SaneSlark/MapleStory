var status = 0;
var job;

function escortStart() {
    status = -1;
    escortAction(1, 0, 0);
}

function escortAction(mode, type, selection) {
    if (mode == -1) {
        cm.dispose();
    } else {
        if (mode == 0 && status == 1) {
            cm.sendOk("等您下定决心再次找我吧.");
            cm.dispose();
            return;
        }
        if (mode == 1)
            status++;
        else
            status--;
        if (status == 0) {
            if (cm.getQuestStatus(6192) == 1) {
                if (cm.getParty() != null) {
                    var ddz = cm.getEventManager("ProtectTylus");
                    if (ddz == null) {
                        cm.sendOk("未知的错误");
                    } else {
                        var prop = ddz.getProperty("state");
                        if (prop == null || prop.equals("0")) {
                            ddz.startInstance(cm.getParty(), cm.getMap());
                        } else {
                            cm.sendOk("已有其他玩家正在保护泰勒斯，请稍后再试。");
                        }
                    }
                } else {
                    cm.sendOk("请队长来找我谈话！");
                }
            } else if (cm.getQuestStatus(6192) == 2) {
                cm.sendOk("你保护了我。谢谢。我会教你的立场技巧.");
                if (cm.getJob() == 112) {
                    if (cm.getPlayer().getMasterLevel(1121002) <= 0) {
                        cm.teachSkill(1121002, 0, 10);
                    }
                } else if (cm.getJob() == 122) {
                    if (cm.getPlayer().getMasterLevel(1221002) <= 0) {
                        cm.teachSkill(1221002, 0, 10);
                    }
                } else if (cm.getJob() == 132) {
                    if (cm.getPlayer().getMasterLevel(1321002) <= 0) {
                        cm.teachSkill(1321002, 0, 10);
                    }
                }
            }
            if (cm.getJob() == 111 || cm.getJob() == 121 || cm.getJob() == 131 || cm.getJob() == 112 || cm.getJob() == 122 || cm.getJob() == 132 || cm.getJob() == 2111) {
                cm.sendOk("您属于战士职业群,但是您已经成功三转了,已经超越了教官的强度了!\r\n如果需要四转，请去神木村的祭司之林，找四转教官吧！");
                cm.dispose();
                return;
            }
            if (!(cm.getJob() == 110 || cm.getJob() == 120 || cm.getJob() == 130 || cm.getJob() == 2110)) {
                cm.sendOk("请找您的转职教官,您不属于战士职业群!");
                cm.dispose();
                return;
            } else if (cm.getPlayer().getLevel() < 70) {
                cm.sendOk("你的等级尚未满级");
                cm.dispose();
                return;
            }
            if (cm.haveItem(4031057, 1)) {
                cm.sendNext("恭喜你到达这里,最后我将给你一个考验!");
            } else if (!(cm.haveItem(4031057, 1))) {
                cm.warp(102000003);
                cm.sendOk("去找 #r战士转职官#k 他会帮助你的!");
                cm.dispose();
            } else if (cm.getPlayer().getRemainingSp() <= (cm.getLevel() - 70) * 3) {
                cm.sendNext("你的技能点数还没点完..");
            } else {
                cm.sendOk("你还不能转职...");
                cm.dispose();
            }
        } else if (status == 1) {
            if (cm.haveItem(4031058, 1)) {
                if (cm.getJob() == 110) {
                    cm.changeJob(111);
                    //cm.getPlayer().gainAp(5);
                    cm.gainItem(4031057, -1);
                    cm.gainItem(4031058, -1);
                    cm.sendOk("恭喜转职了!");
                    if (cm.getPlayer().getGender() == 0) {
                        cm.worldMessage("[转职快报]：恭喜帅哥." + cm.getChar().getName() + "  成功转职成为一名 勇士，让我们热烈的祝福他吧！！！");
                    } else {
                        cm.worldMessage("[转职快报]：恭喜美女." + cm.getChar().getName() + "  成功转职成为一名 勇士，让我们热烈的祝福她吧！！！");
                    }
                    cm.dispose();
                } else if (cm.getJob() == 120) {
                    cm.changeJob(121);
                    //cm.getPlayer().gainAp(5);
                    cm.gainItem(4031057, -1);
                    cm.gainItem(4031058, -1);
                    cm.sendOk("恭喜转职了!");
                    if (cm.getPlayer().getGender() == 0) {
                        cm.worldMessage("[转职快报]：恭喜帅哥." + cm.getChar().getName() + "  成功转职成为一名 骑士，让我们热烈的祝福他吧！！！");
                    } else {
                        cm.worldMessage("[转职快报]：恭喜美女." + cm.getChar().getName() + "  成功转职成为一名 骑士，让我们热烈的祝福她吧！！！");
                    }
                    cm.dispose();
                } else if (cm.getJob() == 130) {
                    cm.changeJob(131);
                    //cm.getPlayer().gainAp(5);
                    cm.gainItem(4031057, -1);
                    cm.gainItem(4031058, -1);
                    cm.sendOk("恭喜转职了!");
                    if (cm.getPlayer().getGender() == 0) {
                        cm.worldMessage("[转职快报]：恭喜帅哥." + cm.getChar().getName() + "  成功转职成为一名 龙骑士，让我们热烈的祝福他吧！！！");
                    } else {
                        cm.worldMessage("[转职快报]：恭喜美女." + cm.getChar().getName() + "  成功转职成为一名 龙骑士，让我们热烈的祝福她吧！！！");
                    }
                    cm.dispose();
                } else if (cm.getJob() == 2110) {
                    cm.changeJob(2111);
                    //cm.getPlayer().gainAp(5);

                    cm.gainItem(4031057, -1);
                    cm.gainItem(4031058, -1);
                    cm.sendOk("恭喜转职了!");
                    if (cm.getPlayer().getGender() == 0) {
                        cm.worldMessage("[转职快报]：恭喜帅哥." + cm.getChar().getName() + "  成功进行战神三转，让我们热烈的祝福他吧！！！");
                    } else {
                        cm.worldMessage("[转职快报]：恭喜美女." + cm.getChar().getName() + "  成功进行战神三转，让我们热烈的祝福她吧！！！");
                    }
                    cm.dispose();
                }
            } else if (cm.haveItem(4031057, 1))
                cm.sendAcceptDecline("你准备承担最终测试??");
            else
                cm.sendAcceptDecline("是的，我可以让你更加强大。虽然你必须证明不仅是你的实力，还包括你的知识。你准备好挑战了吗？");
        } else if (status == 2) {
            if (cm.haveItem(4031057, 1)) {
                cm.warp(211040401);
                cm.sendOk("去找神圣的石头测验吧!!.");
                cm.dispose();
            }
        }
    }
}

var escortMode=false;
function start(){escortMode=cm.getQuestStatus(6192)==1 || (cm.getQuestStatus(6192)==2 && (cm.getJob()==112||cm.getJob()==122||cm.getJob()==132));if(escortMode)escortStart();else cm.openNpc(cm.getNpc(),"thirdAdvancement");}
function action(mode,type,selection){if(escortMode)escortAction(mode,type,selection);else cm.dispose();}

// Ordinary native quests coexist with the original service; Check/Act own conditions and rewards.
var linkOriginalStart=start,linkOriginalAction=typeof action=="function"?action:null;
var linkData=[[6900, 0, "泰勒斯的介绍信"]],linkMaps=[211000001],linkChoices=[],linkPicked=null,linkStage=-1,linkOrigin=-1;
function linkPlace(){return linkMaps.indexOf(cm.getMapId())>=0&&cm.getMapId()==linkOrigin&&cm.getPlayer().getEventInstance()==null;}
start=function(){linkOrigin=cm.getMapId();linkChoices=[];linkStage=-1;if(!linkPlace()){linkOriginalStart();return;}var menu="";for(var i=0;i<linkData.length;i++){var d=linkData[i],q=Packages.server.quest.MapleQuest.getInstance(d[0]);if(q.hasStartScript()||q.hasEndScript())continue;if(d[1]==0?q.canStart(cm.getPlayer(),cm.getNpc()):cm.getQuestStatus(d[0])==1){menu+="\r\n#L"+linkChoices.length+"#"+(d[1]==0?"[接受] ":"[继续] ")+d[2]+"#l";linkChoices.push(d);}}if(linkChoices.length==0){linkOriginalStart();return;}linkStage=0;cm.sendSimple("有什么需要帮助的吗？"+menu+"\r\n#L"+linkChoices.length+"#其他服务与对话#l");};
action=function(mode,type,selection){if(linkStage<0){if(linkOriginalAction!=null)linkOriginalAction(mode,type,selection);else cm.dispose();return;}if(linkStage==2)return;if(mode!=1||!linkPlace()){linkStage=2;cm.dispose();return;}if(linkStage==0){if(selection==linkChoices.length){linkStage=-1;linkOriginalStart();return;}if(selection!=Math.floor(selection)||selection<0||selection>=linkChoices.length){linkStage=2;cm.dispose();return;}linkPicked=linkChoices[selection];linkStage=1;cm.sendYesNo("要"+(linkPicked[1]==0?"接受":"完成")+"任务【"+linkPicked[2]+"】吗？");return;}linkStage=2;var q=Packages.server.quest.MapleQuest.getInstance(linkPicked[0]);if(q.hasStartScript()||q.hasEndScript()){cm.dispose();return;}if(linkPicked[1]==0&&q.canStart(cm.getPlayer(),cm.getNpc())){cm.startClientNpcQuest(linkPicked[0]);return;}if(linkPicked[1]==1&&q.canComplete(cm.getPlayer(),cm.getNpc())){cm.completeClientNpcQuest(linkPicked[0]);return;}cm.sendOk("请先完成任务栏中的条件，物品和进度会保留。");cm.dispose();};
