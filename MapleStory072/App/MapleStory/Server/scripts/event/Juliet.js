var eventName="Juliet",quest=1205,minPlayers=4,exitMap=926110700,materials=[4001130,4001131,4001132,4001133,4001134,4001135],ids=[926110000, 926110001, 926110100, 926110200, 926110201, 926110202, 926110203, 926110300, 926110301, 926110302, 926110303, 926110304, 926110400, 926110401, 926110500, 926110600],base=926110000,prefix="jnr",startNpc=2112003,angryNpc=2112010,wiseNpc=2112012,protectedMob=9300138,letter=4001131,crystal=4001159,portalCodes={"926110000_1": "jnr1_pt00", "926110001_1": "jnr1_out", "926110100_1": "jnr2_out", "926110200_1": "jnr3_in0", "926110200_2": "jnr3_in1", "926110200_3": "jnr3_out", "926110201_1": "jnr_201_0", "926110202_1": "jnr_202", "926110203_1": "jnr6_out", "926110203_2": "jnr6_act", "926110203_3": "jnr6_act", "926110300_1": "jnr4_r1", "926110300_2": "jnr4_r2", "926110300_3": "jnr4_r3", "926110300_4": "jnr4_r4", "926110301_14": "laneExit", "926110301_15": "jnr5_rp", "926110301_16": "jnr5_rp", "926110301_17": "jnr5_rp", "926110301_18": "jnr5_rp", "926110301_19": "jnr5_rp", "926110301_20": "jnr5_rp", "926110301_21": "jnr5_rp", "926110301_22": "jnr5_rp", "926110301_23": "jnr5_rp", "926110301_24": "jnr5_rp", "926110301_25": "jnr5_rp", "926110301_26": "jnr5_rp", "926110301_27": "jnr5_rp", "926110301_28": "jnr5_rp", "926110301_29": "jnr5_rp", "926110301_30": "jnr5_rp", "926110301_31": "jnr5_rp", "926110301_32": "jnr5_rp", "926110301_33": "jnr5_rp", "926110301_34": "jnr5_rp", "926110301_35": "jnr5_rp", "926110301_36": "jnr5_rp", "926110301_37": "jnr5_rp", "926110301_38": "jnr5_rp", "926110301_39": "jnr5_rp", "926110301_40": "jnr5_rp", "926110301_41": "jnr5_rp", "926110301_42": "jnr5_rp", "926110301_43": "jnr5_rp", "926110301_44": "jnr5_rp", "926110301_45": "jnr5_rp", "926110301_46": "jnr5_rp", "926110301_47": "jnr5_rp", "926110301_48": "jnr5_rp", "926110301_49": "jnr5_rp", "926110301_50": "jnr5_rp", "926110301_51": "jnr5_rp", "926110301_52": "jnr5_rp", "926110301_53": "jnr5_rp", "926110301_54": "jnr5_rp", "926110302_14": "laneExit", "926110302_15": "jnr5_rp", "926110302_16": "jnr5_rp", "926110302_17": "jnr5_rp", "926110302_18": "jnr5_rp", "926110302_19": "jnr5_rp", "926110302_20": "jnr5_rp", "926110302_21": "jnr5_rp", "926110302_22": "jnr5_rp", "926110302_23": "jnr5_rp", "926110302_24": "jnr5_rp", "926110302_25": "jnr5_rp", "926110302_26": "jnr5_rp", "926110302_27": "jnr5_rp", "926110302_28": "jnr5_rp", "926110302_29": "jnr5_rp", "926110302_30": "jnr5_rp", "926110302_31": "jnr5_rp", "926110302_32": "jnr5_rp", "926110302_33": "jnr5_rp", "926110302_34": "jnr5_rp", "926110302_35": "jnr5_rp", "926110302_36": "jnr5_rp", "926110302_37": "jnr5_rp", "926110302_38": "jnr5_rp", "926110302_39": "jnr5_rp", "926110302_40": "jnr5_rp", "926110302_41": "jnr5_rp", "926110302_42": "jnr5_rp", "926110302_43": "jnr5_rp", "926110302_44": "jnr5_rp", "926110302_45": "jnr5_rp", "926110302_46": "jnr5_rp", "926110302_47": "jnr5_rp", "926110302_48": "jnr5_rp", "926110302_49": "jnr5_rp", "926110302_50": "jnr5_rp", "926110302_51": "jnr5_rp", "926110302_52": "jnr5_rp", "926110302_53": "jnr5_rp", "926110302_54": "jnr5_rp", "926110303_14": "laneExit", "926110303_15": "jnr5_rp", "926110303_16": "jnr5_rp", "926110303_17": "jnr5_rp", "926110303_18": "jnr5_rp", "926110303_19": "jnr5_rp", "926110303_20": "jnr5_rp", "926110303_21": "jnr5_rp", "926110303_22": "jnr5_rp", "926110303_23": "jnr5_rp", "926110303_24": "jnr5_rp", "926110303_25": "jnr5_rp", "926110303_26": "jnr5_rp", "926110303_27": "jnr5_rp", "926110303_28": "jnr5_rp", "926110303_29": "jnr5_rp", "926110303_30": "jnr5_rp", "926110303_31": "jnr5_rp", "926110303_32": "jnr5_rp", "926110303_33": "jnr5_rp", "926110303_34": "jnr5_rp", "926110303_35": "jnr5_rp", "926110303_36": "jnr5_rp", "926110303_37": "jnr5_rp", "926110303_38": "jnr5_rp", "926110303_39": "jnr5_rp", "926110303_40": "jnr5_rp", "926110303_41": "jnr5_rp", "926110303_42": "jnr5_rp", "926110303_43": "jnr5_rp", "926110303_44": "jnr5_rp", "926110303_45": "jnr5_rp", "926110303_46": "jnr5_rp", "926110303_47": "jnr5_rp", "926110303_48": "jnr5_rp", "926110303_49": "jnr5_rp", "926110303_50": "jnr5_rp", "926110303_51": "jnr5_rp", "926110303_52": "jnr5_rp", "926110303_53": "jnr5_rp", "926110303_54": "jnr5_rp", "926110304_14": "laneExit", "926110304_15": "jnr5_rp", "926110304_16": "jnr5_rp", "926110304_17": "jnr5_rp", "926110304_18": "jnr5_rp", "926110304_19": "jnr5_rp", "926110304_20": "jnr5_rp", "926110304_21": "jnr5_rp", "926110304_22": "jnr5_rp", "926110304_23": "jnr5_rp", "926110304_24": "jnr5_rp", "926110304_25": "jnr5_rp", "926110304_26": "jnr5_rp", "926110304_27": "jnr5_rp", "926110304_28": "jnr5_rp", "926110304_29": "jnr5_rp", "926110304_30": "jnr5_rp", "926110304_31": "jnr5_rp", "926110304_32": "jnr5_rp", "926110304_33": "jnr5_rp", "926110304_34": "jnr5_rp", "926110304_35": "jnr5_rp", "926110304_36": "jnr5_rp", "926110304_37": "jnr5_rp", "926110304_38": "jnr5_rp", "926110304_39": "jnr5_rp", "926110304_40": "jnr5_rp", "926110304_41": "jnr5_rp", "926110304_42": "jnr5_rp", "926110304_43": "jnr5_rp", "926110304_44": "jnr5_rp", "926110304_45": "jnr5_rp", "926110304_46": "jnr5_rp", "926110304_47": "jnr5_rp", "926110304_48": "jnr5_rp", "926110304_49": "jnr5_rp", "926110304_50": "jnr5_rp", "926110304_51": "jnr5_rp", "926110304_52": "jnr5_rp", "926110304_53": "jnr5_rp", "926110304_54": "jnr5_rp", "926110400_2": "jnr12_in"};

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

function setup(level,partyid){pqLock.lock();try{var e=make(level,partyid);if(e==null)return null;for(var k in {stage:0,stage1:0,stage4:0,stage5:0,stage7:0})e.setProperty(k,"0");
 for(var row=0;row<10;row++){var choices=[0,1,2,3];for(var n=3;n>0;n--){var j=Math.floor(Math.random()*(n+1)),tmp=choices[n];choices[n]=choices[j];choices[j]=tmp;}for(var lane=0;lane<4;lane++)e.setProperty("jump"+lane+"_"+row,""+choices[lane]);}
 for(var key in portalCodes){var parts=key.split("_"),m=e.getMapInstance(parseInt(parts[0]));m.getPortal(parseInt(parts[1])).setScriptName("pq072_rnj_portal");}
 e.getMapInstance(base+100).setSpawns(true);e.getMapInstance(base+200).setSpawns(true);
 e.getMapInstance(base+203).spawnNpc(angryNpc,new java.awt.Point(200,188));
 e.startEventTimer(2700000);return e;}finally{pqLock.unlock();}}
function monsterValue(e,id){if((id==9300137||id==9300138)&&e.getProperty("bossDefeated")!="true")e.setProperty("stage7","1");if(id==9300139||id==9300140){e.setProperty("bossDefeated","true");e.setProperty("phase","complete");if(e.getProperty("victoryNPC")!="1"){e.setProperty("victoryNPC","1");e.getMapInstance(base+401).spawnNpc(startNpc,new java.awt.Point(-416,-116));e.getMapInstance(base+500).spawnNpc(e.getProperty("stage7")=="1"?wiseNpc-1:wiseNpc,new java.awt.Point(232,150));if(e.getProperty("stage7")=="1"){e.getMapInstance(base+600).spawnNpc(2112008,new java.awt.Point(111,128));e.getMapInstance(base+600).spawnNpc(2112009,new java.awt.Point(211,128));}else e.getMapInstance(base+600).spawnNpc(wiseNpc,new java.awt.Point(320,128));}}return 0;}
function clearPQ(e){if(e.getProperty("bossDefeated")=="true")warpAll(e,base+600);}
function openLabDoor(map, name) {
    var door = map.getReactorByName(name);
    if (door == null) return false;
    if (door.getState() != 1) door.forceHitReactor(1);
    return door.getState() == 1;
}
function search(e,cm){pqLock.lock();try{if(!own(e,cm.getPlayer())||cm.getMapId()!=base)return;if(Math.random()<0.1){if(!openLabDoor(e.getMapInstance(base),"d00")){
        cm.sendOk("实验室门尚未开启，请再调查一次。");
        return;
    }
    e.setProperty("stage1","1");cm.sendOk("发现了通往实验室的入口。");}else if(Math.random()<0.05&&e.getProperty("letterFound")!="1"){if(!cm.canHold(letter,1)){cm.sendOk("请在其他栏留出空间。");return;}var player=cm.getPlayer(), count=player.getItemQuantity(letter,false);
    cm.gainItem(letter,1);
    if(player.getItemQuantity(letter,false)!=count+1){
        cm.sendOk("信件领取失败，请再调查一次。");
        return;
    }
    e.setProperty("letterFound","1");
    cm.sendOk("你找到了一封信。");}else cm.sendOk("继续调查这里的书籍和实验装置。");}finally{pqLock.unlock();}}
function lanesReady(e){for(var n=0;n<4;n++)if(e.getProperty("laneDone"+n)!="1")return false;return true;}
function beginBoss(e,p){if(!own(e,p)||!e.isLeader(p)||p.getMapId()!=base+400||!lanesReady(e))return false;if(e.getProperty("bossSpawned")!="1"){e.setProperty("bossSpawned","1");e.getMapInstance(base+401).setSpawns(true);var protectedObject=e.getMapInstance(base+401).getMonsterById(protectedMob);if(protectedObject!=null&&protectedObject.getEventInstance()==null)e.registerMonster(protectedObject);spawn(e,base+401,e.getProperty("stage")=="2"?9300140:9300139,new java.awt.Point(240,150));}warpAll(e,base+401);return true;}
function talk(e,cm){pqLock.lock();try{var p=cm.getPlayer();if(!own(e,p))return;var offset=p.getMapId()-base;if(offset==200){if(cm.haveItem(letter)&&e.getProperty("stage")=="0"){var letterCount=p.getItemQuantity(letter,false);
    cm.gainItem(letter,-1);
    if(p.getItemQuantity(letter,false)!=letterCount-1){
        cm.sendOk("信件尚未交付，请再试一次。");
        return;
    }
    e.setProperty("stage","1");cm.sendOk("谢谢你找回信件。请继续寻找两份研究资料。");return;}var files=[4001134,4001135];for(var n=0;n<2;n++)if(e.getProperty("file"+n)!="1"&&cm.haveItem(files[n])){var fileCount=p.getItemQuantity(files[n],false);
    cm.gainItem(files[n],-1);
    if(p.getItemQuantity(files[n],false)==fileCount-1){
        e.setProperty("file"+n,"1");
    }}if(e.getProperty("file0")=="1"&&e.getProperty("file1")=="1"){if(!openLabDoor(p.getMap(),prefix+"3_out3")){
        cm.sendOk("资料已收齐，门尚未开启，请重新对话。");
        return;
    }
    e.setProperty("stage4","2");cm.sendOk("两份资料已收齐，可以继续前进。");}else cm.sendOk("请打开左右房间，收集两份不同的研究资料。");}
 else if(offset==203){if(e.getProperty("stage")=="1")e.setProperty("stage","2");if(e.getProperty("stage5")=="1"&&p.getMap().getAllMonstersThreadsafe().size()==0){if(!openLabDoor(p.getMap(),prefix+"6_out")){
        cm.sendOk("怪物已被击败，门尚未开启，请重新对话。");
        return;
    }
    e.setProperty("stage5","2");cm.sendOk("怪物已被击败，通往跳台实验室的门打开了。");}else cm.sendOk("请调查实验室并击败所有出现的怪物。");}
 else if(offset==300)cm.sendOk("四名队员分别进入四条路线，逐层寻找正确跳台，抵达顶层出口后集合。");
 else if(offset==400){if(!beginBoss(e,p))cm.sendOk("请四名队员分别完成一条跳台路线，并由队长带领大家进入最终实验室。");}
 else if(offset==401&&e.getProperty("bossDefeated")=="true")warpAll(e,base+500);
 else if(offset==500&&e.getProperty("bossDefeated")=="true")warpAll(e,base+600);
 else cm.sendOk("请调查装置、清理怪物，并与同伴合作完成实验室的关卡。");}finally{pqLock.unlock();}}
function settle(e, cm, choice) {
    pqLock.lock();
    try {
        var p = cm.getPlayer();
        if (!own(e, p) || p.getMapId() != base + 600 || e.getProperty("bossDefeated") != "true" || e.getProperty("stage7") == "1") return;
        if (choice == 1) {
            if (!cm.haveItem(4001159, 25) || !cm.haveItem(4001160, 25)) {
                cm.sendOk("兑换荷鲁斯之眼需要两种珠子各25个。");
                return;
            }
            if (!cm.canHold(1122010, 1)) {
                cm.sendOk("请在装备栏留出空间。");
                return;
            }
            var equipmentCount = p.getItemQuantity(1122010, false);
            cm.gainItem(1122010, 1);
            if (p.getItemQuantity(1122010, false) != equipmentCount + 1) {
                cm.sendOk("兑换未成功，珠子已保留。请稍后重试。");
                return;
            }
            cm.gainItem(4001159, -25);
            cm.gainItem(4001160, -25);
            return;
        }
        if (choice != 0) return;
        var key = "claimed" + p.getId();
        if (e.getProperty(key) != "1") {
            if (!cm.canHold(crystal, 1)) {
                cm.sendOk("请在其他栏留出空间。");
                return;
            }
            var crystalCount = p.getItemQuantity(crystal, false);
            cm.gainItem(crystal, 1);
            if (p.getItemQuantity(crystal, false) != crystalCount + 1) {
                cm.sendOk("珠子领取未成功，请稍后重试。");
                return;
            }
            e.setProperty(key, "1");
            clearMaterials(p);
            recordFinish(e, p);
            // CMS072 compatibility: Check/3365 and Check/3369 share the rescue flag.
            if (String(p.getInfoQuest(7072)) == "") p.updateInfoQuest(7072, "1");
        }
        var m = em.getChannelServer().getMapFactory().getMap(exitMap);
        p.changeMap(m, m.getPortal(0));
    } finally {
        pqLock.unlock();
    }
}
function syncBeakerDoor(e, p) {
    pqLock.lock();
    try {
        if (!own(e, p) || p.getMapId() != base + 100) return 0;
        var map = p.getMap(), full = 0;
        for (var n = 1; n <= 3; n++) {
            var beaker = map.getReactorByName("beaker" + n);
            if (beaker != null && beaker.getState() == 7) full++;
        }
        var door = map.getReactorByName(prefix + "2_door");
        if (door != null && door.getState() != full) door.forceHitReactor(full);
        return full;
    } finally {
        pqLock.unlock();
    }
}
function portal(e,p,code,portal){pqLock.lock();try{if(!own(e,p))return false;var offset=p.getMapId()-base,target=-1;
 if(code=="laneExit"){var lane=offset-301;if(lane<0||lane>3||e.getProperty("laneOwner"+lane)!=""+p.getId())return false;e.setProperty("laneDone"+lane,"1");target=base+400;}
 else if(code==prefix+"1_pt00"){if(offset!=0||e.getProperty("stage1")!="1")return false;target=base+1;}
 else if(code==prefix+"1_out"){if(offset!=1||p.getMap().getAllMonstersThreadsafe().size()!=0)return false;target=base+100;}
 else if(code==prefix+"2_out"){if(offset!=100||syncBeakerDoor(e,p)!=3)return false;target=base+200;}
 else if(code==prefix+"3_in0"||code==prefix+"3_in1"){if(offset!=200)return false;var n=code==prefix+"3_in0"?1:2;var gate=p.getMap().getReactorByName(prefix+"3_out"+n);if(gate==null||gate.getState()<1)return false;target=base+200+n;}
 else if(code==prefix+"_201_0"||code==prefix+"_202"){if(offset!=201&&offset!=202)return false;target=base+200;}
 else if(code==prefix+"3_out"){if(offset!=200||e.getProperty("stage4")!="2")return false;target=base+203;}
 else if(code==prefix+"6_act"){if(offset!=203)return false;if(e.getProperty("stage5")=="0"){e.setProperty("stage5","1");for(var id=9300142;id<=9300146;id++)for(var n=0;n<10;n++)spawn(e,base+203,id,portal.getPosition());}return true;}
 else if(code==prefix+"6_out"){if(offset!=203||e.getProperty("stage5")!="2")return false;target=base+300;}
 else if(code.indexOf(prefix+"4_r")==0){if(offset!=300)return false;var lane=parseInt(code.slice(-1))-1,owner=e.getProperty("laneOwner"+lane);if(owner!=null&&owner!=""+p.getId())return false;for(var n=0;n<4;n++)if(n!=lane&&e.getProperty("laneOwner"+n)==""+p.getId())return false;e.setProperty("laneOwner"+lane,""+p.getId());target=base+301+lane;}
 else if(code==prefix+"5_rp"){var lane=offset-301,name=String(portal.getName());if(lane<0||lane>3||name.length!=4||e.getProperty("laneOwner"+lane)!=""+p.getId())return false;var row=parseInt(name.charAt(2)),col=parseInt(name.charAt(3)),map=p.getMap(),right=e.getProperty("jump"+lane+"_"+row)==""+col;var next=right?map.getPortal("pt"+(row+1)+"0"):map.getPortal(0);if(right&&next==null)next=map.getPortal("out00");if(next==null)return false;p.changeMap(map,next);return true;}
 else if(code==prefix+"12_in")return beginBoss(e,p);
 if(target<0)return false;var m=e.getMapInstance(target);p.changeMap(m,m.getPortal(0));return true;}finally{pqLock.unlock();}}
function portalById(e,p,pt){var code=portalCodes[p.getMapId()+"_"+pt.getId()];return code!=null&&portal(e,p,code,pt);}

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
