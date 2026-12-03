function act() {
    if (rm.getMapId()==240040611 && rm.getQuestStatus(3706)==1 && !rm.getMap().containsNPC(2081008)) {
        rm.spawnNpc(2081008);
    }
}
