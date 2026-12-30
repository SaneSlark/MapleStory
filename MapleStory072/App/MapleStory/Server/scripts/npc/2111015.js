// 2022198 specEx 125/7 lasts 300 seconds. Track the trial without instant poison damage.
function trialActive(api) {
    if (api.getQuestStatus(3314) != 1) return false;
    var match = /^trial3314:([0-9]+)$/.exec(String(api.getQuestRecord(3314).getCustomData()));
    if (!match) return false;
    var elapsed = new Date().getTime() - Number(match[1]);
    return elapsed >= 0 && elapsed < 300000;
}
var asked = false;
function ready() {
    return cm.getNpc() == 2111015 && cm.getMapId() == 261020200 && cm.getQuestStatus(3314) == 1;
}
function start() {
    if (!ready()) { cm.dispose(); return; }
    if (trialActive(cm)) {
        cm.sendOk("药效还在，快回去找#p2111009#吧！");
        cm.dispose();
        return;
    }
    asked = true;
    cm.sendYesNo("桌上放着#t2022198#。要服下它吗？请在五分钟内回去找#p2111009#。");
}
function action(mode, type, selection) {
    if (!asked) return;
    asked = false;
    try {
        if (mode != 1 || !ready() || trialActive(cm)) return;
        cm.getQuestRecord(3314).setCustomData("trial3314:" + new Date().getTime());
        cm.sendOk("你服下了药丸。请在五分钟内回去找#p2111009#。");
    } finally { cm.dispose(); }
}
