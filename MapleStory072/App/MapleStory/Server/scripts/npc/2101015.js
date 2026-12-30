// APQScore is cleared on transfer. Only display the actual inventory here.
function start() {
    if (cm.getMapId() == 980010010)
        cm.sendOk("你现在随身带着 " + cm.itemQuantity(4031868) + " 颗#t4031868#。");
    cm.dispose();
}
