var offers = {2:[2022035,1], 4:[2020031,1], 6:[2022035,10], 8:[2020031,10]};
var origin = -1, open = false;

function finish(message) {
    if (message) cm.sendOk(message);
    cm.dispose();
}

function start() {
    origin = cm.getMapId();
    var menu = "  #e#r可乐获得方式: 在吃货系统用#v4001126##v4000313#兑换\r\n\r\n#k当前点券: #r" + cm.getPlayer().getCSPoints(1) + "#k\r\n\r\n#d";
    menu +="#L2##b#v2022035#兑换点券 #fUI/Basic/BtHide3/mouseOver/0# #b比例 - (#r1 = 3000#b)#l\r\n\r\n";
    menu +="#L6##b#v2022035#兑换点券 #fUI/Basic/BtHide3/mouseOver/0# #b比例 - (#r10 = 30000#b)#l\r\n\r\n";
    menu +="#L4##b#v2020031#兑换点券 #fUI/Basic/BtHide3/mouseOver/0# #b比例 - (#r1 = 3000#b)#l\r\n\r\n";
    menu +="#L8##b#v2020031#兑换点券 #fUI/Basic/BtHide3/mouseOver/0# #b比例 - (#r10 = 30000#b)#l\r\n\r\n";
    open = true;
    cm.sendSimple(menu);
}

function action(mode, type, selection) {
    if (!open) return;
    open = false;
    if (mode != 1 || cm.getMapId() != origin || !offers.hasOwnProperty(selection)) {
        finish();
        return;
    }
    var player = cm.getPlayer(), level = player.getGMLevel();
    if (level >= 1 && level <= 5) {
        finish("GM不能参与兑换。");
        return;
    }
    var offer = offers[selection], item = offer[0], count = offer[1], points = count * 3000;
    var before = player.getItemQuantity(item, false);
    if (before < count) {
        finish("材料不足，无法兑换点券。");
        return;
    }
    if (player.getCSPoints(1) > 2147483647 - points) {
        finish("兑换后点券将超过上限，未扣除材料。");
        return;
    }
    cm.gainItem(item, -count);
    if (player.getItemQuantity(item, false) != before - count) {
        finish("材料扣除异常，兑换未完成。");
        return;
    }
    player.modifyCSPoints(1, points, true);
    finish("兑换成功！");
}
