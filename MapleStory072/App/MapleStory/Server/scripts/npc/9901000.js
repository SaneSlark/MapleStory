importPackage(java.util);
importPackage(java.lang);
var status = -1;
var sr = null;
var origin = -1;

function start() {
    origin=cm.getMapId();
	action(1, 0, 0);
}

function action(mode, type, selection) {
	if (mode != 1 || cm.getMapId()!=origin) {
		cm.dispose();
		return;
	}
	status++;
	if (status == 0) {
		cm.sendSimple("你好，请选择：#b\r\n#L0#挑战帕普拉图斯竞速（立即开始计时）#l\r\n#L1#查看帕普拉图斯竞速记录#l#k");
	} else if (status == 1) {
		if (selection == 0) {
			if (cm.getClient().getChannel() != 1 && cm.getClient().getChannel() != 2) {
				cm.sendOk("只能在频道1和2挑战这个首领。");
			} else if (!cm.haveItem(4031172)) {
				cm.sendOk("你需要玩具城奖牌。");
			} else if (cm.getPlayer().isGM()) {
				cm.sendOk("管理员不能参加竞速挑战。");
			} else {
                enterSpeedRun();
            }
			cm.dispose();
		} else if (selection == 1) {
			sr = cm.getSpeedRun("Papulatus");
			if (sr.getLeft().equals("")) {
				cm.sendOk("暂无速通记录。");
				cm.dispose();
			} else {
				cm.sendSimple(sr.getLeft());
			}
        } else {
            cm.dispose();
        }
	} else if (status == 2 && sr != null && selection > 0 && cm.getSR(sr, selection)) {
		status = -1;	
	}
}

function enterSpeedRun() {
    var player=cm.getPlayer(), map=cm.getMap(220080001);
    if (!player.isAlive() || player.getEventInstance()!=null || map==null || map.getPortal("st00")==null) {
        cm.sendOk("当前无法进入竞速地图。");
        return;
    }

    // The regular entrance Populatus00 locks the same arena object.
    var admit=new Packages.org.mozilla.javascript.Synchronizer(function(){
        if (map.getCharactersSize()!=0) {
            cm.sendOk("地图内已有其他玩家。");
            return;
        }
        map.resetFully();
        cm.warp(220080001,"st00");
        if (cm.getMapId()==220080001) {
            map.startSpeedRun(player.getName());
            cm.playerMessage(5,"竞速挑战开始！");
        }
    },map);
    admit();
}
