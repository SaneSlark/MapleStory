// CMS072 Check/Act 3360: show the per-character code after native acceptance.
var phase=0;
function start(mode,type,selection){
    if(phase==2)return;
    if(mode!=1 || qm.getNpc()!=2111006 || qm.getMapId()!=261020401 ||
       !Packages.server.quest.MapleQuest.getInstance(3360).canStart(qm.getPlayer(),2111006)){
        phase=2;qm.dispose();return;
    }
    if(phase==0){phase=1;qm.sendYesNo("要记下秘密通道的主密码吗？");return;}
    phase=2;qm.startQuestInScript(3360);
    if(qm.getQuestStatus(3360)==1)qm.sendOk("秘密通道的主密码是 #b"+qm.getQuestRecord(3360).getCustomData()+"#k，请记下来。");
    qm.dispose();
}
