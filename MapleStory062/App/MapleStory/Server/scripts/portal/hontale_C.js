/* Portal for the LightBulb Map...

**hontale_c.js
@author Jvlaple
*/
importPackage(net.sf.odinms.server.maps);
importPackage(net.sf.odinms.net.channel);
importPackage(net.sf.odinms.tools);

function enter(pi) {

	var eim = pi.getPlayer().getEventInstance();
	if (eim == null) {
		pi.sendMessage("请先参加洞穴组队任务。");
		return false;
	}
	if (pi.getParty() == null || !pi.isLeader()) {
		pi.playerMessage(6, "你不是队长,只有队长才可以决定进入时间.");
		return false;
	}
	var theWay = eim.getProperty("theWay");
	if (theWay == null) {
		pi.playerMessage("敲打灯泡来决定你的命运吧！");
		return false;
	}
	var target = eim.getMapInstance(String(theWay) == "light" ? 240050300 : 240050310);
	var portal = target.getPortal("sp");
	var party = eim.getPlayers();
	for (var i = 0; i < party.size(); i++) {
		party.get(i).changeMap(target, portal);
	}
	return true;
}
