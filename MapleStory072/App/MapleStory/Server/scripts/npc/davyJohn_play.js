var done=false,origin=null,room=null;
function start(){if(done||origin!=null)return;var id=cm.getMapId(),e=cm.getEventInstance();if(id==925100700){done=true;cm.dispose();cm.warp(251010404,0);return;}if(e==null||e.getEventManager().getName()!="Pirate"){done=true;cm.dispose();return;}origin=e;
    room=cm.getPlayer().getMap();
    cm.sendSimple("#L0#确认本关条件／交付勋章#l\r\n#L1#放弃挑战，返回入口#l");}
function action(mode,type,selection){if(done)return;done=true;var e=cm.getEventInstance();if(mode!=1||e==null||origin!=e||cm.getPlayer().getMap()!=room||e.getEventManager().getName()!="Pirate"){cm.dispose();return;}var em=e.getEventManager();if(selection==1){cm.dispose();em.getIv().invokeFunction("playerExit",e,cm.getPlayer());return;}if(selection!=0){cm.dispose();return;}if(cm.getMapId()==925100100)em.getIv().invokeFunction("medals",e,cm);else if(!em.getIv().invokeFunction("next",e,cm.getPlayer()))cm.sendOk("请由队长确认：消灭本关全部怪物；船门关须先用旧铁钥匙关闭四道门。隐藏房间为可选路线。");cm.dispose();}
