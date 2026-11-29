/*
 *扎昆传送
 *Final by ZreHy冒险岛
*/
function start() {
    cm.sendSimple("达到 120 级即可进入扎昆祭台。\r\n#L3##b我要进去,欺负阿昆!#l");
}

function action(mode, type, selection) {
    if (mode != 1 || selection != 3) {
        cm.dispose();
        return;
    }
    if (cm.getLevel() < 120) {
        cm.sendOk("你等级也太低了吧!这里最少要120级才能进去!");
    } else {
        cm.warp(280030000, 0);
    }
    cm.dispose();
}
