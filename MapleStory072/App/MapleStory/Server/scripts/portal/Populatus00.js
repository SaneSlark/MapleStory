function enter(pi) {
    var keyQuest=pi.getQuestStatus(6361);
    if (pi.getJob()==512 && ((keyQuest==1 && pi.haveItem(4031870,1)) ||
        (keyQuest==2 && pi.getQuestStatus(6363)!=2))) {
	pi.warp(922020300, 0);
	return true;
    }
    if (!pi.haveItem(4031172)) {
	return false;
    }
    if (pi.getPlayerCount(220080001) <= 0) { // Papu Map
	var papuMap = pi.getMap(220080001);

	papuMap.resetFully();

	pi.playPortalSE();
	pi.warp(220080001, "st00");
	return true;
    } else {
	if (pi.getMap(220080001).getSpeedRunStart() == 0 && (pi.getMonsterCount(220080001) <= 0 || pi.getMap(220080001).isDisconnected(pi.getPlayer().getId()))) {
	    pi.playPortalSE();
	    pi.warp(220080001, "st00");
	    return true;
	} else {
	    pi.playerMessage(5, "与帕普拉图斯的战斗已经开始，现在无法进入。");
	    return false;
	}
    }

/*    var canEnter = false;

    if (pi.haveItem(4031172)) { // Ludibrium Medal
	var currenttime = new Date().getTime();
	var record = pi.getQuestRecord(7200);
	var diff = currenttime - record.getCompletionTime();
	
	// After 1 day
	if (diff >= 86400000) { // 24 hours
	    record.setCompletionTime(currenttime);
	    record.setCustomData("1");
	    canEnter = true;
	} else {
	    var recordData = record.getCustomData();
	    if (recordData == null || recordData.equals("")) {
		record.setCompletionTime(currenttime);
		record.setCustomData("1");
		canEnter = true;
	    } else if (recordData.equals("1")) {
		record.setCustomData("2");
		canEnter = true;
	    }
	}
    } else {
	return false;
    }
    if (!canEnter) {
	pi.playerMessage(5, "You may only enter the Origin of Clocktower twice per day.");
	return false;
    }*/
}
var papuEnter=enter;
enter=function(pi){if(pi.getMapId()!=220080000||!pi.getPlayer().isAlive()||pi.getPlayer().getEventInstance()!=null)return false;var guarded=new Packages.org.mozilla.javascript.Synchronizer(papuEnter,pi.getMap(220080001));return guarded(pi);};
