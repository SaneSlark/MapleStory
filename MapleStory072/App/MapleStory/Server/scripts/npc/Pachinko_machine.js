// CMS072 Map.wz and Npc.wz bind these machines to the beans room.
function start() {
    var npc = cm.getNpc();
    if (cm.getMapId() == 809030000 && npc >= 9100200 && npc <= 9100205 &&
        cm.getPlayer().getEventInstance() == null) {
        cm.openBeans();
    }
    cm.dispose();
}
