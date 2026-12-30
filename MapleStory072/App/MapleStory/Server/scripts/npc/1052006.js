var ticketClosed=false;


var status = 0;
var zones = 0;
var tickets = Array(4031036, 4031037, 4031038);
var names = Array("工地 B1", "工地 B2", "工地 B3");
var cost = Array(1000, 1000, 1000);
var selectedItem = -1;

function start() {
    qfresh = true;
	status = -1;
	action(1, 0, 0);
}

function qOrigAction(mode, type, selection) {
    if(ticketClosed)return;
    if(mode!=1){ticketClosed=true;cm.dispose();return;}
	if (mode == -1) {
		cm.dispose();
	} else {
		if (status >= 2 && mode == 0) {
			cm.sendOk("好的，下次再见。");
			cm.dispose();
			return;
		}
		if (mode == 1)
			status++;
		else
			status--;
		if (status == 0) {
			cm.sendNext("你好，我是售票员！");
			if (cm.getQuestStatus(2057)!=0) {
			zones = 3;
			}
			else if (cm.getQuestStatus(2056)!=0) {
			zones = 2;
			}
			else if (cm.getQuestStatus(2055)!=0) {
			zones = 1;
			}
			else {
			zones = 0;
			}
		} else if (status == 1) {
			if (zones == 0) {
			cm.dispose();
			} else {
			var selStr = "想要买哪张票?#b";
			for (var i = 0; i < zones; i++) {
				selStr += "\r\n#L" + i + "#" + names[i] + " (" + cost[i] + " 金币)#l";
			}
			cm.sendSimple(selStr);
			}
		} else if (status == 2) {
            ticketClosed=true;
            var currentZones=cm.getQuestStatus(2057)!=0?3:cm.getQuestStatus(2056)!=0?2:cm.getQuestStatus(2055)!=0?1:0;
            if(selection!=Math.floor(selection)||selection<0||selection>=zones||selection>=currentZones){cm.dispose();return;}
			if (cm.getMeso() < cost[selection]) {
				cm.sendOk("您没有足够的钱.");
				cm.dispose();
			} else {
			if(!cm.canHold(tickets[selection],1)){cm.sendOk("请先为车票留出背包空间。");cm.dispose();return;}
            selectedItem = selection;
			var before=cm.getPlayer().getItemQuantity(tickets[selectedItem],false);
            cm.gainItem(tickets[selectedItem],1);
            if(cm.getPlayer().getItemQuantity(tickets[selectedItem],false)==before+1)cm.gainMeso(-cost[selectedItem]);
            else cm.sendOk("车票发放失败，未扣金币。");
			cm.dispose();
			}
		} 
	}
}	
function action(mode, type, selection) {
    if(ticketClosed)return;
    if(cm.getNpc()!=1052006 || cm.getMapId()!=103000100){ticketClosed=true;cm.dispose();return;}
    if (qQuestAction(mode, type, selection)) return;
    qOrigAction(mode, type, selection);
}

/* AUTO-QUEST-BEGIN */
/* CMS client Quest.wz Check/QuestInfo/Say; server validates requirements and applies Act rewards. */
var qstatus=-1, qactive=false, qfresh=false, qchosen=null, qchoices=[];
var qdata=[[2219,0,"冬青的情报",""],[2219,1,"冬青的情报","#p1052006#唠唠叨叨地说了一堆关于#o9300003#的奇怪的话。他说#o9300003#不是一开始就那么大的，它们是因为#b成长的魔法药#k而变大了的#o210100#……"]];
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
        if(qchoices.length==0) return false;
        if(typeof qOrigAction=="function") menu+="\r\n#L"+qchoices.length+"#其他服务与对话#l";
        qactive=true; qstatus=0; cm.sendSimple(menu); return true;
    }
    if(mode!=1) { ticketClosed=true; qactive=false; qfresh=false; cm.dispose(); return true; }
    if(qstatus==0) {
        if(selection==qchoices.length && typeof qOrigAction=="function") {qactive=false;return false;}
        if(selection<0 || selection>=qchoices.length) { cm.dispose(); return true; }
        qchosen=qchoices[selection]; qstatus=1;
        cm.sendYesNo(qchosen[3] || qchosen[2]); return true;
    }
    if(qstatus==1) {
        qstatus=2;ticketClosed=true;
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
