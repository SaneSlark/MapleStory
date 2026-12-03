/* 
 * This file is part of the odinms Maple Story Server
    Copyright (C) 2008 Patrick Huy <patrick.huy@frz.cc> 
                       Matthias Butz <matze@odinms.de>
                       Jan Christian Meyer <vimes@odinms.de>

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU Affero General Public License version 3
    as published by the Free Software Foundation. You may not use, modify
    or distribute this program under any other version of the
    GNU Affero General Public License.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU Affero General Public License for more details.

    You should have received a copy of the GNU Affero General Public License
    along with this program.  If not, see <http://www.gnu.org/licenses/>.
 */


/*
Stage 4: Mark of Evil Door - Guild Quest

@Author Lerk
*/

function enter(pi) {
    if (pi.getMapId()!=990000640) return false;
    var player=pi.getPlayer(), event=player.getEventInstance();
    if (event==null || String(event.getName()).indexOf("GuildQuest")!=0) return false;
    if (String(event.getProperty("phase"))=="ending" || player.getMap()!=event.getMapInstance(21)) return false;
    var gate=player.getMap().getReactorByName("secretgate3");
    if (gate==null || gate.getState()!=1) {
        pi.playerMessage("这扇门是关着的。");
        return false;
    }
    var room=event.getMapInstance(22);
    var landing=room==null || room.getId()!=990000641?null:room.getPortal(1);
    if (landing==null) return false;
    player.changeMap(room,landing);
    return true;
}
