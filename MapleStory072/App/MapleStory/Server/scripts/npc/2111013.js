// CMS072 quest 3311. Only the inscription on the wall confirms the clue.
function start() {
    try {
        if (cm.getNpc() != 2111013 || cm.getMapId() != 261000001 || cm.getQuestStatus(3311) != 1) return;
        cm.sendOk("镜框里没发现线索。再检查一下房间的墙壁吧。");
    } finally {
        cm.dispose();
    }
}
