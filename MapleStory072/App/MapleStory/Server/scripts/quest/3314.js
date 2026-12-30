/* ============================================================
   自动生成任务脚本 - 重新生成会被覆盖, 定制请修改生成器
   任务: 3314 生命炼金，及失踪的炼金术士
   开始NPC: 2111009  结束NPC: 2111009
   ============================================================ */
// 2022198 specEx 125/7 lasts 300 seconds. Track the trial without instant poison damage.
function trialActive(api) {
    if (api.getQuestStatus(3314) != 1) return false;
    var match = /^trial3314:([0-9]+)$/.exec(String(api.getQuestRecord(3314).getCustomData()));
    if (!match) return false;
    var elapsed = new Date().getTime() - Number(match[1]);
    return elapsed >= 0 && elapsed < 300000;
}
var asked = false, closed = false;
function end(mode, type, selection) {
    if (closed) return;
    if (mode != 1 || qm.getNpc() != 2111009 || qm.getMapId() != 261020000) {
        closed = true;
        qm.dispose();
        return;
    }
    if (!trialActive(qm)) {
        closed = true;
        qm.sendOk("请先到#m261020200#的桌上服药，五分钟内回来找我。");
        qm.dispose();
        return;
    }
    if (!asked) {
        asked = true;
        qm.sendNext("你服下药了？快让我看看药效。");
        return;
    }
    closed = true;
    try { qm.completeQuest(3314); } finally { qm.dispose(); }
}
