// CMS072 Say/3339: connect the pipes and give the phrase.
// Compatibility: perform the connection in one conversation.
var stage = 0;
function valid() {
    return cm.getNpc() == 2111017 && cm.getMapId() == 261000001 &&
        (cm.getQuestStatus(3339) == 1 || cm.getQuestStatus(3339) == 2);
}
function start() {
    if (!valid()) { cm.dispose(); return; }
    stage = 1;
    cm.sendYesNo("要把三根管子接起来，打开地下书库的入口吗？");
}
function action(mode, type, selection) {
    if (stage == 0) return;
    if (mode == 1 && stage == 1 && valid()) {
        stage = 2;
        cm.sendGetText("管子已经接好了。请输入琵丽雅告诉你的暗号。");
        return;
    }
    stage = 0;
    try {
        if (mode != 1 || type != 2 || !valid()) return;
        if (String(cm.getText()).replace(/^\s+|\s+$/g, "") != "琵丽雅是我的爱") {
            cm.sendOk("暗号不对，入口没有打开。");
            return;
        }
        var map = cm.getPlayer().getMap();
        var portal = map.getPortal("sec00");
        if (portal != null) cm.getPlayer().changeMap(map, portal);
    } finally {
        cm.dispose();
    }
}
