// CMS072 quest 3311. Only the inscription on the wall confirms the clue.
function start() {
    try {
        if (cm.getNpc() != 2111014 || cm.getMapId() != 261000001 || cm.getQuestStatus(3311) != 1) return;
        cm.sendOk("桌上的文件里提到了坠饰。墙上好像还刻着字。");
    } finally {
        cm.dispose();
    }
}
