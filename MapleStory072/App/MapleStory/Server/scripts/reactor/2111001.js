// CMS072 native Altar of Zakum. The reactor consumes the Eye of Fire.
function summonZakum(){
    var map=rm.getMap(), player=rm.getPlayer();
    if(map.getId()!=280030000 || player.getMap()!=map)return;

    var encounter=player.getEventInstance();
    if(encounter==null || String(encounter.getEventManager().getName())!="ZakumBattle"
        || String(encounter.getProperty("bossSummoned"))=="true")return;

    var mobs=map.getAllMonstersThreadsafe().iterator();
    while(mobs.hasNext()){
        var id=mobs.next().getId();
        if(id>=8800000 && id<=8800010)return;
    }

    map.spawnZakum(-10, -215);
    if(map.getMonsterById(8800000)==null)return;
    encounter.setProperty("bossSummoned","true");
    encounter.setProperty("canEnter","false");
    rm.changeMusic("Bgm06/FinalFight");
    rm.mapMessage("»ğÑæµÄÑÛµÄÁ¦Á¿ÕÙ»½³öÁËÔúÀ¥¡£");
    if(!player.isGM())map.startSpeedRun();
}

function act(){
    var guarded=new Packages.org.mozilla.javascript.Synchronizer(summonZakum,rm.getMap());
    guarded();
}
