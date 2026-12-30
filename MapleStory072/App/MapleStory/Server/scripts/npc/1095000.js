var asked=false;
function start(){
    if(cm.getMapId()!=925010000){cm.dispose();return;}
    asked=true;
    cm.sendYesNo("Òª·µ»Ø#m120000104#Âð£¿");
}
function action(mode,type,selection){
    var leave=asked && mode==1 && cm.getMapId()==925010000;
    asked=false;
    if(leave)cm.warp(120000104,0);
    cm.dispose();
}
