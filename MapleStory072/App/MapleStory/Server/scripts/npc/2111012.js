// CMS072 quest 3311. Only the inscription on the wall confirms the clue.
function start() {
    try {
        if (cm.getNpc() != 2111012 || cm.getMapId() != 261000001 || cm.getQuestStatus(3311) != 1) return;
        cm.sendOk("散落的文件里反复提到了坠饰。再看看墙上有没有刻字。");
    } finally {
        cm.dispose();
    }
}
