
var mooncakeConfirmation = false;

function start(){
 if (cm.haveItem(5253000) && cm.getPlayer().getKeyValue("MooncakeHat5253000") == null) {
  mooncakeConfirmation = true;
  cm.sendYesNo("\u7528 #i5253000# \u5151\u6362 #i1002813#\u6708\u997c\u5e3d\uff087\u5929\uff09\uff1f\u6bcf\u4e2a\u89d2\u8272\u53ea\u80fd\u5151\u6362\u4e00\u6b21\u3002");
  return;
 }
 var seasonal=[[8596, 9310060, 9310060, "\u5151\u6362\u6c38\u4e45\u6743\u5723\u8bde\u9e7f\u89d2"], [9952, 9310060, 9310060, "\u5de8\u5927\u96ea\u4eba\u7684\u88ad\u51fb"]];
 for(var i=0;i<seasonal.length;i++){
  var q=seasonal[i],quest=Packages.server.quest.MapleQuest.getInstance(q[0]);
  if(Packages.server.quest.ChristmasEvent072.enabled(q[0])&&((q[1]==cm.getNpc()&&quest.canStart(cm.getPlayer(),cm.getNpc()))||(q[2]==cm.getNpc()&&quest.canComplete(cm.getPlayer(),cm.getNpc())))){cm.openNpc(cm.getNpc(),"christmas_quests");return;}
 }
 cm.dispose();
}

function action(mode, type, selection) {
 if (mode != 1 || !mooncakeConfirmation) {
  mooncakeConfirmation = false;
  cm.dispose();
  return;
 }
 mooncakeConfirmation = false;
 var player = cm.getPlayer();
 var client = cm.getClient();
 var lock = client.getLock();
 lock.lock();
 try {
  if (player.getKeyValue("MooncakeHat5253000") != null) {
   cm.sendOk("\u6bcf\u4e2a\u89d2\u8272\u53ea\u80fd\u5151\u6362\u4e00\u6b21\u3002");
  } else if (!cm.canHold(1002813, 1)) {
   cm.sendOk("\u8bf7\u5148\u817e\u51fa\u4e00\u683c\u88c5\u5907\u680f\u3002");
  } else {
   var cash = Packages.client.inventory.MapleInventoryType.CASH;
   var coupon = player.getInventory(cash).findById(5253000);
   if (coupon == null || coupon.getQuantity() < 1 ||
       (coupon.getExpiration() > 0 && coupon.getExpiration() <= java.lang.System.currentTimeMillis())) {
    cm.sendOk("\u4f60\u6ca1\u6709\u6709\u6548\u7684\u5151\u6362\u5238\u3002");
   } else {
    var inventory = Packages.server.MapleInventoryManipulator;
    var refund = coupon.copy();
    refund.setQuantity(1);
    if (inventory.removeFromSlot(client, cash, coupon.getPosition(), 1, false, false)) {
     if (inventory.addById(client, 1002813, 1, "", null, 7, false, "Starling mooncake hat")) {
      player.setKeyValue("MooncakeHat5253000", "1");
      cm.sendOk("\u5151\u6362\u6210\u529f\uff0c\u6708\u997c\u5e3d\u6709\u6548\u671f\u4e3a7\u5929\u3002");
     } else {
      inventory.addFromDrop(client, refund, false);
      cm.sendOk("\u5151\u6362\u5931\u8d25\uff0c\u5151\u6362\u5238\u5df2\u9000\u56de\u3002");
     }
    }
   }
  }
 } finally {
  lock.unlock();
  cm.dispose();
 }
}
