// Private encounters entered only from auction Super Teleport.
var lock = new java.util.concurrent.locks.ReentrantLock();
var routes = {
    211042300: [280030000, 60, "zakum"],
    220080001: [220080001, 60, "papulatus"],
    240060200: [240060200, 75, "horntail"],
    270050000: [270050100, 60, "pinkBean"],
    702060000: [702060000, 10, "shaolin"],
    701010321: [701010323, 30, "centipede"],
    990000900: [990000900, 30, "ergoth"],
    924000100: [924000100, 20, "phoenix"],
    921100300: [921100300, 10, "tylus"],
    674030200: [674030200, 30, "mv"]
};

var fieldBosses = {"104000400": [2220000, 439, 185], "101030404": [3220000, 867, 1282], "110040000": [5220001, -355, 179], "250010304": [7220000, -210, 33], "200010300": [8220000, 665, 83], "250010503": [7220002, -303, 543], "222010310": [7220001, -169, -147], "107000300": [6220000, 710, 118], "100040105": [5220002, 1000, 278], "220050100": [5220003, -467, 1032], "221040301": [6220001, -4134, 416], "240040401": [8220003, -15, 2481], "260010201": [3220001, -215, 275], "261030000": [8220002, -1094, -405], "230020100": [4220000, -291, -20], "261020300": [7090000, 312, 157], "261020401": [8090000, -263, 155], "250020300": [5090001, 1208, 27], "211050000": [6090001, -233, -431], "261010003": [6090004, -861, 301], "222010300": [6090003, 1300, -400], "251010101": [6090002, -15, -449], "211041400": [6090000, 1672, 82], "211040101": [8220001, 485, 244]};

var mappedBosses = {"100000005": [[6130101, -649, 204]], "105070002": [[6300005, 458, 395]], "105090900": [[8130100, 113, 83]], "261020400": [[6090004, 273, 147]], "800010100": [[9400205, 450, 73]], "240020402": [[8180000, -7, 444]], "240020101": [[8180001, 0, 432]], "220060400": [[8160000, -917, -39]], "220070400": [[8170000, -1135, -51]], "230040420": [[8510000, 568, 133], [8520000, -459, 133]], "270010500": [[8220004, 280, -938]], "270020500": [[8220005, 66, -921]], "270030500": [[8220006, -20, -584]], "103000804": [[9300003, 162, -451]], "221020701": [[4130103, 148, 1464]], "920010800": [[9300039, -830, 563]], "925100500": [[9300119]]};

var alternateBossArenas = {"105090310": [200090000, 8150000, 150, -200], "221030100": [221030601, 5120100, -2350, 763], "222010102": [222010401, 7130400, 1286, 148], "800020200": [222010401, 7130401, 993, 148], "222010002": [222010401, 7130402, -340, 100]};

function init() {}

function spawn(instance, map, id, point) {
    var monster = em.getMonster(id);
    if (monster == null) throw "Missing native monster " + id;
    instance.registerMonster(monster);
    map.spawnMonsterOnGroundBelow(monster, point);
    if (map.getMonsterById(id) == null) throw "Native monster did not spawn " + id;
}

function altarPoint(map, id) {
    var reactor = map.getReactorById(id);
    if (reactor == null) throw "Missing native reactor " + id;
    return reactor.getPosition();
}

function prepare(instance, map, kind, selectedMap) {
    if (kind == "shaolin" || kind == "centipede" || kind == "tylus") {
        map.respawn(true);
        var expected = kind == "shaolin" ? 9600025 : kind == "centipede" ? 9600009 : 9300094;
        if (map.getMonsterById(expected) == null) throw "Missing native map spawn " + expected;
        if (kind != "tylus") map.setSpawns(false);
        return;
    }

    map.setSpawns(false);
    map.killAllMonsters(false);
    var Point = Packages.java.awt.Point;
    if (kind == "zakum") {
        map.spawnZakum(-10, -215);
        if (map.getMonsterById(8800000) == null) throw "Native Zakum did not spawn";
    } else if (kind == "papulatus") {
        spawn(instance, map, 8500000, new Point(-410, -400));
    } else if (kind == "horntail") {
        spawn(instance, map, 8810026, new Point(71, 260));
    } else if (kind == "pinkBean") {
        spawn(instance, map, 8820008, altarPoint(map, 2709000));
    } else if (kind == "ergoth") {
        spawn(instance, map, 9300028, altarPoint(map, 9201002));
        spawn(instance, map, 9300031, new Point(130, 90));
        spawn(instance, map, 9300032, new Point(540, 90));
        spawn(instance, map, 9300029, new Point(130, 150));
        spawn(instance, map, 9300030, new Point(540, 150));
    } else if (kind == "mv") {
        spawn(instance, map, 9400748, altarPoint(map, 6741001));
    } else if (kind == "field") {
        var data = fieldBosses[map.getId()];
        spawn(instance, map, data[0], new Point(data[1], data[2]));
    } else if (kind == "alternate") {
        var boss=alternateBossArenas[selectedMap];
        spawn(instance, map, boss[1], new Point(boss[2], boss[3]));
    } else if (kind == "mapped") {
        var entries=mappedBosses[map.getId()];
        for (var i=0; i<entries.length; i++) {
            var entry=entries[i];
            var point=entry.length==1 ? map.getPortal(0).getPosition() : new Point(entry[1],entry[2]);
            spawn(instance,map,entry[0],point);
        }
    } else if (kind == "phoenix") {
        spawn(instance, map, 9300089, altarPoint(map, 2401001));
    }
}

function enterFromAuction(player, selectedMap) {
    if (!player.isAlive() || player.getMap()==null || player.getEventInstance()!=null) return "blocked";
    var route = routes[selectedMap];
    if (!route && alternateBossArenas[selectedMap]) route = [alternateBossArenas[selectedMap][0], 30, "alternate"];
    if (!route && mappedBosses[selectedMap]) route = [selectedMap, 30, "mapped"];
    if (!route && fieldBosses[selectedMap]) route = [selectedMap, 20, "field"];
    if (!route) {
        var field = em.getMapFactory().getMap(selectedMap);
        return field != null && field.getPortal(0)!=null ? "field" : "blocked";
    }

    lock.lock();
    try {
        if (player.getEventInstance()!=null) return "blocked";
        var name = "auction_" + player.getId();
        if (em.getInstance(name)!=null) return "blocked";
        var origin = player.getMapId();
        if (origin == route[0]) origin = 100000000;
        var instance = em.newInstance(name);
        try {
            var arena = instance.createInstanceMap(route[0]);
            if (arena==null || arena.getPortal(0)==null) throw "Missing arena entry";
            arena.setAuctionBossArena();
            arena.setFirstUserEnter("");
            arena.setUserEnter("");
            arena.setReturnMapId(origin);
            arena.setForcedReturnMap(origin);
            instance.setProperty("origin", String(origin));
            prepare(instance, arena, route[2], selectedMap);
            instance.startEventTimer(route[1]*60000);
            instance.registerPlayer(player);
            if (player.getMap()!=arena) {
                instance.dispose();
                return "blocked";
            }
            return "entered";
        } catch (error) {
            if (player.getEventInstance()==instance) exitArena(instance, player);
            if (em.getInstance(name)==instance && player.getEventInstance()!=instance) instance.dispose();
            throw error;
        }
    } finally {
        lock.unlock();
    }
}

function playerEntry(instance, player) {
    var arena = instance.getMapInstance(0);
    player.changeMapPortal(arena, arena.getPortal(0));
}

function changedMap(instance, player, destination) {
    var arena = instance.getMapInstance(0);
    if (arena!=null && destination==arena.getId()) return;
    instance.unregisterPlayer(player);
    instance.dispose();
}

function exitArena(instance, player) {
    if (player.getEventInstance()!=instance) return false;
    var target = em.getMapFactory().getMap(Number(instance.getProperty("origin")));
    if (target==null || target.getPortal(0)==null) target=em.getMapFactory().getMap(100000000);
    if (target==null || target.getPortal(0)==null) return false;
    player.changeMapPortal(target, target.getPortal(0));
    return player.getMap()==target;
}

function scheduledTimeout(instance) {
    var players = instance.getPlayers();
    if (players.isEmpty()) {
        instance.dispose();
    } else if (!exitArena(instance, players.get(0))) {
        instance.schedule("scheduledTimeout", 5000);
    }
}
function cancelSchedule() {
    var instances = new java.util.ArrayList(em.getInstances());
    for (var i=0; i<instances.size(); i++) scheduledTimeout(instances.get(i));
}
function playerDisconnected(instance, player) { return 0; }
function playerDead(instance, player) {}
function playerRevive(instance, player) { return false; }
function monsterValue(instance, id) { return 0; }
function allMonstersDead(instance) {}
