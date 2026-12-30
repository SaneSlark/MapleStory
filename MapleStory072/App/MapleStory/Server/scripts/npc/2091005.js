/*
 Map : Mu Lung Training Center
 Npc : So Gong
 Desc : Training Center Start
 */

var status = -1;
var sel;
var mapid;

function start() {
    mapid = cm.getMapId();

    if (mapid == 925020001) {
        cm.sendSimple("你想挑战我师父武公？他可是武陵道场的主人，身手了得！ \r #b#L0#我要单人挑战#l \n\r #L1#我要组队进入#l  \n\r #L3#我要重置我的点数#l \n\r #L5#什么是武陵道场？#l");
    } else if (isRestingSpot(mapid)) {
        cm.sendSimple("你已经闯到这里了！要休息一下，还是继续往上闯？\r\n#b#L0#继续挑战#l\r\n#L1#离开道场#l#k");
    } else {
        cm.sendYesNo("确定要离开武陵道场吗？");
    }
}

var closed = false;
function finish() {
    closed = true;
    cm.dispose();
}
function action(mode, type, selection) {
    if (closed) return;
    if (mode != 1 || cm.getMapId() != mapid) { finish(); return; }
    if (status == -1 && mapid == 925020001 && selection != 0 && selection != 1 && selection != 3 && selection != 5) { finish(); return; }
    if (status == -1 && isRestingSpot(mapid) && selection != 0 && selection != 1) { finish(); return; }
    if (mapid == 925020001) {
        if (mode == 1) {
            status++;
        } else {
            finish();
            return;
        }
        if (status == 0) {
            sel = selection;

            if (sel == 5) {
                cm.sendOk("#b武陵道场#k是我师父武公设下的试炼。想见到师父，就得打败各层的守关怪物，一层层往上闯！\r\n\r\n#b单人挑战#k前要先退出队伍。想和伙伴一起闯关，就请#b队长#k来找我。\r\n\r\n到了#b休息区#k，可以找我继续挑战或离开。离开后再来挑战，需要从第一层开始。");
                finish();
            } else if (sel == 3) {
                cm.sendYesNo("确定要将道场点数和腰带兑换记录全部清零吗？");
            } else if (sel == 2) {
                cm.sendSimple("现在你的道场点数有 #b" + cm.getDojoPoints() + "#k. 我们的主人喜欢有才华的人，所以如果你有了足够的道场点数，你就可以根据你的道场点数依序换取腰带...\n\r #L0##i1132000:# #t1132000#(200)#l \n\r #L1##i1132001:# #t1132001#(1800)#l \n\r #L2##i1132002:# #t1132002#(4000)#l \n\r #L3##i1132003:# #t1132003#(9200)#l \n\r #L4##i1132004:# #t1132004#(17000)#l");
            } else if (sel == 1) {
                if (cm.getParty() != null) {
                    if (cm.isLeader()) {
                        cm.sendYesNo("确定要带领在场的队员一起挑战武陵道场吗？");
                    } else {
                        cm.sendOk("请找你的队长来找我说话。");
                        finish();
                    }
                } else {
                    cm.sendOk("你好像没有组队。");
                    finish();
                    return;
                }
            } else if (sel == 0) {
                if (cm.getParty() != null) {
                    cm.sendOk("请先退出队伍，再来单人挑战。");
                    finish();
                    return;
                }
                var record = cm.getQuestRecord(150000);
                var data = record.getCustomData();

                if (data != null) {
                    var target = get_restinFieldID(Number(data));
                    if (!target) {
                        cm.sendOk("暂时无法返回上次的休息区，进度已保留。");
                        finish();
                        return;
                    }
                    cm.warp(target, 0);
                    record.setCustomData(null);
                } else {
                    if (!cm.start_DojoAgent(true, false)) cm.sendOk("道场已满，请稍后再试。");
                }
                finish();
                // cm.sendYesNo("The last time you took the challenge yourself, you were able to reach Floor #18. I can take you straight to that floor, if you want. Are you interested?");
            }
        } else if (status == 1) {
            if (sel == 3) {
                cm.setDojoRecord(true,false,0);
                cm.sendOk("我已经帮您归零，好运。");
                finish();
            } else if (sel == 2) {
                var record = cm.getDojoRecord();
                var required = 0;

                switch (record) {
                    case 0:
                        required = 200;
                        break;
                    case 1:
                        required = 1800;
                        break;
                    case 2:
                        required = 4000;
                        break;
                    case 3:
                        required = 9200;
                        break;
                    case 4:
                        required = 17000;
                        break;
                }

                if (record == selection && cm.getDojoPoints() >= required) {
                    var item = 1132000 + record;
                    if (cm.canHold(item)) {
                        cm.gainItem(item, 1);
                        cm.setDojoRecord(false,false,0);
                        cm.sendOk("恭喜兑换成功！！");
                    } else {
                        cm.sendOk("请确认一下你的背包是否满了.");
                        finish();
                    }
               // } else if (record != selection) {
                  //  cm.sendOk("请依照顺序兑换腰带！谢谢");
                   // cm.dispose();
                } else {
                    cm.sendOk("你好像没有足够的道场点数可以换....");
                    finish();
                }
                finish();
            } else if (sel == 1) {
                if (cm.getParty() == null || !cm.isLeader()) cm.sendOk("请由队长重新申请挑战。");
                else if (!cm.start_DojoAgent(true, true)) cm.sendOk("道场已满，请稍后再试。");
                finish();
            }
        }
    } else if (isRestingSpot(mapid)) {
        if (mode == 1) {
            status++;
        } else {
            finish();
            return;
        }

        if (status == 0) {
            sel = selection;

            if (sel == 0) {
                cm.dojoAgent_NextMap(true, true);
                //cm.getQuestRecord(150000).setCustomData(null);
                finish();
            } else if (sel == 1) {
                cm.askAcceptDecline("你真的想要离开这里？");
            } else if (sel == 2) {
                if (cm.getParty() == null) {
                    var stage = get_stageId(cm.getMapId());

                    cm.getQuestRecord(150000).setCustomData(stage);
                    cm.sendOk("我刚刚保存你这次的纪录，下次当你返回我就直接送你到这里。");
                    finish();
                } else {
                    cm.sendOk("嘿，小家伙你不能保存..因为这是组队挑战！");
                    finish();
                }
            }
        } else if (status == 1) {
            if (sel == 1) {
                if (cm.isLeader()) {
                    cm.warpParty(925020002);
					//cm.gainMeso(-2000000);
                } else {
                    cm.warp(925020002);
					//cm.gainMeso(-2000000);
                }
            }
            finish();
        }
    } else {
        if (mode == 1) {
            if (cm.isLeader()) {
                cm.warpParty(925020002);
				//cm.gainMeso(-2000000);
            } else {
                cm.warp(925020002);
				//cm.gainMeso(-2000000);
            }
        }
        finish();
    }
}

function get_restinFieldID(id) {
    var idd = 0;
    switch (id) {
        case 1:
            idd = 925020600;
            break;
        case 2:
            idd = 925021200;
            break;
        case 3:
            idd = 925021800;
            break;
        case 4:
            idd = 925022400;
            break;
        case 5:
            idd = 925023000;
            break;
        case 6:
            idd = 925023600;
            break;
    }
    if (!idd) return 0;
    for (var i = 0; i < 15; i++) {
        var canenterr = true;
        for (var x = 1; x < 39; x++) {
            var map = cm.getMap(925020000 + 100 * x + i);
			//cm.gainMeso(-2000000);
            if (map.getCharactersSize() > 0) {
                canenterr = false;
                break;
            }
        }
        if (canenterr) {
            return idd + i;
        }
    }
    return 0;
}

function get_stageId(mapid) {
    if (mapid >= 925020600 && mapid <= 925020614) {
        return 1;
    } else if (mapid >= 925021200 && mapid <= 925021214) {
        return 2;
    } else if (mapid >= 925021800 && mapid <= 925021814) {
        return 3;
    } else if (mapid >= 925022400 && mapid <= 925022414) {
        return 4;
    } else if (mapid >= 925023000 && mapid <= 925023014) {
        return 5;
    } else if (mapid >= 925023600 && mapid <= 925023614) {
        return 6;
    }
    return 0;
}

function isRestingSpot(id) {
    return (get_stageId(id) > 0);
}
