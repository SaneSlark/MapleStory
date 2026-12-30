// CMS072 compatibility. Do not start a match or issue supplies here.
var origin = -1;
function start() {
    var id = cm.getMapId();
    if (id == 980010101 || id == 980010201 || id == 980010301) {
        cm.sendOk("当前得分：" + cm.getPlayer().getAriantScore() +
            "\r\n#t2270002# × " + cm.itemQuantity(2270002) +
            "\r\n#t2100067# × " + cm.itemQuantity(2100067) +
            "\r\n削弱怪物后使用速成石吸收它的力量。小心炸弹，爆炸会让你失去宝石。");
    } else if ((id == 980010100 || id == 980010200 || id == 980010300) &&
               cm.getPlayer().getEventInstance() == null) {
        origin = id;
        cm.sendYesNo("要退出这间等候室，返回竞技场大厅吗？");
        return;
    }
    cm.dispose();
}
function action(mode, type, selection) {
    if (origin < 0) return;
    var go = mode == 1 && cm.getMapId() == origin && cm.getPlayer().getEventInstance() == null;
    origin = -1;
    try { if (go) cm.warp(980010000, 0); } finally { cm.dispose(); }
}
