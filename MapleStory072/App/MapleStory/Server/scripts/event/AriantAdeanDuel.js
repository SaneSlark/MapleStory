var setupLock = new java.util.concurrent.locks.ReentrantLock();

function init() {}

function setup(characterId) {
    setupLock.lock();
    try {
        var name = "AriantAdeanDuel_" + characterId;
        if (em.getInstance(name) != null) throw "Ariant duel already running";
        var instance = em.newInstance(name);
        try {
            var map = instance.createInstanceMap(926000000);
            // The client places one non-respawning clone in the arena.
            map.respawn(true);
            if (map.getMonsterById(9100013) == null) throw "Ariant duel clone is missing";
            return instance;
        } catch (error) {
            instance.dispose();
            throw error;
        }
    } finally {
        setupLock.unlock();
    }
}

function playerEntry(instance, player) {
    var map = instance.getMapInstance(0);
    player.changeMap(map, map.getPortal(0));
    if (player.getMap() != map) {
        instance.unregisterPlayer(player);
        instance.dispose();
    }
}

function changedMap(instance, player, mapId) {
    if (mapId == 926000000) return;
    instance.unregisterPlayer(player);
    if (instance.getPlayerCount() == 0) instance.dispose();
}

function playerDead(instance, player) {}
function playerRevive(instance, player) { return false; }
function playerDisconnected(instance, player) { return 0; }
function monsterValue(instance, monsterId) { return 0; }
function cancelSchedule() {
    var instances = new java.util.ArrayList(em.getInstances());
    for (var i = 0; i < instances.size(); i++) instances.get(i).disposeIfPlayerBelow(2, 260000200);
}
