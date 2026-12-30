/* Author: aaroncsn (MapleSea Like)
	NPC Name: 		Shulinch
	Map(s): 		Nautilus: PRactice Grounds(120000104)
	Description: 		Quest 6410
*/

var asked=false;
function start(){
    if(cm.getMapId()!=120000104){cm.dispose();return;}
    if(cm.getQuestStatus(6410)!=1){
        cm.sendOk("我正在等人一起去武陵营救红粉天书。");cm.dispose();return;
    }
    asked=true;
    cm.sendYesNo("准备好去营救红粉天书了吗？我送你到武陵南面。");
}
function action(mode,type,selection){
    var enter=asked && mode==1 && cm.getMapId()==120000104 && cm.getQuestStatus(6410)==1;
    asked=false;
    if(enter)cm.warp(925010000,0);
    cm.dispose();
}
