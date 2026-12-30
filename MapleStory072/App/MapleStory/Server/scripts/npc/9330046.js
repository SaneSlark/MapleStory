// Both fishing attendants use the same client script. Keep this NPC identity.
function start(){
    var map=cm.getMapId();
    if(cm.getNpc()!=9330046 || map<741000200 || map>741000208){cm.dispose();return;}
    cm.openNpc(9330046,"9330045");
}
