function start() {
	var map = cm.getMapId();
	cm.dispose();
	// Shared florina2 fare and saved return location.
	if (map == 220000000) cm.openNpc(2040048, "2010005");
}
