var status = -1;
//var items = Array(5062000, 5062001, 5062002, 5750000, 5750001, 5050000, 2049100, 2022179, 2340000, 4020009, 2040804, 2040029, 2040532, 2040516, 2040513, 2040501, 2040025, 2040321, 2040301, 2043401, 2045301, 2045201, 2040317, 2040817, 5610000, 5610001, 3011000, 5640000, 1122121, 2531000, 2530000, 5030000, 5030001, 5030006, 5534000, 5220084, 5220092, 5510000, 1812008);
//var itemsa = Array(2550, 20000, 30000, 5000, 4100, 2550, 4100, 5000, 50000, 2000, 5000, 6000, 7500, 7500, 8000, 8000, 9000, 9000, 9000, 9000, 9000, 9000, 9000, 9000, 6000, 9000, 4500, 80000, 150000, 100000, 35000, 3400, 11800, 19800, 20000, 20000, 40000, 1000, 7000);
//var itemse = Array(-1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 14, -1, 30, -1, -1, 1, 7, 14, -1, -1, -1, -1);
var items = [
/*Cubes*/ [[5062000, 2500, -1], [5062001, 10000, -1], [5062002, 12500, -1], [5062003, 30000, -1], [5062005, 40000, -1]/*, [5062500, 75000, -1]/*/],
/*Scrolls*/ [[2049100, 5100, -1], [2040804, 9000, -1], [2040301, 9000, -1], [2046223, 7000, -1], [2046224, 7000, -1], [2046225, 7000, -1], [2046226, 7000, -1], [2046314, 7000, -1], [2046315, 7000, -1], [2046316, 7000, -1], [2046317, 7000, -1], [2040817, 9000, -1]],
/*Scrolling Tools*/ [/*[2340000, 50000, -1], */[5610000, 10000, -1], [5610001, 12000, -1], [5640000, 80000, -1], [2531000, 100000, -1], [2530000, 35000, -1], [5534000, 20000, -1]],
/*Game Enhancing*/ [[5050000, 2050, -1], [5510000, 1000, -1], [5521000, 10000, -1], [5062200, 5000, -1], [5062201, 10000, -1], [5133000, 1000, -1], [5520001, 8000, -1]],
/*Hired Merchants*/ [[5030000, 3400, 1], [5030001, 11800, 7], [5030006, 19800, 7], [5470000, 50000, -1]],
/*ETC*/ [[4020009, 2000, -1], [3011000, 4500, 14], [1122121, 300000, 14], [5155000, 10000, -1]/*, [5062400, 10000, -1]*/, [5700000, 10000, -1]/*, [1342069, 20000, 90]*/, [1112909, 70000, -1], [2022032, 100, -1], [5450005, 5000, -1], [5040004, 100000, -1]],
/*Mastery Books*/ [[2290448, 40000, -1], [2290449, 40000, -1], [2290450, 40000, -1], [2290451, 40000, -1], [2290452, 40000, -1], [2290453, 40000, -1], [2290454, 40000, -1], [2290455, 40000, -1], [2290456, 40000, -1], [2290457, 40000, -1], [2290458, 40000, -1], [2290459, 40000, -1], [2290460, 40000, -1], [2290461, 40000, -1], [2290462, 40000, -1], [2290463, 40000, -1], [2290464, 40000, -1], [2290465, 40000, -1], [2290466, 40000, -1], [2290467, 40000, -1], [2290468, 40000, -1], [2290571, 40000, -1]/*, [2290602, 40000, -1]*/, [2290714, 40000, -1], [2290715, 40000, -1], [2290721, 40000, -1]]
];
var origin, group, product, maximum, closed = false;

function finish(message) {
    closed = true;
    if (message) cm.sendOk(message);
    cm.dispose();
}

function available(id) {
    var ii = Packages.server.MapleItemInformationProvider.getInstance();
    return ii.itemExists(id) && ii.itemExistsInClient(id);
}

function start() {
    if (closed || status != -1) return;
    origin = cm.getMapId();
    status = 0;
    cm.sendSimple("当前点券：#r" + cm.getPlayer().getCSPoints(1) + "#k。请选择商品分类。#b\r\n#L0#魔方#l\r\n#L1#卷轴#l\r\n#L2#卷轴辅助道具#l\r\n#L3#功能道具#l\r\n#L4#雇佣商人#l\r\n#L5#其他#l\r\n#L6#技能册#l");
}

function action(mode, type, selection) {
    if (closed) return;
    if (mode != 1 || origin != cm.getMapId() || selection != Math.floor(selection) || selection < 0) return finish();
    if (status == 0) {
        if (selection >= items.length) return finish();
        group = items[selection];
        var menu = "";
        for (var i = 0; i < group.length; i++) {
            var row = group[i];
            if (!available(row[0])) continue;
            menu += "\r\n#L" + i + "##v" + row[0] + "##t" + row[0] + "# (" + row[1] / 2 + " 点券)" +
                (row[2] > 0 ? " 有效期 " + row[2] + " 天" : "") + "#l";
        }
        if (!menu) return finish("该分类暂无可购买的商品。");
        status = 1;
        return cm.sendSimple("请选择商品。#b" + menu);
    }
    var p = cm.getPlayer();
    if (status == 1) {
        if (selection >= group.length) return finish();
        product = group[selection];
        if (!available(product[0])) return finish();
        maximum = Math.min(product[0] < 2000000 ? 1 : 32767, Math.floor(p.getCSPoints(1) / (product[1] / 2)));
        if (maximum < 1) return finish("点券不足。");
        status = 2;
        return cm.sendGetNumber("#t" + product[0] + "# 每件 " + product[1] / 2 + " 点券，请输入购买数量。", 1, 1, maximum);
    }
    if (status != 2 || selection < 1 || selection > maximum) return finish();
    closed = true;
    var id = product[0], total = product[1] / 2 * selection;
    var level = (id == 2340000 || id == 5610000 || id == 5610001 || id == 5062001 || id == 5640000) ? 70 : (id == 2022179 ? 50 : 0);
    if (p.getLevel() < level) return finish("需要达到 " + level + " 级才能购买。");
    if (p.getCSPoints(1) < total) return finish("点券不足。");
    if (!cm.canHold(id, selection)) return finish("背包空间不足。");
    var before = p.getItemQuantity(id, false);
    if (product[2] > 0) cm.gainItemPeriod(id, selection, product[2]);
    else cm.gainItem(id, selection);
    if (p.getItemQuantity(id, false) != before + selection) return finish("商品未完整发放，未扣点券。");
    p.modifyCSPoints(1, -total, true);
    finish("已获得 " + selection + " 件 #t" + id + "#，花费 " + total + " 点券。");
}
