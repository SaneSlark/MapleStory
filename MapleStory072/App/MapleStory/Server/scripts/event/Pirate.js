var eventName="Pirate",quest=1204,minPlayers=3,exitMap=925100700,materials=[4001117,4001120,4001121,4001122,4001123],ids=[925100000, 925100100, 925100200, 925100201, 925100202, 925100300, 925100301, 925100302, 925100400, 925100500, 925100600];

var pqLock=new java.util.concurrent.locks.ReentrantLock();
function init(){em.setProperty("state","0");em.setProperty("leader","true");}
function clearMaterials(p){for(var n=0;n<materials.length;n++){var id=materials[n],count=p.getItemQuantity(id,false);if(count>0)Packages.server.MapleInventoryManipulator.removeById(p.getClient(),Packages.constants.GameConstants.getInventoryType(id),id,count,false,false);}}
function playerEntry(e,p){clearMaterials(p);var m=e.getMapInstance(ids[0]);p.changeMap(m,m.getPortal(0));recordStart(e,p);}
function own(e,p){return p!=null&&p.getEventInstance()==e&&e.getProperty("phase")!="ending"&&ids.indexOf(p.getMapId())>=0&&p.getMap()==e.getMapInstance(p.getMapId());}
function warpAll(e,id){var m=e.getMapInstance(id),ps=e.getPlayers();for(var n=0;n<ps.size();n++)ps.get(n).changeMap(m,m.getPortal(0));}
function complete(e,id){if(e.getProperty("phase")=="complete"||e.getProperty("phase")=="ending")return;e.setProperty("phase","complete");var ps=e.getPlayers();for(var n=0;n<ps.size();n++){clearMaterials(ps.get(n));recordFinish(e,ps.get(n));}if(id>0)warpAll(e,id);}
function end(e){pqLock.lock();try{if(e.getProperty("phase")=="ending")return;e.setProperty("phase","ending");var ps=e.getPlayers();for(var n=0;n<ps.size();n++)clearMaterials(ps.get(n));if(e.disposeIfPlayerBelow(100,exitMap))init();}finally{pqLock.unlock();}}
function changedMap(e,p,id){if(e.getProperty("phase")=="ending"||ids.indexOf(id)>=0)return;clearMaterials(p);var leader=e.isLeader(p);e.unregisterPlayer(p);if((e.getProperty("phase")!="complete"&&(leader||e.getPlayerCount()<minPlayers))||e.getPlayerCount()==0)end(e);}
function playerDisconnected(e,p){clearMaterials(p);var leader=e.isLeader(p);e.unregisterPlayer(p);if((e.getProperty("phase")!="complete"&&(leader||e.getPlayerCount()<minPlayers))||e.getPlayerCount()==0)end(e);return 0;}
function playerExit(e,p){var m=em.getChannelServer().getMapFactory().getMap(exitMap);p.changeMap(m,m.getPortal(0));}
function playerRevive(e,p){playerExit(e,p);return false;}
// A cleared party can split up before everyone has claimed their reward.
// The existing timeout and last-player exit still release the instance.
function leftParty(e,p){disbandParty(e);}
function disbandParty(e){
    pqLock.lock();
    try{
        if(e.getProperty("phase")!="complete" || e.getPlayerCount()==0)end(e);
    }finally{pqLock.unlock();}
}
function scheduledTimeout(e){end(e);}
function playerDead(e,p){}
function monsterKilled(e,p,points){}
function allMonstersDead(e){}
function cancelSchedule(){var a=new java.util.ArrayList(em.getInstances());for(var n=0;n<a.size();n++)end(a.get(n));}
function make(level,partyid){if(em.getProperty("state")!="0")return null;em.setProperty("state","1");var e=em.newInstance(eventName+partyid);e.setProperty("phase","stages");try{for(var n=0;n<ids.length;n++){var m=e.setInstanceMap(ids[n]);m.resetFully();m.setSpawns(false);}return e;}catch(error){end(e);throw error;}}
function spawn(e,id,mobid,pos){var mob=em.getMonster(mobid);e.registerMonster(mob);e.getMapInstance(id).spawnMonsterOnGroundBelow(mob,pos);return mob;}

function setup(level,partyid){pqLock.lock();try{var e=make(level,partyid);if(e==null)return null;e.setProperty("stage","0");e.setProperty("medals","0");for(var k=0;k<2;k++){var id=k==0?925100200:925100300;for(var n=0;n<5;n++)for(var j=0;j<4;j++)spawn(e,id,j%2==0?9300124:9300125,new java.awt.Point(j%2==0?430:1600,j<2?75:238));}e.getMapInstance(925100100).setSpawns(true);e.getMapInstance(925100400).setSpawns(true);e.startEventTimer(240000);return e;}finally{pqLock.unlock();}}
function bossStage(e){
    return e.getProperty("phase")=="stages" && e.getProperty("stage")=="5" &&
        e.getProperty("bossSpawned")=="1";
}
function monsterValue(e,id){
    if((id>=9300105 && id<=9300107 || id==9300119) && bossStage(e))
        e.setProperty("bossDefeated","true");
    return 0;
}
// Both callers hold pqLock. A kill callback can precede removal from the map.
function finishBoss(e){
    if(!bossStage(e) || e.getProperty("bossDefeated")!="true" ||
       e.getMapInstance(925100500).getAllMonstersThreadsafe().size()!=0)return false;
    complete(e,925100600);
    return true;
}
function medals(e,cm){pqLock.lock();try{if(!own(e,cm.getPlayer())||cm.getMapId()!=925100100||cm.getNpc()!=2094002||e.getProperty("phase")!="stages"||e.getProperty("stage")!="1"||!e.isLeader(cm.getPlayer()))return;var step=parseInt(e.getProperty("medals"));if(step>=3){cm.sendOk("三种勋章已收齐，请前往下一关。");return;}var id=4001120+step;if(!cm.haveItem(id,20)){cm.sendOk("请集中收集20个#t"+id+"#，由队长交给我。");return;}
    var before=cm.getPlayer().getItemQuantity(id,false);
    cm.gainItem(id,-20);
    if(cm.getPlayer().getItemQuantity(id,false)!=before-20){
        cm.sendOk("勋章交付未成功，请检查背包后再试。");return;
    }
    step++;e.setProperty("medals",""+step);if(step<3){var map=e.getMapInstance(925100100);map.resetAllSpawnPoint(9300114+step,0);map.killAllMonsters(false);map.setSpawns(true);map.respawn(true);}else e.getMapInstance(925100100).setSpawns(false);cm.sendOk(step==3?"勋章收齐了！请继续前进。":"请继续收集下一种勋章。");}finally{pqLock.unlock();}}
function next(e,p){pqLock.lock();try{if(!own(e,p)||!e.isLeader(p)||e.getProperty("phase")!="stages")return false;var stage=parseInt(e.getProperty("stage")),route=[925100000,925100100,925100200,925100300,925100400,925100500];if(p.getMapId()!=route[stage])return false;var map=p.getMap();if(stage==1){if(e.getProperty("medals")!="3")return false;}else if(stage==4){for(var n=1;n<=4;n++)if(map.getReactorByName("sMob"+n).getState()<1)return false;map.setSpawns(false);if(map.getAllMonstersThreadsafe().size()!=0)return false;}else if(map.getAllMonstersThreadsafe().size()!=0)return false;if(stage==5)return finishBoss(e);stage++;e.setProperty("stage",""+stage);if(stage==5&&e.getProperty("bossSpawned")!="1"){e.setProperty("bossSpawned","1");spawn(e,925100500,9300119,e.getMapInstance(925100500).getPortal(0).getPosition());}e.restartEventTimer((stage==5?8:6)*60000);warpAll(e,route[stage]);return true;}finally{pqLock.unlock();}}
function clearPQ(e){
    pqLock.lock();
    try{finishBoss(e);}finally{pqLock.unlock();}
}

// CMS072 has no PQuest.img/rank table. Preserve existing raw info and only
// supply entry/completion counters when the generic party-quest API is disabled.
function pqField(p,key,value){
 if(Packages.server.quest.MapleQuest.getInstance(quest).isPartyQuest()){if(value==null)return p.getOneInfo(quest,key);p.updateOneInfo(quest,key,""+value);return value;}
 var raw=String(p.getInfoQuest(quest)||""),pairs=raw.length==0?[]:raw.split(";"),found=-1;
 for(var i=0;i<pairs.length;i++)if(pairs[i].split("=")[0]==key){found=i;break;}
 if(value==null)return found<0?null:pairs[found].substring(key.length+1);
 if(found<0)pairs.push(key+"="+value);else pairs[found]=key+"="+value;
 p.updateInfoQuest(quest,pairs.join(";"));return value;
}
function recordStart(e,p){
    if(quest<=0)return;
    // Older characters can have quest info without a matching quest status.
    var saved=String(p.getInfoQuest(quest)||"");
    if(saved && p.startPartyQuest(quest)){
        var defaults=String(p.getInfoQuest(quest)).split(";");
        for(var i=0;i<defaults.length;i++){
            var field=defaults[i],eq=field.indexOf("=");
            if(eq>0 && (";"+saved).indexOf(";"+field.substring(0,eq+1))<0)
                saved+=(saved.slice(-1)==";"?"":";")+field;
        }
        p.updateInfoQuest(quest,saved);
    }
    p.tryPartyQuest(quest);
    if(Packages.server.quest.MapleQuest.getInstance(quest).isPartyQuest())return;e.setProperty("startedAt"+p.getId(),""+java.lang.System.currentTimeMillis());pqField(p,"try",(parseInt(pqField(p,"try",null)||"0")||0)+1);}
function recordFinish(e,p){if(quest<=0||e.getProperty("recorded"+p.getId())=="1")return;e.setProperty("recorded"+p.getId(),"1");p.endPartyQuest(quest);if(Packages.server.quest.MapleQuest.getInstance(quest).isPartyQuest())return;var count=(parseInt(pqField(p,"cmp",null)||"0")||0)+1;pqField(p,"cmp",count);var tries=parseInt(pqField(p,"try",null)||"0")||count;pqField(p,"CR",Math.ceil(count*100/Math.max(1,tries)));var started=parseInt(e.getProperty("startedAt"+p.getId())||"0");if(started>0){var seconds=Math.floor((java.lang.System.currentTimeMillis()-started)/1000),bestMin=pqField(p,"min",null),bestSec=pqField(p,"sec",null);if(bestMin==null||seconds<(parseInt(bestMin)||0)*60+(parseInt(bestSec)||0)){pqField(p,"min",Math.floor(seconds/60));pqField(p,"sec",seconds%60);}}}

function hat(e,cm){pqLock.lock();try{var p=cm.getPlayer();if(!own(e,p)||p.getMapId()!=925100600||e.getProperty("phase")!="complete")return;var count=parseInt(pqField(p,"cmp",null)||"0"),owned=parseInt(pqField(p,"have0",null)||"0");if(count<30||owned>0||cm.haveItem(1002571)){cm.sendOk("完成30次可领取首次海盗帽，已经领取的角色不能重复领取。");return;}if(!cm.canHold(1002571,1)){cm.sendOk("请在装备栏留出一个空位。");return;}cm.gainItem(1002571,1);
    if(p.getItemQuantity(1002571,false)>0)pqField(p,"have0","1");
    else cm.sendOk("帽子发放失败，领取资格已保留，请稍后再试。");
}finally{pqLock.unlock();}}

// QuestInfo/1204: have0 through have3 track the four cap tiers.
function upgradeHat(e,cm,tier,slot,confirmedCap){
    pqLock.lock();
    try{
        var p=cm.getPlayer();
        if(!own(e,p)||p.getMapId()!=925100600||cm.getNpc()!=2094001||e.getProperty("phase")!="complete")return;
        if(tier<1||tier>3||tier!=Math.floor(tier))return;
        var id=1002571+tier,required=[30,80,200,350][tier];
        if(!(Number(pqField(p,"cmp",null))>=required)){
            cm.sendOk("通关"+required+"次后才能升级这顶帽子。");return;
        }
        var key="have"+tier,previous=pqField(p,key,null);
        if(Number(previous)!=0||cm.haveItem(id,1,true,true)){
            cm.sendOk("这一级的海盗帽已经领取过了。");return;
        }
        var equip=Packages.client.inventory.MapleInventoryType.EQUIP;
        if(!confirmedCap||!(slot>0))return;
        var bag=p.getInventory(equip),old=bag.getItem(slot);
        if(!confirmedCap.containsKey(old)||old.getItemId()!=id-1){
            cm.sendOk("原来的海盗帽已移动或更换，请重新确认。");return;
        }
        if(old==null||Packages.client.inventory.ItemFlag.LOCK.check(old.getFlag())){
            cm.sendOk("请把未锁定的#t"+(id-1)+"#放在装备栏。");return;
        }
        if(!cm.canHold(id,1)){cm.sendOk("请在装备栏留出一个空位。");return;}
        cm.gainItem(id,1);
        if(p.getItemQuantity(id,false)!=1){cm.sendOk("升级未成功，旧帽已保留。");return;}
        if(!confirmedCap.containsKey(bag.getItem(slot)) ||
           Packages.client.inventory.ItemFlag.LOCK.check(old.getFlag()) ||
           !Packages.server.MapleInventoryManipulator.removeFromSlot(p.getClient(),equip,slot,1,true)){
            // Adding a cap also sets haveN through MapleCharacter.havePartyQuest.
            // Restore eligibility only after the replacement is gone.
            var replacement=bag.findById(id);
            if(replacement!=null)
                Packages.server.MapleInventoryManipulator.removeFromSlot(p.getClient(),equip,replacement.getPosition(),1,true);
            if(p.getItemQuantity(id,true)==0){
                pqField(p,key,previous==null?"0":previous);
                cm.sendOk("旧帽状态已变化，升级已取消，请重新确认。");
            }else{
                cm.sendOk("新帽未能撤回，请检查装备栏并联系管理员。");
            }
            return;
        }
        if(Number(pqField(p,key,null))!=1)pqField(p,key,"1");
    }finally{pqLock.unlock();}
}
