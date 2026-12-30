// CMS072 flower_in and viola_pink/blue/white share maps with the jump course.
// Quest, item, Check count, entry map, flower map, flower NPC.
var routes=[
    [2052,4031025,10,105040310,105040311,1063000],
    [2053,4031026,20,105040312,105040313,1063001],
    [2054,4031028,30,105040314,105040316,1063002]
];
var course=Packages.server.maps.SavedLocationType.ELLINIA_JUMP;
var town=105040300, route=null, entering=false, asked=false;
function missing(){
    return route[2]-cm.getPlayer().getItemQuantity(route[1],false);
}
function valid(){
    if(!route || cm.getQuestStatus(route[0])!=1)return false;
    if(entering)return cm.getNpc()==1061006 && cm.getMapId()==town;
    return cm.getNpc()==route[5] && cm.getMapId()==route[4] &&
        cm.getPlayer().getSavedLocation(course)==route[4];
}
function start(){
    entering=cm.getNpc()==1061006;
    for(var i=0;i<routes.length;i++){
        if(entering?cm.getQuestStatus(routes[i][0])==1:cm.getNpc()==routes[i][5]){
            route=routes[i];break;
        }
    }
    if(!valid()){
        if(entering && cm.getMapId()==town)cm.sendOk("石像没有回应。明珠港的约翰似乎知道这里的秘密。");
        cm.dispose();return;
    }
    if(entering && missing()<=0){
        cm.sendOk("花已经采够了，快回明珠港找约翰吧。");cm.dispose();return;
    }
    asked=true;
    if(entering)cm.sendYesNo("石像发出了微光。要进入树林采集#t"+route[1]+"#吗？");
    else if(missing()>0)cm.sendYesNo("采集"+missing()+"束#t"+route[1]+"#并返回林中之城吗？");
    else cm.sendYesNo("花已经采够了，要返回林中之城吗？");
}
function action(mode,type,selection){
    if(!asked || mode!=1 || !valid()){asked=false;cm.dispose();return;}
    asked=false;
    var player=cm.getPlayer(), count=missing();
    if(entering){
        if(count>0){
            cm.warp(route[3],0);
            if(cm.getMapId()==route[3])player.saveLocation(course,route[4]);
        }
    }else{
        if(count>0){
            if(!cm.canHold(route[1],count)){cm.sendOk("请在其他栏留出空间。");cm.dispose();return;}
            cm.gainItem(route[1],count);
            if(missing()>0){cm.sendOk("没能采够花，请检查背包后再试。");cm.dispose();return;}
        }
        cm.warp(town,0);
        if(cm.getMapId()==town)player.clearSavedLocation(course);
    }
    cm.dispose();
}
