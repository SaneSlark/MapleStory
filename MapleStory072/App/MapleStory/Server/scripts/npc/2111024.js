// CMS072 secretNPC. Authentication records progress; report to 2111006.
var origin=-1,waiting=false,closed=false;
function finish(){closed=true;cm.dispose();}
function valid(){
    return cm.getNpc()==2111024 && cm.getMapId()==origin && (origin==261010000 || origin==261020200);
}
function start(){
    if(closed || waiting)return;
    origin=cm.getMapId();
    if(!valid()){finish();return;}
    var state=cm.getQuestStatus(3360);
    if(state==2 || (state==1 && String(cm.getInfoQuest(3360))=="1")){
        closed=true;
        cm.warp(261030000,origin==261010000?"sp_jenu":"sp_alca");
        cm.dispose();return;
    }
    if(state!=1){finish();return;}
    var code=cm.getQuestRecord(3360).getCustomData();
    if(!code || String(code)=="0"){cm.sendOk("请先向疯老头查询秘密通道的密码。");finish();return;}
    waiting=true;cm.sendGetText("请输入密码。");
}
function action(mode,type,selection){
    if(closed)return;
    closed=true;
    if(!waiting || mode!=1 || !valid() || cm.getQuestStatus(3360)!=1){cm.dispose();return;}
    var code=cm.getQuestRecord(3360).getCustomData();
    if(code && String(code)!="0" && String(code)==String(cm.getText())){
        cm.updateInfoQuest(3360,"1");
        cm.sendOk("安全装置已解除。现在可以使用秘密通道了，请回去告诉疯老头。");
    }else cm.sendOk("密码错误。");
    cm.dispose();
}
