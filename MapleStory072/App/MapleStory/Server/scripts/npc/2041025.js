// Existing 5,000,000-meso D-piece shop and exit destinations retained.
var closed=false;
function start(){if(cm.getMapId()!=220080001){closed=true;cm.dispose();return;}cm.sendSimple("#L1#购买#bD片#k（5,000,000金币）#l\r\n#L2#回到玩具城#l\r\n#L3#离开后重新挑战#l");}
function action(mode,type,selection){
    if(closed)return;closed=true;
    if(mode!=1 || cm.getMapId()!=220080001){cm.dispose();return;}
    if(selection==1){
        if(cm.getMeso()<5000000)cm.sendOk("需要5,000,000金币。");
        else if(!cm.canHold(4031179,1))cm.sendOk("请先在背包中留出位置。");
        else{
            var player=cm.getPlayer();
            var before=player.getItemQuantity(4031179,false);
            cm.gainItem(4031179,1);
            if(player.getItemQuantity(4031179,false)==before+1)cm.gainMeso(-5000000);
            else cm.sendOk("D片未发放成功，请稍后再试。");
        }
    }else if(selection==2 || selection==3){
        var arena=cm.getPlayer().getMap();
        var destination=selection==2?220000000:220080000;
        cm.warp(destination,0);
        if(cm.getMapId()==destination){
            // Match the arena lock used by normal and speed-run admission.
            var resetIfEmpty=new Packages.org.mozilla.javascript.Synchronizer(function(){
                if(arena.getCharactersSize()==0 && arena.getAllMonstersThreadsafe().size()==0)arena.resetReactors();
            },arena);
            resetIfEmpty();
        }
    }
    cm.dispose();
}
