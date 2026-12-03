/*
	This file is part of the odinms Maple Story Server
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
MiniDungeon - Rabbit
*/ 

var entrance=221023400, firstRoom=221023401, lastRoom=221023425;

function enter(pi) {
    var origin=pi.getMapId();
    if (origin>=firstRoom && origin<=lastRoom) {
        pi.warp(entrance,"MD00");
        return true;
    }
    if (origin!=entrance || pi.getPlayer().getEventInstance()!=null) return false;

    for (var id=firstRoom; id<=lastRoom; id++) {
        var room=pi.getMap(id);
        if (room==null || room.getPortal(0)==null || room.getCharactersSize()!=0) continue;
        var tryRoom=new Packages.org.mozilla.javascript.Synchronizer(function(){
            if (room.getCharactersSize()!=0) return false;
            pi.warp(id,0);
            return pi.getMapId()==id;
        },room);
        if (tryRoom()) return true;
        if (pi.getMapId()!=entrance) return false;
    }
    pi.playerMessage(5,"现在没有可进入的迷你地城，请稍后再试。");
    return false;
}
