// CMS072 compatibility: use the existing live server rankings.
function start() {
    var id = cm.getNpc(), block = Math.floor((id - 9901000) / 100);
    var slot = id % 100;
    if (block < 0 || block > 3 || slot < (block == 0 ? 6 : 2) || slot > 19) {
        cm.dispose();
        return;
    }
    cm.openNpc(id, "9040004");
}
