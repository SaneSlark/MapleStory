// The expired 9875 entry remains closed. Reuse the existing return route.
function start() {
    if (cm.getMapId() == 709000605) {
        cm.openNpc(cm.getNpc(), "9310083");
        return;
    }
    if (cm.getMapId() == 209000000) cm.sendOk("圣诞跳跃活动已经结束了。");
    cm.dispose();
}
