function act() {
    var player = rm.getPlayer(), instance = player.getEventInstance();
    if (instance == null) return;
    var manager = instance.getEventManager(), name = String(manager.getName());
    if ((name == "Romeo" && player.getMapId() == 926100100)
            || (name == "Juliet" && player.getMapId() == 926110100)) {
        manager.getIv().invokeFunction("syncBeakerDoor", instance, player);
    }
}
