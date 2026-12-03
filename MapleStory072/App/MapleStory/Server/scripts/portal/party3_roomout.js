function enter(pi) {
    var player=pi.getPlayer(), instance=player.getEventInstance();
    if (instance==null || String(instance.getName()).indexOf("OrbisPQ")!=0) {
        pi.playerMessage(5, "\u8bf7\u5148\u901a\u8fc7\u6d3b\u52a8\u5165\u53e3\u8fdb\u5165\u5929\u7a7a\u4e4b\u57ce\u7ec4\u961f\u4efb\u52a1\u3002");
        return false;
    }

        var exitPortal;
        
        switch(pi.getMapId()) {
            case 920010200:
                exitPortal = 4;
                break;

            case 920010300:
                exitPortal = 12;
                break;

            case 920010400:
                exitPortal = 5;
                break;

            case 920010500:
                exitPortal = 13;
                break;

            case 920010600:
                exitPortal = 15;
                break;

            case 920010700:
                exitPortal = 14;
                break;
                
            case 920011000:
                exitPortal = 16;
                break;
            default:
                return false;
        }

        var room=instance.getMapInstance(1);
        var landing=room==null || room.getId()!=920010100?null:room.getPortal(exitPortal);
        if (landing==null) return false;
        pi.playPortalSE();
        player.changeMap(room,landing);
        return true;
}
