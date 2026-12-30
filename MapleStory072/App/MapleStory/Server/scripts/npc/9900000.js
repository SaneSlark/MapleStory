// GM-only diagnostics. Never change level, job or experience.
function start() {
    var player = cm.getPlayer();
    try {
        if (cm.getNpc() != 9900000 || cm.getMapId() != 180000000 || !player.isGM()) return;
        cm.sendOk("当前等级：" + player.getLevel() + "\r\n职业编号：" + player.getJob());
    } finally { cm.dispose(); }
}
