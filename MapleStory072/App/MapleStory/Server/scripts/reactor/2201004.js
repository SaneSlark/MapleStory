// The CMS072 Papulatus altar belongs to the public clock tower arena.
function spawnPapulatus(){
    var map=rm.getMap();
    var player=rm.getPlayer();
    if(map.getId()!=220080001 || player.getMap()!=map || player.getEventInstance()!=null)return;

    var mobs=map.getAllMonstersThreadsafe().iterator();
    while(mobs.hasNext()){
        var id=mobs.next().getId();
        if(id>=8500000 && id<=8500002)return;
    }

    rm.spawnMonster(8500000, -410, -400);
    if(map.getMonsterById(8500000)==null)return;
    rm.mapMessage(5, "´ÎÔªÁÑ·ìÒÑ±»Ê±¿ÕÁÑ·ìµÄËéÆ¬ÌîÂú¡£");
    rm.changeMusic("Bgm09/TimeAttack");
    rm.getMap(220080000).setReactorState();
}
function act(){
    var guarded=new Packages.org.mozilla.javascript.Synchronizer(spawnPapulatus,rm.getMap());
    guarded();
}
