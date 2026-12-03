function start() {
    var quest = 3367;
    var item = 4031797;
    var position = cm.getClickedNpcPosition();
    if (cm.getNpc() != 2112016 || cm.getMapId() != 926130102 || !cm.isQuestActive(quest) || position == null) {
        cm.dispose();
        return;
    }

    var player = cm.getPlayer();
    var quantity = player.getItemQuantity(item, false);
    var record = cm.getQuestRecord(quest);
    var data = record.getCustomData();
    var collected = data == null ? "" : String(data);
    var key = "[" + position.x + "," + position.y + "]";
    if (quantity >= 20) {
        cm.sendOk("研究文件已经收集齐了，回去交给犹泰吧。");
    } else if (collected.indexOf(key) != -1) {
        cm.sendOk("这里的研究文件已经找过了。");
    } else if (!cm.canHold(item, 1)) {
        cm.sendOk("请先在其他栏腾出空间。");
    } else {
        cm.gainItem(item, 1);
        if (player.getItemQuantity(item, false) == quantity + 1) {
            record.setCustomData(collected + key);
            cm.sendOk("找到了一份研究文件。");
        }
    }
    cm.dispose();
}
