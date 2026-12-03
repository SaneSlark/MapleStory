function start(){
    if(cm.getNpc()==9120003 && cm.getMapId()==801000000)cm.openNpc(9120003,"9120003");
    else cm.dispose();
}
function action(mode,type,selection){cm.dispose();}
