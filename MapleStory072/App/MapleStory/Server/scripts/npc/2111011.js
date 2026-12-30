// CMS072 quest 3311. Only the inscription on the wall confirms the clue.
function start() {
    try {
        if (cm.getNpc() != 2111011 || cm.getMapId() != 261000001 || cm.getQuestStatus(3311) != 1) return;
        var info = String(cm.getInfoQuest(3311));
        if (info == "" || info == "4") cm.updateInfoQuest(3311, "5");
        cm.sendOk("墙上刻着两个字：#b坠饰#k。把这个线索告诉#p2111000#吧。");
    } finally {
        cm.dispose();
    }
}
