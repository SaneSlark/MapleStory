// GM-only diagnostics. Never change level, job or experience.
function start() {
    var player = cm.getPlayer();
    try {
        if (cm.getNpc() != 9900001 || cm.getMapId() != 180000000 || !player.isGM()) return;
        var need = player.getNeededExp();
    cm.sendOk("当前经验：" + player.getExp() + (need > 0 ? "\r\n升级还需：" + Math.max(0, need - player.getExp()) : ""));
    } finally { cm.dispose(); }
}
