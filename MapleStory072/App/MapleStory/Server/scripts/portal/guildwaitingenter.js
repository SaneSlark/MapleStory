function enter(pi) {
    var player = pi.getPlayer();
    if (player.getMapId() != 990000000) return false;

    var event = player.getEventInstance();
    if (event == null || String(event.getEventManager().getName()) != "GuildQuest"
            || String(event.getProperty("phase")) != "stages") {
        return false;
    }

    var destination = event.getMapInstance(990000100);
    var arrival = destination == null ? null : destination.getPortal("st00");
    if (arrival == null) return false;
    player.changeMapPortal(destination, arrival);
    return true;
}
