// Native reactor seed, guarded per MV encounter.
function act(){
    var map=rm.getMap();
    if(map.getId()!=674030200 || rm.getPlayer().getMap()!=map)return;
    var eim=rm.getPlayer().getEventInstance();
    if(eim==null||String(eim.getEventManager().getName())!="MV")return;
    if(String(eim.getProperty("bossSummoned"))=="true"||String(eim.getProperty("bossCleared"))=="true")return;
    if(rm.getMap().getMonsterById(9400748)!=null)return;
    var mob=Packages.server.life.MapleLifeFactory.getMonster(9400748);
    if(mob==null)return;
    eim.registerMonster(mob);
    map.spawnMonsterOnGroundBelow(mob,rm.getReactor().getPosition());
    if(map.getMonsterById(9400748)!=null)eim.setProperty("bossSummoned","true");
}

// Serialize first summons across player-local script engines.
var nativeBossAct=act;
act=function(){var guarded=new Packages.org.mozilla.javascript.Synchronizer(nativeBossAct,rm.getMap());return guarded();};
