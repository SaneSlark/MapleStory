var flowClosed=false,originMap=-1;
importPackage(Packages.server.maps);

var status = -1;


function start() {
    originMap=cm.getMapId();
    cm.sendSimple("#e< 公告 >#n\r\n凡是有勇气挑战武陵道场者，欢迎你前来武陵道场！-武公-\r\n\r\n#b#L0#挑战武陵道场！#l\r\n#L1#详细阅读公告#l");
}

function action(mode, type, selection) {
    if (flowClosed) return;
    if (cm.getMapId() == originMap && mode == 1) {
        if (status == -1 && selection == 0) {
            status = 0;
            cm.sendYesNo("手刚碰到公告，一股神秘的气息就包围了你。\r\n要前往武陵道场吗？");
            return;
        }
        if (status == -1 && selection == 1) {
            cm.sendOk("#e< 武陵道场挑战书 >#n\r\n我是武公。很久以前，我就在武陵山修炼仙术。如今我的内功已近极限。只有强者才有资格执掌道场，从今天起，武陵道场由我接管！\r\n\r\n想向我讨教几招，或是想挑战我的人，尽管来吧！你也可以叫上伙伴一起闯关。");
        } else if (status == 0) {
            flowClosed = true;
            cm.saveLocation("DOJO");
            cm.warp(925020000, 4);
        }
    }
    flowClosed = true;
    cm.dispose();
}
