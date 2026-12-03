function enter(pi) {
    if (pi.getMapId()!=240040611 || pi.getQuestStatus(3706)!=1) return false;

    var map=pi.getMap(), quest=pi.getQuestRecord(3706);
    var hatched=String(quest.getCustomData())=="eggHatched";
    if (!hatched && !pi.haveItem(4001094,1)) {
        pi.playerMessage(5,"需要九灵龙的蛋才能继续任务。");
        return false;
    }

    var egg=map.getReactorByName("dragonBaby"), nest=map.getReactorByName("dragonBaby2");
    if (!map.containsNPC(2081008)) {
        if (egg==null || nest==null) return false;
        egg.hitReactor(pi.getClient());
        nest.hitReactor(pi.getClient());
        // Both original reactors are type 999 and may not invoke a script.
        if (!map.containsNPC(2081008)) map.spawnNpc(2081008,nest.getPosition());
        if (!map.containsNPC(2081008)) return false;
    }
    if (!hatched) {
        pi.gainItem(4001094,-1);
        quest.setCustomData("eggHatched");
        pi.playerMessage(5,"安放在巢中的九灵龙的蛋发出了神秘的光芒。");
    }
    return true;
}
